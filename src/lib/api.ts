import type {
  DashboardBrief,
  DashboardPlan,
  DashboardSpec,
  DatasetProfile,
  DatasetQueryRequest,
  RefineResponse,
} from '@shared/index.js';

export interface HealthInfo {
  ok: boolean;
  geminiConfigured: boolean;
  mode: 'live' | 'demo';
  primaryModel: string;
  fastModel: string;
  maxUploadBytes: number;
  rawModeMaxRows: number;
  activeDatasets: number;
}

async function readJsonOrThrow<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = (data as { error?: string })?.error || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

export async function fetchHealth(): Promise<HealthInfo> {
  const res = await fetch('/api/health');
  return readJsonOrThrow<HealthInfo>(res);
}

export async function uploadDataset(file: File): Promise<DatasetProfile> {
  const form = new FormData();
  form.append('file', file);
  const res = await fetch('/api/datasets/upload', {
    method: 'POST',
    body: form,
  });
  const data = await readJsonOrThrow<{ profile: DatasetProfile }>(res);
  return data.profile;
}

export async function queryDataset(
  datasetId: string,
  query: DatasetQueryRequest
): Promise<{
  totalMatched: number;
  rows: Record<string, unknown>[];
  aggregated?: Array<{ key: string; value: number; count: number }>;
}> {
  const res = await fetch(`/api/datasets/${encodeURIComponent(datasetId)}/query`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(query),
  });
  return readJsonOrThrow(res);
}

export async function requestDashboardPlan(
  brief: DashboardBrief,
  datasetProfile?: DatasetProfile | null
): Promise<{ plan: DashboardPlan; source: 'gemini' | 'demo'; model: string }> {
  const res = await fetch('/api/plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(
      datasetProfile ? { brief, datasetProfile } : brief
    ),
  });
  return readJsonOrThrow(res);
}

export async function requestGenerateDashboard(
  brief: DashboardBrief,
  plan: DashboardPlan,
  datasetProfile?: DatasetProfile | null
): Promise<{ dashboard: DashboardSpec; source: 'gemini' | 'demo'; model: string }> {
  const res = await fetch('/api/dashboards/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(
      datasetProfile ? { brief, plan, datasetProfile } : { brief, plan }
    ),
  });
  return readJsonOrThrow(res);
}

export async function requestRefineDashboard(params: {
  dashboard: DashboardSpec;
  instruction: string;
  activeTabId: string;
}): Promise<RefineResponse> {
  const res = await fetch('/api/dashboards/refine', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  return readJsonOrThrow<RefineResponse>(res);
}
