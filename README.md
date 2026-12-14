# MST CAD MCP Server (`@mst-sg/mst-cad-mcp`)

An MIT-licensed **Model Context Protocol (MCP)** server for mechanical CAD, BIM, and engineering drawing workflows:

- **100% Offline Local CAD Inspectors (zero upload):** inspect local `.dxf` drawings (AutoCAD version, `$INSUNITS`, extents, layers, blocks, entity breakdown, 2D→3D readiness hints) and local `.step`/`.stp` models (ISO-10303-21 schema AP203/AP214/AP242, originating CAD system, B-Rep solid/face/cylindrical surface & assembly occurrence counts) without sending files over the network.
- **Cloud 2D CAD → Editable 3D STEP & Drawing Diff (`app.mst-us.ai`):** connect Claude Desktop, Cursor, Claude Code, Windsurf, or Antigravity to [MST AI Engineer Cloud](https://app.mst-us.ai/2d-to-3d) for deterministic OpenCASCADE 2D DXF/DWG-to-B-Rep STEP preview, HLR projection scoring, library-driven STEP assembly (built-in catalog or BYO `.step` parts), Revit/IFC clearance envelopes, and pixel-accurate 2D drawing revision diff.

> **Privacy & Deployment Boundary:**
> - `inspect_dxf_local` and `inspect_step_local` run **100% locally offline**.
> - Cloud conversion & diff tools send files to `https://app.mst-us.ai` and are intended strictly for **built-in samples and non-confidential evaluation files**. Do **not** upload ITAR, NDA, or proprietary customer drawings to the public cloud.
> - Editable `.step` / `.ifc` downloads unlock on `app.mst-us.ai` starting at **$2.99 per file** (free 3D preview & HLR verification on every run). Confidential production drawings and private PDM/SOLIDWORKS libraries are supported via MST's on-premise **NeuroBox D** deployment ([details](https://mst-us.ai/product/)).

---

## Available MCP Tools

| Tool | Runs Where | What it does |
| --- | --- | --- |
| `inspect_dxf_local` | **Local (Offline)** | Parse AutoCAD version, `$INSUNITS`, bounding extents, layers, block count, entity counts, and 2D→3D readiness notes from a local `.dxf` file |
| `inspect_step_local` | **Local (Offline)** | Parse ISO-10303-21 header (`AP203`/`AP214`/`AP242`), originating CAD software, product names, `MANIFOLD_SOLID_BREP`, `CYLINDRICAL_SURFACE`, and assembly occurrence counts |
| `list_semi_f78_igs_parts` | **Local (Offline)** | Query MST's MIT-licensed **SEMI F78 IGS 1.125" & 1.500" 3D STEP catalog** (30 clean-room substrate blocks & surface-mount valves/MFC/filters) with exact C-Seal port coordinates, 4× M4 bolt offsets, and direct `.STEP` download URLs |
| `generate_pid_to_3d_gas_box` | Cloud Engine | Generate a 3D semiconductor **SEMI F78 IGS 1.125" / 1.500"** or **1/4" VCR** gas stick / gas box / VMB assembly + Rule BOM from built-in samples or a **non-confidential** local P&ID PDF/DXF via [app.mst-us.ai/pid-to-3d](https://app.mst-us.ai/pid-to-3d) |
| `list_mst_samples` | Cloud API | List built-in public sample DXFs and semiconductor P&IDs on `app.mst-us.ai` for free 3D testing without uploading any files |
| `run_sample_2d_to_3d` | Cloud Engine | Run a built-in sample through MST's deterministic OpenCASCADE 2D→3D engine + HLR re-projection verifier (free, no signup) |
| `convert_2d_dxf_to_3d_preview` | Cloud Engine | Submit a **non-confidential** `.dxf`/`.dwg` (plus optional `.step`/`.stp` catalog fittings) to `app.mst-us.ai` for free 3D preview, HLR score, and `$2.99` STEP/IFC unlock link |
| `compare_2d_drawings` | Cloud Engine | Compare two **non-confidential** 2D drawing revisions (`PDF`/`PNG`/`JPG`/`DXF`/`DWG`) or run a built-in mechanical/P&ID diff sample via DrawingDiff V2 |
| `get_mst_pricing_and_deployment` | Cloud API | Fetch live self-serve pricing tiers (`$2.99` single unlock, credit packs, Pro) and public cloud vs. on-premise boundaries |

---

## Quick Setup

Requires **Node.js 18.18+**.

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "mst-cad": {
      "command": "npx",
      "args": ["-y", "github:mst-sg/mst-cad-mcp"]
    }
  }
}
```

### Cursor / Windsurf / VS Code / Antigravity (`mcp.json`)

```json
{
  "mcpServers": {
    "mst-cad": {
      "command": "npx",
      "args": ["-y", "github:mst-sg/mst-cad-mcp"]
    }
  }
}
```

### Claude Code CLI

```bash
claude mcp add mst-cad -- npx -y github:mst-sg/mst-cad-mcp
```

### Run from local clone

```bash
git clone https://github.com/mst-sg/mst-cad-mcp.git
cd mst-cad-mcp
npm install
npm test
npm start
```

Optional environment variables:

- `MST_CAD_BASE_URL` — defaults to `https://app.mst-us.ai`
- `MST_CAD_TOKEN` — optional account bearer token (omit for free guest preview sessions)

---

## Example Prompts in Claude / Cursor

- *"Inspect `./drawings/bracket_revB.dxf` offline and tell me its units, layers, bounding box, and whether it's ready for 2D-to-3D STEP conversion."*
- *"Check `./parts/valve_body.step` locally — is it a single solid B-Rep or an assembly, and how many cylindrical port surfaces does it have?"*
- *"List the built-in MST CAD samples and run `sample-industrial-blower-3view` through the OpenCASCADE 2D-to-3D verifier so I can check the HLR score."*
- *"Compare `./revA.pdf` and `./revB.pdf` (non-confidential test drawings) using MST DrawingDiff."*

---

## Related Open-Source Tools & Cloud Links

- **MST Mechanical Design Tools (MIT open-source browser tools):** https://github.com/mst-sg/mechanical-design-tools ([live tools](https://mst-us.ai/tools/))
- **MST AI Engineer Cloud (2D CAD → 3D STEP, Library Assembly, Revit Clearance, Drawing Diff):** https://app.mst-us.ai/2d-to-3d
- **Library-Driven 3D STEP Assembly:** https://app.mst-us.ai/2d-to-3d/library-driven-assembly
- **Equipment Envelope & Revit Clearance Pack:** https://app.mst-us.ai/2d-to-3d/revit-equipment-clearance-zone

## License

[MIT](./LICENSE) © 2026 Moore Solution Technology Pte. Ltd.

## Related Open-Source CAD Resources & Live Tools

- **MIT SEMI F78 IGS 1.125" & 1.500" 3D STEP Library**: 30 clean-room OpenCASCADE B-Rep substrate blocks & surface-mount valves/MFC/filters + 2 assembled Gas Box packs (`STEP` + BOM CSV + SOLIDWORKS VBA macro) -> https://github.com/mst-sg/semi-f78-igs-step-library
- **Live P&ID -> 3D Semiconductor Gas-Box Studio (Free 3D Preview, Zero Signup)**: 1-click switch between SEMI F78 IGS 1.125" / 1.500" and 1/4" VCR orbital-weld -> https://app.mst-us.ai/pid-to-3d
