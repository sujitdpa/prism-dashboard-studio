import { DashboardSpecSchema, type DashboardSpec } from '@shared/index.js';

/**
 * Neutralizes spreadsheet formula injection (CWE-1236) and escapes RFC-4180 CSV cells.
 */
export function escapeCsvCell(value: unknown): string {
  if (value === null || value === undefined) return '';
  let str = typeof value === 'object' ? JSON.stringify(value) : String(value);
  if (/^[=+\-@\t\r]/.test(str) && !/^-\d+(\.\d+)?$/.test(str.trim())) {
    str = `'${str}`;
  }
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function rowsToCsv(rows: Record<string, unknown>[]): string {
  if (!rows.length) return '';
  const keys = Array.from(
    rows.reduce((set, row) => {
      Object.keys(row).forEach((k) => set.add(k));
      return set;
    }, new Set<string>())
  );
  const header = keys.map(escapeCsvCell).join(',');
  const body = rows.map((row) => keys.map((k) => escapeCsvCell(row[k])).join(','));
  return [header, ...body].join('\r\n');
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadRowsAsCsv(rows: Record<string, unknown>[], filename: string): void {
  const csv = rowsToCsv(rows);
  triggerDownload(new Blob([csv], { type: 'text/csv;charset=utf-8' }), filename);
}

export function downloadDashboardJson(spec: DashboardSpec): void {
  const slug = spec.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'dashboard';
  const json = JSON.stringify(spec, null, 2);
  triggerDownload(new Blob([json], { type: 'application/json;charset=utf-8' }), `${slug}.dashboard.json`);
}

export function downloadAllDatasetsCsv(spec: DashboardSpec): void {
  const entries = Object.entries(spec.datasets).filter(([, rows]) => rows.length > 0);
  if (entries.length === 0) return;
  const slug = spec.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'dashboard';
  // Download primary records or first available dataset
  const [name, rows] = entries.find(([k]) => k === 'records') || entries[0];
  downloadRowsAsCsv(rows, `${slug}-${name}.csv`);
}

/**
 * Detects whether raw JSON text is an exported Prism Studio DashboardSpec.
 * Returns the exact original DashboardSpec untouched if valid, or null for raw data JSON.
 */
export function tryParsePrismDashboardJson(rawText: string): DashboardSpec | null {
  try {
    const parsed: unknown = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    const candidate = parsed as Record<string, unknown>;
    // Fast structural signature guard before full schema parse
    if (!Array.isArray(candidate.tabs) || typeof candidate.title !== 'string' || !candidate.brief) {
      return null;
    }
    const result = DashboardSpecSchema.safeParse(parsed);
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export function parseImportedDashboardJson(rawText: string): DashboardSpec {
  const parsed = JSON.parse(rawText);
  const result = DashboardSpecSchema.safeParse(parsed);
  if (!result.success) {
    const first = result.error.issues[0];
    throw new Error(`Invalid dashboard JSON (${first.path.join('.')}: ${first.message})`);
  }
  return {
    ...result.data,
    updatedAt: new Date().toISOString(),
  };
}
