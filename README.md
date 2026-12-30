# MST CAD MCP Server (`@mst-sg/mst-cad-mcp`)

[![mst-sg/mst-cad-mcp MCP server](https://glama.ai/mcp/servers/mst-sg/mst-cad-mcp/badges/score.svg)](https://glama.ai/mcp/servers/mst-sg/mst-cad-mcp)
[![MST AI Engineer v2.6](https://img.shields.io/badge/MST_AI_Engineer-v2.6_Changelog-10b981?style=flat-square)](https://app.mst-us.ai/changelog?utm_source=github&utm_medium=repo&utm_campaign=mst_cad_mcp)
[![GrabCAD Native .SLDASM](https://img.shields.io/badge/GrabCAD-22--Part_.SLDASM_Proof-0ea5e9?style=flat-square)](https://grabcad.com/library/sih4-purge-bridge-semiconductor-gasbox-assembly-solidworks-2024-sldasm-1)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25472231.svg)](https://doi.org/10.5281/zenodo.25472231)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Hugging Face MST-BRepA v5](https://img.shields.io/badge/Hugging_Face-MST--BRepA--v5-ffd21e?logo=huggingface&logoColor=black)](https://huggingface.co/mst-sg/MST-BRepA-v5-MechAware)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-mst-sg-mst-cad-mcp-21eef877/badge.svg)](https://www.tensorblock.co/mcp/servers/github-mst-sg-mst-cad-mcp-21eef877)


An MIT-licensed **Model Context Protocol (MCP)** server connecting **Claude Desktop, Cursor, Claude Code, Windsurf, and Antigravity** to real **OpenCASCADE B-Rep CAD geometry** (watertight `.STEP` AP214, native editable **SOLIDWORKS** Feature Tree macros, 2D HLR verification, and verified Excel BOMs — **not unusable AI meshes**).

<p align="center">
  <img src="./assets/01_v26_industrial_cad_breakthroughs.png" alt="MST AI Engineer v2.6 Real-World Industrial CAD & BOM Breakthroughs" width="100%" />
</p>

> **What's New in [`MST AI Engineer v2.6`](https://app.mst-us.ai/changelog?utm_source=github&utm_medium=repo&utm_campaign=mst_cad_mcp) (Dec 30, 2026):**
> - **`MST-CAD 2.6`** — AI Multi-Page AutoCAD SHX PDF Auto-Split (`21 pages, 0 selectable text → 30.9s` auto-split 3D + `6.3s` zero-reupload per-page switch) & 22k-curve factory DWG layouts → multi-body 3D STEP in `13.7s`.
> - **`MST-BRepA 5.2`** — Multi-Z Stepped STEP → Native SOLIDWORKS Feature Tree (`21.2% → 89.6%` volumetric IoU, `95.7%` volume match) + `0.07 ms` pure-CPU PDM 3D duplicate audit + ID-free `AddMate5` assembly poses.
> - **`MST-PID 2.1`** — Semiconductor P&ID → zero-collision native `.SLDASM` GasBox ([verify 22 native SOLIDWORKS 2024 parts on GrabCAD](https://grabcad.com/library/sih4-purge-bridge-semiconductor-gasbox-assembly-solidworks-2024-sldasm-1)).
> - **`MST-BOM 2.4`** — 100% vector-exact CAD tables + HD Vision MTO for SHX electrical switchgear SLDs (`0 → 57 rows` at `~6s/sheet`, cover pages auto-filtered).
> - **Launch Bonus**: Redeem promo code **`PH2027`** (or **`HN2027`**) on [app.mst-us.ai/account](https://app.mst-us.ai/account) for **3 free STEP / SOLIDWORKS macro unlock credits**.

<details>
<summary><strong>Why Factories Can't Use AI Meshes — Consumer 3D Mesh vs. MST Neuro-Symbolic B-Rep</strong></summary>
<br />
<img src="./assets/02_mesh_ai_vs_mst_brep_matrix.png" alt="Consumer 3D Mesh vs MST Neuro-Symbolic B-Rep" width="100%" />
</details>

## Glama MCP Server Listing

View the verified server listing on [Glama (`@mst-sg/mst-cad-mcp`)](https://glama.ai/mcp/servers/mst-sg/mst-cad-mcp) to:

- browse all 13 CAD tools, schemas, and verified Glama ratings (`A` tool definitions / `A` security & metadata / `B` maintenance) before installing
- test the server online using [Glama MCP Inspector](https://glama.ai/mcp/inspector)

<a href="https://glama.ai/mcp/servers/mst-sg/mst-cad-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/mst-sg/mst-cad-mcp/badges/card.svg" alt="MST CAD MCP server" />
</a>

- **100% Offline Local CAD Inspectors (zero upload):** inspect local `.dxf` drawings (AutoCAD version, `$INSUNITS`, extents, layers, blocks, entity breakdown, 2D→3D readiness hints) and local `.step`/`.stp` models (ISO-10303-21 schema AP203/AP214/AP242, originating CAD system, B-Rep solid/face/cylindrical surface & assembly occurrence counts) without sending files over the network.
- **Cloud 2D CAD → Editable 3D STEP & Drawing Diff (`app.mst-us.ai`):** connect Claude Desktop, Cursor, Claude Code, Windsurf, or Antigravity to [MST AI Engineer Cloud](https://app.mst-us.ai/2d-to-3d) for deterministic OpenCASCADE 2D DXF/DWG-to-B-Rep STEP preview, HLR projection scoring, library-driven STEP assembly (built-in catalog or BYO `.step` parts), Revit/IFC clearance envelopes, and pixel-accurate 2D drawing revision diff.

> **Privacy & Deployment Boundary:**
> - `inspect_dxf_local`, `inspect_step_local`, `audit_step_folder_local`, and `list_semi_f78_igs_parts` run **100% locally offline (zero network calls)**.
> - Cloud tools send files to `https://app.mst-us.ai` and are intended strictly for **built-in public benchmarks and non-confidential evaluation files**. Do **not** upload ITAR, NDA, or proprietary customer drawings to the public cloud.
> - Confidential production drawings, air-gapped PDM 3D deduplication, and private SOLIDWORKS/P&ID libraries are supported via MST's on-premise **NeuroBox D / Docker** deployment ([details](https://mst-us.ai/product/)).

---

## Available MCP Tools (13 Tools)

| Tool | Runs Where | What it does |
| --- | --- | --- |
| `inspect_dxf_local` | **Local (Offline)** | Parse AutoCAD version, `$INSUNITS`, bounding extents, layers, block count, entity counts, and 2D→3D readiness notes from a local `.dxf` file |
| `inspect_step_local` | **Local (Offline)** | Parse ISO-10303-21 header (`AP203`/`AP214`/`AP242`), originating CAD software, product names, `MANIFOLD_SOLID_BREP`, `CYLINDRICAL_SURFACE`, and assembly occurrence counts |
| `audit_step_folder_local` | **Local (Offline)** | Scan an entire local folder of `.step`/`.stp` files (0 network calls) to detect exact & topological-signature duplicate candidates + estimated annual PDM cost savings |
| `list_semi_f78_igs_parts` | **Local (Offline)** | Query MST's MIT-licensed **SEMI F78 IGS 1.125" & 1.500" 3D STEP catalog** (30 clean-room substrate blocks & surface-mount valves/MFC/filters) with exact C-Seal port coordinates, 4× M4 bolt offsets, and direct `.STEP` download URLs |
| `get_brepa_status_and_benchmarks` | Cloud API | Fetch live **MST-BRepA v5-MechAware** benchmarks (`93,386` B-Rep graphs, MFCAD++ `99.87%`, Port Seg `83.95%`, 20-class Top-1 `84.27%`, SW2024 `100%` rebuild) & built-in public NIST/SEMI samples |
| `analyze_step_feature_tree` | Cloud Engine | Run **MST-BRepA v5** on public NIST/SEMI samples (`nist_ftc10`, `nist_ctc02`, `mst_igs_block`, `mst_igs_mfc`) or a non-confidential `.step`/3D `.dwg` for machining features, CNC DFM, 3D ports & SOLIDWORKS 2024 SP5 macro preview |
| `audit_pdm_3d_duplicates` | Cloud Engine | Run **0.07 ms pure-CPU 3D geometric fingerprint deduplication** on the Demo PDM Vault or up to 20 non-confidential `.step`/3D `.dwg` files via [app.mst-us.ai/pdm-duplicate-search](https://app.mst-us.ai/pdm-duplicate-search) |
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

- **MST-BRepA v5 Benchmarks & Offline STEP Audit Kit (MIT)**: Live NIST/SEMI reproducibility verifier, verified SOLIDWORKS 2024 SP5 `.bas` macro outputs & offline STEP folder duplicate auditor -> https://github.com/mst-sg/mst-brepa-benchmark
- **Live Dumb STEP → SOLIDWORKS Feature Tree (`MST-BRepA v5`)**: https://app.mst-us.ai/step-to-feature-tree (benchmarks: https://app.mst-us.ai/benchmarks/mst-brepa-v3)
- **Live PDM 3D Duplicate Audit (`0.07 ms` Pure CPU)**: https://app.mst-us.ai/pdm-duplicate-search
- **MIT SEMI F78 IGS 1.125" & 1.500" 3D STEP Library**: 30 clean-room OpenCASCADE B-Rep substrate blocks & surface-mount valves/MFC/filters + 2 assembled Gas Box packs (`STEP` + BOM CSV + SOLIDWORKS VBA macro) -> https://github.com/mst-sg/semi-f78-igs-step-library
- **Live P&ID -> 3D Semiconductor Gas-Box Studio (Free 3D Preview, Zero Signup)**: 1-click switch between SEMI F78 IGS 1.125" / 1.500" and 1/4" VCR orbital-weld -> https://app.mst-us.ai/pid-to-3d
- **Live AI Assembly Mates & 16p/32p/40p Gas-Stick Chains (Zero Face IDs, Pure CPU)**: Dumb `.step` → `AddMate5` JSON + OpenCASCADE zero-clash reranking (`93.0%` pairwise symmetry-exact; `16p` `15/15` POS & `0/29` clashes; `32p`/`40p` anonymized chains with honest `13p` & OOD limits) -> https://app.mst-us.ai/assembly-mates?utm_source=github&utm_medium=repo&utm_campaign=mst_cad_mcp
- **MST-BRepA v5 Technical Report (Zenodo Permanent DOI)**: https://doi.org/10.5281/zenodo.25472231
