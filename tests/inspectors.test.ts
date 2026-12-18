import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'
import { inspectDxfContent } from '../src/local/dxfInspector.js'
import { auditStepFolderLocal, inspectStepContent } from '../src/local/stepInspector.js'
import { querySemiF78IgsCatalog } from '../src/local/igsCatalog.js'
import { MstCloudClient } from '../src/cloud/client.js'

const SAMPLE_ASCII_DXF = [
  '0', 'SECTION',
  '2', 'HEADER',
  '9', '$ACADVER',
  '1', 'AC1032',
  '9', '$INSUNITS',
  '70', '4',
  '9', '$EXTMIN',
  '10', '0.0',
  '20', '0.0',
  '9', '$EXTMAX',
  '10', '120.5',
  '20', '80.25',
  '0', 'ENDSEC',
  '0', 'SECTION',
  '2', 'TABLES',
  '0', 'TABLE',
  '2', 'LAYER',
  '0', 'LAYER',
  '2', 'OUTLINE',
  '0', 'LAYER',
  '2', 'DIMENSIONS',
  '0', 'ENDTAB',
  '0', 'ENDSEC',
  '0', 'SECTION',
  '2', 'BLOCKS',
  '0', 'BLOCK',
  '2', 'BOLT_M6',
  '0', 'ENDBLK',
  '0', 'ENDSEC',
  '0', 'SECTION',
  '2', 'ENTITIES',
  '0', 'LINE',
  '8', 'OUTLINE',
  '0', 'LINE',
  '8', 'OUTLINE',
  '0', 'CIRCLE',
  '8', 'OUTLINE',
  '0', 'DIMENSION',
  '8', 'DIMENSIONS',
  '0', 'ENDSEC',
  '0', 'EOF'
].join('\n')

const SAMPLE_STEP_PART = `ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('STEP AP214 mechanical fitting'),'2;1');
FILE_NAME('elbow_quarter_inch.step','2026-12-01T00:00:00',('MST'),('MST'),'Open CASCADE STEP processor 7.7','Open CASCADE','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
#10 = PRODUCT('FJK-ELBOW-025','1/4 inch VCR Elbow','',(#2));
#20 = MANIFOLD_SOLID_BREP('Body',#21);
#30 = ADVANCED_FACE('',(#31),#32,.T.);
#32 = CYLINDRICAL_SURFACE('',#33,3.175);
#40 = ADVANCED_FACE('',(#41),#42,.T.);
#42 = CYLINDRICAL_SURFACE('',#43,3.175);
#50 = ADVANCED_FACE('',(#51),#52,.T.);
#52 = PLANE('',#53);
ENDSEC;
END-ISO-10303-21;
`

const SAMPLE_STEP_ASSEMBLY = `ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Gas panel sub-assembly'),'2;1');
FILE_NAME('gas_stick.stp','2026-12-01T00:00:00',('MST'),('MST'),'Open CASCADE','SOLIDWORKS 2025','');
FILE_SCHEMA(('AP242_MANAGED_MODEL_BASED_3D_ENGINEERING_MIM_LF'));
ENDSEC;
DATA;
#1 = PRODUCT('GAS-STICK','Gas Stick Assembly','',(#2));
#2 = PRODUCT('VALVE-01','Diaphragm Valve','',(#3));
#10 = MANIFOLD_SOLID_BREP('ValveBody',#11);
#20 = MANIFOLD_SOLID_BREP('TubeBody',#21);
#30 = NEXT_ASSEMBLY_USAGE_OCCURRENCE('NAUO1','ValveInstance','',#1,#2,$);
ENDSEC;
END-ISO-10303-21;
`

test('inspectDxfContent parses ASCII DXF header, units, extents, layers, blocks, and entities offline', () => {
  const report = inspectDxfContent(Buffer.from(SAMPLE_ASCII_DXF, 'utf8'), 'bracket.dxf')
  assert.equal(report.offline_only, true)
  assert.equal(report.format, 'ascii_dxf')
  assert.equal(report.acad_version_code, 'AC1032')
  assert.equal(report.acad_version_label, 'AutoCAD 2018+')
  assert.equal(report.units_code, 4)
  assert.equal(report.units_label, 'millimeters')
  assert.deepEqual(report.extents, {
    min_x: 0,
    min_y: 0,
    max_x: 120.5,
    max_y: 80.25,
    width: 120.5,
    height: 80.25
  })
  assert.equal(report.layer_count, 2)
  assert.deepEqual(report.layers, ['DIMENSIONS', 'OUTLINE'])
  assert.equal(report.block_count, 1)
  assert.equal(report.total_entities, 4)
  assert.equal(report.entity_counts.LINE, 2)
  assert.equal(report.entity_counts.CIRCLE, 1)
  assert.equal(report.entity_counts.DIMENSION, 1)
})

test('inspectDxfContent detects Binary DXF cleanly without crashing', () => {
  const report = inspectDxfContent(Buffer.from('AutoCAD Binary DXF\r\n\x1a\0binarybytes', 'latin1'), 'bin.dxf')
  assert.equal(report.format, 'binary_dxf')
  assert.equal(report.total_entities, 0)
  assert.ok(report.readiness_notes[0].includes('Binary DXF'))
})

test('inspectStepContent parses AP214 solid B-Rep part and detects cylindrical port surfaces', () => {
  const report = inspectStepContent(Buffer.from(SAMPLE_STEP_PART, 'utf8'), 'elbow_quarter_inch.step')
  assert.equal(report.offline_only, true)
  assert.equal(report.is_iso_10303_21, true)
  assert.equal(report.schema, 'AUTOMOTIVE_DESIGN')
  assert.equal(report.originating_system, 'Open CASCADE')
  assert.equal(report.model_kind, 'single_solid')
  assert.equal(report.counts.manifold_solid_breps, 1)
  assert.equal(report.counts.advanced_faces, 3)
  assert.equal(report.counts.cylindrical_surfaces, 2)
  assert.equal(report.counts.planes, 1)
  assert.deepEqual(report.product_names, ['1/4 inch VCR Elbow'])
  assert.ok(report.notes.some((n) => n.includes('cylindrical port-axis')))
})

test('inspectStepContent detects multi-part AP242 STEP assemblies', () => {
  const report = inspectStepContent(Buffer.from(SAMPLE_STEP_ASSEMBLY, 'utf8'), 'gas_stick.stp')
  assert.equal(report.is_iso_10303_21, true)
  assert.equal(report.model_kind, 'assembly')
  assert.equal(report.counts.assembly_occurrences, 1)
  assert.equal(report.counts.manifold_solid_breps, 2)
  assert.equal(report.originating_system, 'SOLIDWORKS 2025')
})

test('MstCloudClient defaults to production app.mst-us.ai origin', () => {
  const c = new MstCloudClient()
  assert.equal(c.getBaseUrl(), 'https://app.mst-us.ai')
})

test('querySemiF78IgsCatalog exposes all 30 MIT SEMI F78 IGS 1.125" & 1.500" parts offline', () => {
  const all = querySemiF78IgsCatalog()
  assert.equal(all.offline_only, true)
  assert.equal(all.license, 'MIT')
  assert.equal(all.total_catalog_parts, 30)
  assert.equal(all.matched_count, 30)

  const blocks = querySemiF78IgsCatalog({ kind: 'block' })
  assert.equal(blocks.matched_count, 16)

  const components = querySemiF78IgsCatalog({ kind: 'component' })
  assert.equal(components.matched_count, 14)

  const mfc1125 = querySemiF78IgsCatalog({ igs_size: '1.125', kind: 'component', search: 'mfc' })
  assert.equal(mfc1125.matched_count, 1)
  assert.equal(mfc1125.parts[0].partNumber, 'MST-IGS-1.125-MFC')
  assert.equal(mfc1125.parts[0].ports.length, 2)
  assert.equal(mfc1125.parts[0].bolt_offsets_xy?.length, 4)
  assert.ok(mfc1125.parts[0].rawStepUrl.startsWith('https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/'))
})

test('auditStepFolderLocal detects exact and topological STEP duplicates completely offline', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'mst-cad-mcp-audit-'))
  try {
    await fs.writeFile(path.join(tmpDir, 'PN-1001.step'), SAMPLE_STEP_PART, 'utf8')
    await fs.writeFile(path.join(tmpDir, 'PN-2002_copy.step'), SAMPLE_STEP_PART, 'utf8')
    await fs.writeFile(
      path.join(tmpDir, 'PN-3003_renamed.stp'),
      SAMPLE_STEP_PART.replace('FJK-ELBOW-025', 'SUPPLIER-ALT-99'),
      'utf8'
    )
    const report = await auditStepFolderLocal(tmpDir, { costPerDuplicateUsd: 1000 })
    assert.equal(report.offline_only, true)
    assert.equal(report.network_calls, 0)
    assert.equal(report.total_step_files, 3)
    assert.equal(report.exact_redundant_files, 1)
    assert.equal(report.topological_redundant_candidates, 2)
    assert.equal(report.estimated_annual_savings_usd, 2000)
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true })
  }
})
