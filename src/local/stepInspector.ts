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
