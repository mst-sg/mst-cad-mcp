#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import { inspectDxfFile } from './local/dxfInspector.js'
import { inspectStepFile } from './local/stepInspector.js'
import { querySemiF78IgsCatalog } from './local/igsCatalog.js'
import { MstCloudClient } from './cloud/client.js'

const client = new MstCloudClient()

const server = new McpServer({
  name: 'mst-cad-mcp',
  version: '0.2.0'
})

function jsonResult(data: unknown) {
  return {
    content: [
      {
        type: 'text' as const,
        text: JSON.stringify(data, null, 2)
      }
    ]
  }
}

server.tool(
  'inspect_dxf_local',
  '100% offline local DXF metadata inspector (zero upload). Reads AutoCAD version, $INSUNITS, extents bounding box, layer list, block count, entity breakdown, and 2D-to-3D readiness notes from a local .dxf file.',
  {
    file_path: z.string().min(1).describe('Absolute or relative path to a local ASCII .dxf drawing file')
  },
  async ({ file_path }) => {
    const report = await inspectDxfFile(file_path)
    return jsonResult(report)
  }
)

server.tool(
  'inspect_step_local',
  '100% offline local STEP (ISO-10303-21) metadata inspector (zero upload). Reads AP203/AP214/AP242 schema, originating CAD system, product names, solid B-Rep counts, cylindrical surfaces, and assembly occurrence counts.',
  {
    file_path: z.string().min(1).describe('Absolute or relative path to a local .step or .stp file')
  },
  async ({ file_path }) => {
    const report = await inspectStepFile(file_path)
    return jsonResult(report)
  }
)

server.tool(
  'list_mst_samples',
  'List built-in public sample DXF drawings available on MST AI Engineer Cloud (app.mst-us.ai) for free 2D-to-3D STEP & Revit/IFC testing without uploading any files.',
  {},
  async () => {
    const data = await client.listSamples()
    return jsonResult(data)
  }
)

server.tool(
  'run_sample_2d_to_3d',
  'Run one of the built-in public DXF samples on MST AI Engineer Cloud (app.mst-us.ai) through the deterministic OpenCASCADE 2D-to-3D STEP engine and HLR projection verifier (free, no account needed).',
  {
    sample_id: z
      .string()
      .min(1)
      .describe('Sample ID returned by list_mst_samples, e.g. sample-cnc-manifold-block, sample-weldment-pipe-frame, or sample-industrial-blower-3view')
  },
  async ({ sample_id }) => {
    const data = await client.runSample2dTo3d(sample_id)
    return jsonResult(data)
  }
)

server.tool(
  'convert_2d_dxf_to_3d_preview',
  'Submit a NON-CONFIDENTIAL local 2D DXF/DWG drawing (plus optional .step/.stp part library files) to MST AI Engineer Cloud (app.mst-us.ai) for deterministic 3D B-Rep reconstruction, OpenCASCADE HLR verification, or Revit/IFC clearance envelope generation. Returns free 3D preview & HLR metrics plus a link to unlock editable STEP/IFC downloads (starting at $2.99). Do NOT upload ITAR/NDA/proprietary files.',
  {
    drawing_path: z.string().min(1).describe('Local path to a non-confidential .dxf or .dwg file'),
    library_step_paths: z
      .array(z.string().min(1))
      .max(10)
      .optional()
      .describe('Optional local paths to non-confidential .step/.stp catalog fittings to bind in library-driven assembly mode'),
    solver_mode: z
      .enum(['auto', 'part_multiview', 'equipment_3view'])
      .optional()
      .describe('Geometry solver mode (default: auto)'),
    projection_standard: z
      .enum(['first_angle', 'third_angle'])
      .optional()
      .describe('Orthographic projection standard (first_angle for ISO/GB/DIN, third_angle for ANSI/ASME)'),
    deliverable_tier: z
      .enum(['standard_step', 'bim_equipment_pack'])
      .optional()
      .describe('standard_step for mechanical STEP/GLB, bim_equipment_pack for Revit/IFC4 equipment clearance packs')
  },
  async ({ drawing_path, library_step_paths, solver_mode, projection_standard, deliverable_tier }) => {
    const data = await client.convertLocalDxfTo3dPreview({
      drawingPath: drawing_path,
      libraryStepPaths: library_step_paths,
      solverMode: solver_mode,
      projectionStandard: projection_standard,
      deliverableTier: deliverable_tier
    })
    return jsonResult(data)
  }
)

server.tool(
  'compare_2d_drawings',
  'Compare two NON-CONFIDENTIAL 2D engineering drawing revisions (PDF, PNG, JPG, DXF, DWG) using MST DrawingDiff V2 on app.mst-us.ai, or run the built-in mechanical/P&ID diff sample when file paths are omitted.',
  {
    file_a_path: z.string().optional().describe('Local path to Old Drawing (Rev A). Omit both file paths to run a built-in public sample.'),
    file_b_path: z.string().optional().describe('Local path to New Drawing (Rev B).'),
    sample_id: z
      .enum(['mechanical_manifold', 'pid_gas_panel'])
      .optional()
      .describe('Built-in sample to run when file_a_path/file_b_path are omitted (default: mechanical_manifold)'),
    page: z.number().int().min(1).optional().describe('1-based PDF page number (default: 1)')
  },
  async ({ file_a_path, file_b_path, sample_id, page }) => {
    if (file_a_path && file_b_path) {
      const data = await client.compareLocalDrawings({
        fileAPath: file_a_path,
        fileBPath: file_b_path,
        page
      })
      return jsonResult(data)
    }
    const data = await client.runDiffSample(sample_id ?? 'mechanical_manifold')
    return jsonResult(data)
  }
)

server.tool(
  'list_semi_f78_igs_parts',
  '100% offline lookup of MST MIT-licensed clean-room SEMI F78 IGS 1.125" & 1.500" 3D STEP catalog (30 OpenCASCADE B-Rep substrate blocks & surface-mount valves/MFC/filters). Returns exact C-Seal port coordinates, 4x M4 bolt offsets, dimensions, SHA-256 hashes, and direct raw GitHub .STEP download URLs.',
  {
    igs_size: z
      .enum(['1.125', '1.500'])
      .optional()
      .describe('Filter by SEMI F78 IGS modular width standard: 1.125" (28.58 mm) or 1.500" (38.10 mm)'),
    kind: z
      .enum(['block', 'component'])
      .optional()
      .describe('Filter by bottom substrate block ("block") or flat-bottom top-mount component ("component")'),
    search: z
      .string()
      .optional()
      .describe('Optional keyword filter, e.g. "mfc", "bridge", "regulator", "valve", "inlet"')
  },
  async ({ igs_size, kind, search }) => {
    const result = querySemiF78IgsCatalog({ igs_size, kind, search })
    return jsonResult(result)
  }
)

server.tool(
  'generate_pid_to_3d_gas_box',
  'Generate a deterministic 3D semiconductor gas stick / gas box / VMB assembly (SEMI F78 IGS 1.125" or 1.500" surface-mount vs 1/4" VCR orbital-weld) from a built-in sample OR a NON-CONFIDENTIAL local P&ID PDF/DXF/PNG via MST AI Engineer Cloud (app.mst-us.ai/pid-to-3d). Returns 3D envelope dimensions, tubing length, B-Rep solid count, C-Seal/VCR mate count, Rule BOM metrics, and a live browser 3D preview URL.',
  {
    pid_path: z
      .string()
      .optional()
      .describe('Optional local path to a NON-CONFIDENTIAL P&ID PDF/DXF/DWG/PNG. Omit to run a built-in public semiconductor gas-box sample.'),
    sample_id: z
      .enum(['sample-pid-sih4-purge-gasbox', 'sample-pid-n2-igs-stick', 'sample-pid-vmb-4drop'])
      .optional()
      .describe('Built-in public semiconductor P&ID sample when pid_path is omitted (default: sample-pid-sih4-purge-gasbox)'),
    pid_interface: z
      .enum(['igs_1125', 'igs_1500', 'vcr_14', 'vcr_38', 'vcr_12'])
      .optional()
      .describe('Interface standard override: igs_1125 (SEMI F78 1.125"), igs_1500 (SEMI F78 1.500"), or vcr_14/vcr_38/vcr_12 orbital-weld')
  },
  async ({ pid_path, sample_id, pid_interface }) => {
    if (pid_path) {
      const data = await client.convertLocalPidTo3dPreview({
        pidPath: pid_path,
        pidInterface: pid_interface
      })
      return jsonResult(data)
    }
    const data = await client.runPidSample3d({
      sampleId: sample_id ?? 'sample-pid-sih4-purge-gasbox',
      pidInterface: pid_interface
    })
    return jsonResult(data)
  }
)

server.tool(
  'get_mst_pricing_and_deployment',
  'Fetch live self-serve pricing tiers from app.mst-us.ai (single STEP/IFC unlocks starting at $2.99, credit packs, Pro plans) and deployment boundaries (public cloud vs Enterprise On-Premise NeuroBox D).',
  {},
  async () => {
    const plans = await client.getPricingPlans()
    return jsonResult({
      base_url: client.getBaseUrl(),
      plans,
      deployment_boundaries: {
        public_cloud:
          'https://app.mst-us.ai — self-serve evaluation and non-confidential commercial conversions. Free 3D preview & HLR score; editable STEP/IFC unlock from $2.99.',
        enterprise_on_premise:
          'https://mst-us.ai/product/ — NeuroBox D private deployment for confidential production drawings, ITAR/NDA projects, and private PDM/SOLIDWORKS part libraries.'
      }
    })
  }
)

async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
}

main().catch((err) => {
  console.error('[mst-cad-mcp] fatal error:', err)
  process.exit(1)
})
