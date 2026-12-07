import fs from 'node:fs/promises'
import path from 'node:path'

const ACADVER_MAP: Record<string, string> = {
  AC1009: 'AutoCAD R12',
  AC1012: 'AutoCAD R13',
  AC1014: 'AutoCAD R14',
  AC1015: 'AutoCAD 2000/2002',
  AC1018: 'AutoCAD 2004/2006',
  AC1021: 'AutoCAD 2007/2009',
  AC1024: 'AutoCAD 2010/2012',
  AC1027: 'AutoCAD 2013/2017',
  AC1032: 'AutoCAD 2018+'
}

const INSUNITS_MAP: Record<number, string> = {
  0: 'unitless',
  1: 'inches',
  2: 'feet',
  3: 'miles',
  4: 'millimeters',
  5: 'centimeters',
  6: 'meters',
  7: 'kilometers',
  8: 'microinches',
  9: 'mils',
  10: 'yards',
  14: 'decimeters'
}

export interface DxfInspectionReport {
  filename: string
  size_bytes: number
  format: 'ascii_dxf' | 'binary_dxf' | 'unknown'
  acad_version_code: string | null
  acad_version_label: string | null
  units_code: number | null
  units_label: string | null
  extents: {
    min_x: number
    min_y: number
    max_x: number
    max_y: number
    width: number
    height: number
  } | null
  layers: string[]
  layer_count: number
  block_count: number
  total_entities: number
  entity_counts: Record<string, number>
  readiness_notes: string[]
  offline_only: true
}

export function inspectDxfContent(raw: Buffer, filename: string): DxfInspectionReport {
  const head = raw.subarray(0, 32).toString('latin1')
  if (head.startsWith('AutoCAD Binary DXF')) {
    return {
      filename,
      size_bytes: raw.byteLength,
      format: 'binary_dxf',
      acad_version_code: null,
      acad_version_label: null,
      units_code: null,
      units_label: null,
      extents: null,
      layers: [],
      layer_count: 0,
      block_count: 0,
      total_entities: 0,
      entity_counts: {},
      readiness_notes: [
        'Detected Binary DXF format. Export as ASCII DXF (R2010/R2018) for local metadata inspection, or upload directly to app.mst-us.ai/2d-to-3d.'
      ],
      offline_only: true
    }
  }

  const text = raw.toString('utf8')
  const lines = text.split(/\r?\n/)

  let section: string | null = null
  let inTableType: string | null = null
  let headerVar: string | null = null
  let acadVer: string | null = null
  let unitsCode: number | null = null
  let extMinX: number | null = null
  let extMinY: number | null = null
  let extMaxX: number | null = null
  let extMaxY: number | null = null

  const layers = new Set<string>()
  const entityCounts: Record<string, number> = {}
  let blockCount = 0
  let totalEntities = 0
  let foundDxfSection = false

  for (let i = 0; i + 1 < lines.length; i += 2) {
    const code = lines[i].trim()
    const val = lines[i + 1].trim()

    if (code === '0' && val === 'SECTION') {
      foundDxfSection = true
      if (i + 3 < lines.length && lines[i + 2].trim() === '2') {
        section = lines[i + 3].trim().toUpperCase()
        i += 2
      }
      headerVar = null
      inTableType = null
      continue
    }

    if (code === '0' && val === 'ENDSEC') {
      section = null
      headerVar = null
      inTableType = null
      continue
    }

    if (section === 'HEADER') {
      if (code === '9') {
        headerVar = val.toUpperCase()
      } else if (headerVar === '$ACADVER' && code === '1') {
        acadVer = val
      } else if (headerVar === '$INSUNITS' && code === '70') {
        const n = Number.parseInt(val, 10)
        if (Number.isFinite(n)) unitsCode = n
      } else if (headerVar === '$EXTMIN') {
        if (code === '10') extMinX = Number.parseFloat(val)
        if (code === '20') extMinY = Number.parseFloat(val)
      } else if (headerVar === '$EXTMAX') {
        if (code === '10') extMaxX = Number.parseFloat(val)
        if (code === '20') extMaxY = Number.parseFloat(val)
      }
      continue
    }

    if (section === 'TABLES') {
      if (code === '0' && val === 'TABLE') {
        inTableType = null
      } else if (code === '2' && inTableType === null) {
        inTableType = val.toUpperCase()
      } else if (inTableType === 'LAYER' && code === '2' && val) {
        layers.add(val)
      }
      continue
    }

    if (section === 'BLOCKS') {
      if (code === '0' && val === 'BLOCK') {
        blockCount += 1
      }
      continue
    }

    if (section === 'ENTITIES') {
      if (code === '0' && val && val !== 'SEQEND' && val !== 'VERTEX') {
        totalEntities += 1
        entityCounts[val] = (entityCounts[val] ?? 0) + 1
      } else if (code === '8' && val) {
        layers.add(val)
      }
    }
  }

  const extents =
    extMinX !== null &&
    extMinY !== null &&
    extMaxX !== null &&
    extMaxY !== null &&
    Number.isFinite(extMinX) &&
    Number.isFinite(extMinY) &&
    Number.isFinite(extMaxX) &&
    Number.isFinite(extMaxY) &&
    extMaxX >= extMinX &&
    extMaxY >= extMinY
      ? {
          min_x: Number(extMinX.toFixed(4)),
          min_y: Number(extMinY.toFixed(4)),
          max_x: Number(extMaxX.toFixed(4)),
          max_y: Number(extMaxY.toFixed(4)),
          width: Number((extMaxX - extMinX).toFixed(4)),
          height: Number((extMaxY - extMinY).toFixed(4))
        }
      : null

  const notes: string[] = []
  if (!foundDxfSection) {
    notes.push('No standard DXF SECTION markers detected; verify this is a valid ASCII DXF file.')
  }
  if (unitsCode === null || unitsCode === 0) {
    notes.push('$INSUNITS is unset or unitless — confirm whether drawing dimensions are millimeters or inches before 3D conversion.')
  }
  const geomCount =
    (entityCounts.LINE ?? 0) +
    (entityCounts.ARC ?? 0) +
    (entityCounts.CIRCLE ?? 0) +
    (entityCounts.LWPOLYLINE ?? 0) +
    (entityCounts.POLYLINE ?? 0) +
    (entityCounts.ELLIPSE ?? 0) +
    (entityCounts.SPLINE ?? 0)
  if (totalEntities > 0 && geomCount === 0 && (entityCounts.INSERT ?? 0) > 0) {
    notes.push('Drawing consists mostly of block INSERT references; exploding nested blocks or verifying block definitions improves 2D-to-3D view segmentation.')
  }
  if ((entityCounts.HATCH ?? 0) > 50) {
    notes.push(`High HATCH count (${entityCounts.HATCH}); heavy cross-hatching can add visual noise on multi-view orthographic projections.`)
  }
  if (geomCount > 0) {
    notes.push(`Found ${geomCount} 2D wireframe geometry entities across ${layers.size} layer(s) — suitable for deterministic 2D-to-3D B-Rep STEP preview on app.mst-us.ai.`)
  }

  const sortedLayers = [...layers].sort((a, b) => a.localeCompare(b))
  return {
    filename,
    size_bytes: raw.byteLength,
    format: foundDxfSection ? 'ascii_dxf' : 'unknown',
    acad_version_code: acadVer,
    acad_version_label: acadVer ? (ACADVER_MAP[acadVer] ?? acadVer) : null,
    units_code: unitsCode,
    units_label: unitsCode !== null ? (INSUNITS_MAP[unitsCode] ?? `code_${unitsCode}`) : null,
    extents,
    layers: sortedLayers.slice(0, 60),
    layer_count: sortedLayers.length,
    block_count: blockCount,
    total_entities: totalEntities,
    entity_counts: entityCounts,
    readiness_notes: notes,
    offline_only: true
  }
}

export async function inspectDxfFile(filePath: string): Promise<DxfInspectionReport> {
  const abs = path.resolve(filePath)
  const raw = await fs.readFile(abs)
  return inspectDxfContent(raw, path.basename(abs))
}
