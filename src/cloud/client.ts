import fs from 'node:fs/promises'
import path from 'node:path'

export interface MstCloudClientConfig {
  baseUrl?: string
  bearerToken?: string
  userAgent?: string
}

export class MstCloudClient {
  private readonly baseUrl: string
  private readonly bearerToken: string | null
  private readonly userAgent: string
  private guestToken: string | null = null

  constructor(config: MstCloudClientConfig = {}) {
    this.baseUrl = (config.baseUrl ?? process.env.MST_CAD_BASE_URL ?? 'https://app.mst-us.ai').replace(/\/+$/, '')
    this.bearerToken = config.bearerToken ?? process.env.MST_CAD_TOKEN ?? null
    this.userAgent = config.userAgent ?? 'MST-CAD-MCP/0.3.0 (https://github.com/mst-sg/mst-cad-mcp)'
  }

  public getBaseUrl(): string {
    return this.baseUrl
  }

  private authHeaders(extra: Record<string, string> = {}): Record<string, string> {
    const h: Record<string, string> = {
      'User-Agent': this.userAgent,
      Accept: 'application/json',
      ...extra
    }
    if (this.bearerToken) {
      h.Authorization = `Bearer ${this.bearerToken}`
    } else if (this.guestToken) {
      h['x-guest-token'] = this.guestToken
    }
    return h
  }

  public async ensureGuestSession(): Promise<string | null> {
    if (this.bearerToken) return null
    if (this.guestToken) return this.guestToken

    const res = await fetch(`${this.baseUrl}/api/auth/guest`, {
      method: 'POST',
      headers: this.authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({
        utm: {
          utm_source: 'mcp',
          utm_medium: 'mst_cad_mcp',
          utm_campaign: 'open_source_mcp',
          landing_path: '/2d-to-3d'
        }
      })
    })
    if (!res.ok) {
      const txt = await res.text().catch(() => '')
      throw new Error(`Guest session bootstrap failed (HTTP ${res.status}): ${txt.slice(0, 200)}`)
    }
    const data = (await res.json()) as { guest_token?: string | null }
    if (data.guest_token) {
      this.guestToken = data.guest_token
    }
    return this.guestToken
  }

  public async listSamples(): Promise<unknown> {
    const res = await fetch(`${this.baseUrl}/api/samples`, {
      headers: this.authHeaders()
    })
    if (!res.ok) throw new Error(`GET /api/samples failed (HTTP ${res.status})`)
    return res.json()
  }

  public async getPricingPlans(): Promise<unknown> {
    const res = await fetch(`${this.baseUrl}/api/billing/plans`, {
      headers: this.authHeaders()
    })
    if (!res.ok) throw new Error(`GET /api/billing/plans failed (HTTP ${res.status})`)
    return res.json()
  }

  public async getBrepaStatus(): Promise<Record<string, unknown>> {
    const res = await fetch(`${this.baseUrl}/api/brepa/status`, {
      headers: this.authHeaders()
    })
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) throw new Error(`GET /api/brepa/status failed (HTTP ${res.status})`)
    return {
      ...body,
      workbench_url: `${this.baseUrl}/step-to-feature-tree`,
      pdm_dedup_url: `${this.baseUrl}/pdm-duplicate-search`,
      benchmarks_url: `${this.baseUrl}/benchmarks/mst-brepa-v3`
    }
  }

  public async analyzeStepFeatureTree(params: {
    sampleId?: 'nist_ftc10' | 'nist_ctc02' | 'mst_igs_block' | 'mst_igs_mfc'
    stepPath?: string
  }): Promise<Record<string, unknown>> {
    await this.ensureGuestSession()
    let res: Response
    if (params.stepPath) {
      const form = new FormData()
      const absPath = path.resolve(params.stepPath)
      const bytes = await fs.readFile(absPath)
      form.append('file', new Blob([bytes]), path.basename(absPath))
      res = await fetch(`${this.baseUrl}/api/brepa/analyze-step`, {
        method: 'POST',
        headers: this.authHeaders(),
        body: form
      })
    } else {
      res = await fetch(`${this.baseUrl}/api/brepa/analyze-step`, {
        method: 'POST',
        headers: this.authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ sample_id: params.sampleId ?? 'nist_ftc10' })
      })
    }
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      throw new Error(`POST /api/brepa/analyze-step failed (HTTP ${res.status}): ${JSON.stringify(body).slice(0, 300)}`)
    }
    return {
      ...body,
      workbench_url: `${this.baseUrl}/step-to-feature-tree`,
      commercial_note:
        '3D B-Rep feature recognition, CNC DFM, 3D port detection, and interactive preview are free on public/non-confidential files. Full SOLIDWORKS 2024 SP5 native macro export unlocks for 1 credit on app.mst-us.ai; confidential production models run air-gapped On-Premise via Docker / NeuroBox D.'
    }
  }

  public async auditPdmDuplicates(params: {
    stepPaths?: string[]
    demoMode?: boolean
    costPerDuplicateUsd?: number
  }): Promise<Record<string, unknown>> {
    await this.ensureGuestSession()
    const costPerDup = params.costPerDuplicateUsd ?? 1500
    let res: Response
    if (params.stepPaths && params.stepPaths.length > 0 && !params.demoMode) {
      const form = new FormData()
      form.append('cost_per_duplicate_usd', String(costPerDup))
      for (const p of params.stepPaths.slice(0, 20)) {
        const absPath = path.resolve(p)
        const bytes = await fs.readFile(absPath)
        form.append('files', new Blob([bytes]), path.basename(absPath))
      }
      res = await fetch(`${this.baseUrl}/api/brepa/batch-dedup`, {
        method: 'POST',
        headers: this.authHeaders(),
        body: form
      })
    } else {
      res = await fetch(`${this.baseUrl}/api/brepa/batch-dedup`, {
        method: 'POST',
        headers: this.authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ demo_mode: true, cost_per_duplicate_usd: costPerDup })
      })
    }
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      throw new Error(`POST /api/brepa/batch-dedup failed (HTTP ${res.status}): ${JSON.stringify(body).slice(0, 300)}`)
    }
    return {
      ...body,
      workbench_url: `${this.baseUrl}/pdm-duplicate-search`,
      on_premise_note:
        'For confidential corporate PDM vaults (10,000+ parts), deploy the air-gapped 0.07 ms pure-CPU Docker engine on-premise with zero external data transfer.'
    }
  }

  public async runSample2dTo3d(sampleId: string): Promise<Record<string, unknown>> {
    await this.ensureGuestSession()
    const res = await fetch(`${this.baseUrl}/api/jobs/samples/${encodeURIComponent(sampleId)}?sync=1`, {
      method: 'POST',
      headers: this.authHeaders()
    })
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      throw new Error(`POST /api/jobs/samples/${sampleId} failed (HTTP ${res.status}): ${JSON.stringify(body).slice(0, 300)}`)
    }
    return this.enrichJobResponse(body)
  }

  public async runPidSample3d(params: {
    sampleId?: string
    pidInterface?: 'igs_1125' | 'igs_1500' | 'vcr_14' | 'vcr_38' | 'vcr_12'
  } = {}): Promise<Record<string, unknown>> {
    await this.ensureGuestSession()
    const sampleId = params.sampleId ?? 'sample-pid-sih4-purge-gasbox'
    const payload = params.pidInterface ? { pid_interface: params.pidInterface } : {}
    const res = await fetch(`${this.baseUrl}/api/jobs/samples/${encodeURIComponent(sampleId)}?sync=1`, {
      method: 'POST',
      headers: this.authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload)
    })
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      throw new Error(`POST /api/jobs/samples/${sampleId} failed (HTTP ${res.status}): ${JSON.stringify(body).slice(0, 300)}`)
    }
    return this.enrichJobResponse(body)
  }

  public async convertLocalPidTo3dPreview(params: {
    pidPath: string
    pidInterface?: 'auto' | 'igs_1125' | 'igs_1500' | 'vcr_14' | 'vcr_38' | 'vcr_12'
  }): Promise<Record<string, unknown>> {
    await this.ensureGuestSession()
    const form = new FormData()
    const absPid = path.resolve(params.pidPath)
    const pidBytes = await fs.readFile(absPid)
    form.append('file', new Blob([pidBytes]), path.basename(absPid))
    form.append('solver_mode', 'pid_to_3d')
    form.append('deliverable_tier', 'pid_assembly_pack')
    if (params.pidInterface && params.pidInterface !== 'auto') {
      form.append('pid_interface', params.pidInterface)
    }
    form.append('sync', '1')

    const res = await fetch(`${this.baseUrl}/api/jobs/pid-to-3d`, {
      method: 'POST',
      headers: this.authHeaders(),
      body: form
    })
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      throw new Error(`POST /api/jobs/pid-to-3d failed (HTTP ${res.status}): ${JSON.stringify(body).slice(0, 300)}`)
    }
    return this.enrichJobResponse(body)
  }

  public async convertLocalDxfTo3dPreview(params: {
    drawingPath: string
    libraryStepPaths?: string[]
    solverMode?: 'auto' | 'part_multiview' | 'equipment_3view'
    projectionStandard?: 'first_angle' | 'third_angle'
    deliverableTier?: 'standard_step' | 'bim_equipment_pack'
  }): Promise<Record<string, unknown>> {
    await this.ensureGuestSession()
    const form = new FormData()
    const absDrawing = path.resolve(params.drawingPath)
    const drawingBytes = await fs.readFile(absDrawing)
    form.append('files', new Blob([drawingBytes]), path.basename(absDrawing))

    for (const libPath of params.libraryStepPaths ?? []) {
      const absLib = path.resolve(libPath)
      const libBytes = await fs.readFile(absLib)
      form.append('library_files', new Blob([libBytes]), path.basename(absLib))
    }

    if (params.solverMode) form.append('solver_mode', params.solverMode)
    if (params.projectionStandard) form.append('projection_standard', params.projectionStandard)
    if (params.deliverableTier) form.append('deliverable_tier', params.deliverableTier)
    form.append('sync', '1')

    const res = await fetch(`${this.baseUrl}/api/jobs/cad-2d-to-3d`, {
      method: 'POST',
      headers: this.authHeaders(),
      body: form
    })
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      throw new Error(`POST /api/jobs/cad-2d-to-3d failed (HTTP ${res.status}): ${JSON.stringify(body).slice(0, 300)}`)
    }
    return this.enrichJobResponse(body)
  }

  public async runDiffSample(sampleId = 'mechanical_manifold'): Promise<Record<string, unknown>> {
    await this.ensureGuestSession()
    const res = await fetch(`${this.baseUrl}/api/diff/sample`, {
      method: 'POST',
      headers: this.authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ sample_id: sampleId })
    })
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      throw new Error(`POST /api/diff/sample failed (HTTP ${res.status}): ${JSON.stringify(body).slice(0, 300)}`)
    }
    return this.sanitizeDiffResponse(body)
  }

  public async compareLocalDrawings(params: {
    fileAPath: string
    fileBPath: string
    page?: number
  }): Promise<Record<string, unknown>> {
    await this.ensureGuestSession()
    const form = new FormData()
    const absA = path.resolve(params.fileAPath)
    const absB = path.resolve(params.fileBPath)
    const [bytesA, bytesB] = await Promise.all([fs.readFile(absA), fs.readFile(absB)])
    form.append('file_a', new Blob([bytesA]), path.basename(absA))
    form.append('file_b', new Blob([bytesB]), path.basename(absB))
    if (params.page) form.append('page', String(params.page))
    form.append('include_page_scan', 'false')

    const res = await fetch(`${this.baseUrl}/api/diff/compare`, {
      method: 'POST',
      headers: this.authHeaders(),
      body: form
    })
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      throw new Error(`POST /api/diff/compare failed (HTTP ${res.status}): ${JSON.stringify(body).slice(0, 300)}`)
    }
    return this.sanitizeDiffResponse(body)
  }

  private enrichJobResponse(body: Record<string, unknown>): Record<string, unknown> {
    const job = (body.job ?? {}) as Record<string, unknown>
    const jobId = typeof job.id === 'string' ? job.id : null
    const capability = typeof body.capability === 'string' ? body.capability : null
    const isPid = job.module_key === 'pid_to_3d' || job.solver_mode === 'pid_to_3d'
    const route = isPid ? '/pid-to-3d' : '/2d-to-3d'
    const previewUrl = jobId
      ? `${this.baseUrl}${route}?job=${encodeURIComponent(jobId)}${capability ? `&cap=${encodeURIComponent(capability)}` : ''}`
      : `${this.baseUrl}${route}`

    return {
      ok: Boolean(body.ok),
      job_id: jobId,
      module_key: job.module_key ?? null,
      status: job.status ?? null,
      resolved_engine: job.resolved_engine ?? null,
      deliverable_tier: job.deliverable_tier ?? null,
      hlr_score: job.hlr_score ?? null,
      hlr_passed: job.hlr_passed ?? null,
      elapsed_ms: job.elapsed_ms ?? null,
      metrics: job.metrics ?? null,
      failure_code: job.failure_code ?? null,
      failure_message: job.failure_message ?? null,
      unlocked: Boolean(job.unlocked_at),
      interactive_preview_and_unlock_url: previewUrl,
      pricing_url: `${this.baseUrl}/pricing`,
      commercial_note: isPid
        ? 'Built-in P&ID samples include free 3D preview and free STEP/BOM/SOLIDWORKS macro ZIP download on app.mst-us.ai/pid-to-3d. MIT 30-part SEMI F78 IGS STEP library: https://github.com/mst-sg/semi-f78-igs-step-library. Confidential production P&IDs & private PDM libraries run on-premise via NeuroBox D.'
        : '3D preview and HLR verification are free. Editable B-Rep STEP/IFC deliverables unlock on app.mst-us.ai starting at $2.99 per file (non-confidential evaluation files only; confidential production & private PDM libraries run on-premise via NeuroBox D).'
    }
  }

  private sanitizeDiffResponse(body: Record<string, unknown>): Record<string, unknown> {
    // Strip large base64 data-URI images so MCP tool responses stay compact and fast for LLMs
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(body)) {
      if (typeof v === 'string' && v.length > 2000 && (v.startsWith('data:image/') || /^[A-Za-z0-9+/=]{2000,}$/.test(v.slice(0, 2048)))) {
        out[k] = `<omitted_image_payload len=${v.length}>`
      } else {
        out[k] = v
      }
    }
    out.visual_workbench_url = `${this.baseUrl}/drawing-diff`
    return out
  }
}
