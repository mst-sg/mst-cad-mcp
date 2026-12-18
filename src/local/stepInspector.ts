import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'

export interface StepInspectionReport {
  filename: string
  size_bytes: number
  is_iso_10303_21: boolean
  schema: string | null
  originating_system: string | null
  preprocessor_version: string | null
  file_description: string | null
  model_kind: 'assembly' | 'single_solid' | 'multi_body_solid' | 'surface_or_wireframe' | 'unknown'
  product_names: string[]
  counts: {
    products: number
    manifold_solid_breps: number
    advanced_faces: number
    cylindrical_surfaces: number
    planes: number
    open_shells: number
    assembly_occurrences: number
  }
  notes: string[]
  offline_only: true
}

function extractQuotedStrings(block: string): string[] {
  const out: string[] = []
  const re = /'((?:''|[^'])*)'/g
  let m: RegExpExecArray | null
  while ((m = re.exec(block)) !== null) {
    out.push(m[1].replace(/''/g, "'").trim())
  }
  return out
}

function countEntity(text: string, entityName: string): number {
  const re = new RegExp(`=\\s*${entityName}\\s*\\(`, 'gi')
  return (text.match(re) ?? []).length
}

export function inspectStepContent(raw: Buffer, filename: string): StepInspectionReport {
  const text = raw.toString('utf8')
  const isStep = /ISO-10303-21\s*;/i.test(text.slice(0, 2048))

  const headerMatch = text.match(/HEADER\s*;([\s\S]*?)ENDSEC\s*;/i)
  const header = headerMatch ? headerMatch[1] : ''

  const schemaMatch = header.match(/FILE_SCHEMA\s*\(([\s\S]*?)\)\s*;/i)
  const schemaStrings = schemaMatch ? extractQuotedStrings(schemaMatch[1]) : []
  const schema = schemaStrings[0] ?? null

  const descMatch = header.match(/FILE_DESCRIPTION\s*\(([\s\S]*?)\)\s*;/i)
  const descStrings = descMatch ? extractQuotedStrings(descMatch[1]).filter(Boolean) : []
  const fileDescription = descStrings.length > 0 ? descStrings.join(' | ') : null

  const nameMatch = header.match(/FILE_NAME\s*\(([\s\S]*?)\)\s*;/i)
  const nameStrings = nameMatch ? extractQuotedStrings(nameMatch[1]) : []
  // STEP FILE_NAME fields: name, time_stamp, author, organization, preprocessor_version, originating_system, authorization
  const preprocessorVersion = nameStrings[4] || null
  const originatingSystem = nameStrings[5] || null

  const products = countEntity(text, 'PRODUCT')
  const solids = countEntity(text, 'MANIFOLD_SOLID_BREP')
  const faces = countEntity(text, 'ADVANCED_FACE')
  const cylinders = countEntity(text, 'CYLINDRICAL_SURFACE')
  const planes = countEntity(text, 'PLANE')
  const openShells = countEntity(text, 'OPEN_SHELL')
  const assemblyOccurrences = countEntity(text, 'NEXT_ASSEMBLY_USAGE_OCCURRENCE')

  const productNames: string[] = []
  const prodRe = /=\s*PRODUCT\s*\(\s*'((?:''|[^'])*)'\s*,\s*'((?:''|[^'])*)'/gi
  let pm: RegExpExecArray | null
  while ((pm = prodRe.exec(text)) !== null && productNames.length < 30) {
    const label = (pm[2] || pm[1] || '').replace(/''/g, "'").trim()
    if (label && !productNames.includes(label)) {
      productNames.push(label)
    }
  }

  let modelKind: StepInspectionReport['model_kind'] = 'unknown'
  if (assemblyOccurrences > 0) {
    modelKind = 'assembly'
  } else if (solids === 1) {
    modelKind = 'single_solid'
  } else if (solids > 1) {
    modelKind = 'multi_body_solid'
  } else if (faces > 0 || openShells > 0) {
    modelKind = 'surface_or_wireframe'
  }

  const notes: string[] = []
  if (!isStep) {
    notes.push('Missing ISO-10303-21 header; file may not be a valid STEP AP203/AP214/AP242 file.')
  } else {
    notes.push(
      `Valid ISO-10303-21 STEP (${schema ?? 'unknown schema'}): ${solids} solid(s), ${faces} B-Rep face(s), ${cylinders} cylindrical surface(s), ${assemblyOccurrences} assembly occurrence(s).`
    )
  }
  if (modelKind === 'surface_or_wireframe' && solids === 0) {
    notes.push('No MANIFOLD_SOLID_BREP detected (surface shell only). Confirm solid stitching before CNC/assembly binding.')
  }
  if (cylinders >= 2 && solids >= 1) {
    notes.push('Contains cylindrical faces suitable for cylindrical port-axis inspection in library-driven STEP assembly.')
  }

  return {
    filename,
    size_bytes: raw.byteLength,
    is_iso_10303_21: isStep,
    schema,
    originating_system: originatingSystem,
    preprocessor_version: preprocessorVersion,
    file_description: fileDescription,
    model_kind: modelKind,
    product_names: productNames,
    counts: {
      products,
      manifold_solid_breps: solids,
      advanced_faces: faces,
      cylindrical_surfaces: cylinders,
      planes,
      open_shells: openShells,
      assembly_occurrences: assemblyOccurrences
    },
    notes,
    offline_only: true
  }
}

export async function inspectStepFile(filePath: string): Promise<StepInspectionReport> {
  const abs = path.resolve(filePath)
  const raw = await fs.readFile(abs)
  return inspectStepContent(raw, path.basename(abs))
}

async function collectStepFiles(dir: string, maxFiles: number, out: string[]): Promise<void> {
  if (out.length >= maxFiles) return
  const entries = await fs.readdir(dir, { withFileTypes: true })
  entries.sort((a, b) => a.name.localeCompare(b.name))
  for (const ent of entries) {
    if (out.length >= maxFiles) break
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) {
      if (!ent.name.startsWith('.') && ent.name !== 'node_modules') {
        await collectStepFiles(full, maxFiles, out)
      }
    } else if (ent.isFile() && /\.(step|stp)$/i.test(ent.name)) {
      out.push(full)
    }
  }
}

export interface LocalStepFolderAuditReport {
  offline_only: true
  network_calls: 0
  scanned_folder: string
  total_step_files: number
  exact_duplicate_clusters: number
  exact_redundant_files: number
  topological_duplicate_clusters: number
  topological_redundant_candidates: number
  estimated_duplication_rate_pct: number
  estimated_annual_savings_usd: number
  cost_per_duplicate_usd: number
  topological_clusters: Array<{
    topo_signature: string
    count: number
    distinct_byte_hashes: number
    faces: number
    cylinders: number
    planes: number
    files: string[]
  }>
  note: string
}

export async function auditStepFolderLocal(
  folderPath: string,
  options: { costPerDuplicateUsd?: number; maxFiles?: number } = {}
): Promise<LocalStepFolderAuditReport> {
  const absDir = path.resolve(folderPath)
  const costPerDup = options.costPerDuplicateUsd ?? 1500
  const maxFiles = Math.min(Math.max(options.maxFiles ?? 500, 1), 5000)

  const files: string[] = []
  await collectStepFiles(absDir, maxFiles, files)

  const bySha = new Map<string, string[]>()
  const byTopo = new Map<
    string,
    { faces: number; cylinders: number; planes: number; shas: Set<string>; files: string[] }
  >()

  for (const f of files) {
    const raw = await fs.readFile(f)
    const sha = crypto.createHash('sha256').update(raw).digest('hex')
    const rel = path.relative(absDir, f)
    const rep = inspectStepContent(raw, path.basename(f))

    const shaList = bySha.get(sha) ?? []
    shaList.push(rel)
    bySha.set(sha, shaList)

    if (rep.counts.advanced_faces > 0) {
      const sigPayload = JSON.stringify([
        rep.counts.manifold_solid_breps,
        rep.counts.advanced_faces,
        rep.counts.planes,
        rep.counts.cylindrical_surfaces,
        rep.counts.open_shells,
        rep.counts.assembly_occurrences
      ])
      const sig = crypto.createHash('sha1').update(sigPayload).digest('hex').slice(0, 12)
      const bucket = byTopo.get(sig) ?? {
        faces: rep.counts.advanced_faces,
        cylinders: rep.counts.cylindrical_surfaces,
        planes: rep.counts.planes,
        shas: new Set<string>(),
        files: []
      }
      bucket.shas.add(sha)
      bucket.files.push(rel)
      byTopo.set(sig, bucket)
    }
  }

  let exactClusters = 0
  let exactRedundant = 0
  for (const list of bySha.values()) {
    if (list.length > 1) {
      exactClusters += 1
      exactRedundant += list.length - 1
    }
  }

  const topoClusters: LocalStepFolderAuditReport['topological_clusters'] = []
  let topoRedundant = 0
  for (const [sig, bucket] of byTopo.entries()) {
    if (bucket.files.length > 1) {
      topoRedundant += bucket.files.length - 1
      topoClusters.push({
        topo_signature: sig,
        count: bucket.files.length,
        distinct_byte_hashes: bucket.shas.size,
        faces: bucket.faces,
        cylinders: bucket.cylinders,
        planes: bucket.planes,
        files: bucket.files.slice(0, 20)
      })
    }
  }
  topoClusters.sort((a, b) => b.count - a.count || b.faces - a.faces)

  return {
    offline_only: true,
    network_calls: 0,
    scanned_folder: absDir,
    total_step_files: files.length,
    exact_duplicate_clusters: exactClusters,
    exact_redundant_files: exactRedundant,
    topological_duplicate_clusters: topoClusters.length,
    topological_redundant_candidates: topoRedundant,
    estimated_duplication_rate_pct: files.length > 0 ? Number(((topoRedundant / files.length) * 100).toFixed(2)) : 0,
    estimated_annual_savings_usd: topoRedundant * costPerDup,
    cost_per_duplicate_usd: costPerDup,
    topological_clusters: topoClusters.slice(0, 25),
    note: '100% offline topological pre-audit (0 network calls). For full CAD-kernel and orientation-invariant 0.07 ms 3D geometric fingerprint deduplication, try the demo at https://app.mst-us.ai/pdm-duplicate-search or deploy the On-Premise Docker edition.'
  }
}
