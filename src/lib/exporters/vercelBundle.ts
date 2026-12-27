import {
  getOfficialTremorBlock,
  THEMES,
  type DashboardSpec,
} from '@shared/index.js';

function toComponentSlug(title: string): string {
  const words = title
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 4)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  const raw = words.join('');
  return /^[A-Za-z]/.test(raw) ? `${raw}Dashboard` : 'IndustryDashboard';
}

function toFileSlug(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'vercel-dashboard'
  );
}

/**
 * Generates a 100% self-contained `'use client';` React + Tailwind TSX dashboard
 * with inline SVG charts, donut rings, tracker bars, tabs, and live filters — zero extra chart
 * package dependencies required, ready to drop straight into any Next.js / Vercel app.
 */
export function buildVercelDropInTsx(spec: DashboardSpec): string {
  const compName = toComponentSlug(spec.title);
  const theme = THEMES[spec.themeId];
  const categoryMap: Record<string, string> = {};
  for (const tab of spec.tabs) {
    for (const w of tab.widgets) {
      if (w.type === 'tremor_block') {
        const meta = getOfficialTremorBlock(w.blockId);
        if (meta) categoryMap[w.blockId] = meta.categoryId;
      }
    }
  }

  return `'use client';

/**
 * ${spec.title}
 * ${spec.subtitle}
 *
 * Drop-in React + Tailwind CSS component compatible with Next.js App Router & Vercel.
 * Zero extra chart dependencies required — place in e.g. \`app/dashboard/page.tsx\` or \`components/${compName}.tsx\`.
 */
import React, { useMemo, useState } from 'react';

const DASHBOARD_SPEC = ${JSON.stringify(spec, null, 2)} as const;
const THEME = ${JSON.stringify(theme, null, 2)} as const;
const TREMOR_CATEGORY_MAP: Record<string, string> = ${JSON.stringify(categoryMap, null, 2)};

function numVal(v: unknown): number | null {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v !== 'string') return null;
  const c = v.trim().replace(/^[+$€£¥]\\s*/, '').replace(/%$/, '').replace(/,/g, '');
  if (!/^[+-]?\\d+(?:\\.\\d+)?$/.test(c)) return null;
  const n = Number(c);
  return Number.isFinite(n) ? n : null;
}

function fmtVal(v: unknown, format?: string): string {
  if (v === null || v === undefined) return '—';
  const n = numVal(v);
  if (n === null) return String(v);
  if (format === 'currency') {
    return n >= 1e6 ? \`$\${(n / 1e6).toFixed(2)}M\` : n >= 1e3 ? \`$\${(n / 1e3).toFixed(1)}K\` : \`$\${n.toFixed(0)}\`;
  }
  if (format === 'percent') return \`\${n.toFixed(1)}%\`;
  if (format === 'duration') return \`\${n.toFixed(1)}\`;
  if (format === 'integer') return Math.round(n).toLocaleString();
  if (format === 'compact') {
    return n >= 1e6 ? \`\${(n / 1e6).toFixed(2)}M\` : n >= 1e3 ? \`\${(n / 1e3).toFixed(1)}K\` : n.toFixed(1);
  }
  return n.toLocaleString();
}

const TremorWidgetCard: React.FC<{ widget: any; rows: any[] }> = ({ widget, rows }) => {
  const cat = TREMOR_CATEGORY_MAP[widget.blockId] || '';
  const keys = rows.length ? Object.keys(rows[0]) : [];
  const xKey = widget.xKey || keys[0] || 'entity';
  const valKey = widget.series?.[0]?.key || widget.valueKey || 'primaryMetric';
  const nums = rows.map((r) => numVal(r[valKey])).filter((n): n is number => n !== null);
  const rawVal = widget.value !== undefined ? widget.value : nums.reduce((a, b) => a + b, 0);
  const numV = typeof rawVal === 'number' ? rawVal : numVal(rawVal);
  const delta = typeof widget.delta === 'number' ? widget.delta : 12.4;
  const pct = widget.target && numV ? Math.min(100, Math.max(8, Math.round((numV / widget.target) * 100))) : 84;

  // Area / Line / Bar / Composition Charts (pure SVG)
  if (['area-charts', 'bar-charts', 'line-charts', 'chart-compositions'].includes(cat)) {
    const sKey = widget.series?.[0]?.key || 'seriesA';
    const s2Key = widget.series?.[1]?.key || 'seriesB';
    const vals = (rows.length ? rows : [{ period: 'Jan', seriesA: 42 }, { period: 'Feb', seriesA: 58 }, { period: 'Mar', seriesA: 74 }]).map((r) => Number(r[sKey] ?? 0));
    const vals2 = rows.map((r) => Number(r[s2Key] ?? 0));
    const labels = rows.map((r) => String(r[xKey] ?? ''));
    const maxV = Math.max(...vals, ...vals2, 1);

    if (cat === 'bar-charts') {
      return (
        <div className="mt-3 space-y-2">
          <div className="flex h-44 items-end gap-2">
            {vals.map((v, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div className="flex w-full max-w-8 flex-1 items-end gap-0.5">
                  <div className="flex-1 rounded-t" style={{ height: \`\${Math.max(8, (v / maxV) * 90)}%\`, background: THEME.chartPalette[0] }} />
                  {vals2[i] !== undefined && (
                    <div className="flex-1 rounded-t opacity-75" style={{ height: \`\${Math.max(8, (vals2[i] / maxV) * 90)}%\`, background: THEME.chartPalette[1] }} />
                  )}
                </div>
                <span className="text-[10px] truncate" style={{ color: THEME.colors.textMuted }}>{labels[i] ?? ''}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    const linePts = vals.map((v, i) => \`\${((i / Math.max(1, vals.length - 1)) * 300).toFixed(1)},\${(110 - (v / maxV) * 95).toFixed(1)}\`).join(' ');
    return (
      <div className="mt-3">
        <svg viewBox="0 0 300 120" className="h-44 w-full" preserveAspectRatio="none">
          <polyline fill="none" stroke={THEME.chartPalette[0]} strokeWidth="2.5" points={linePts} />
          {cat === 'area-charts' && <polygon fill={THEME.chartPalette[0]} fillOpacity="0.14" points={\`0,115 \${linePts} 300,115\`} />}
        </svg>
        <div className="mt-1 flex justify-between text-[10px]" style={{ color: THEME.colors.textMuted }}>
          {labels.map((l, i) => <span key={i}>{l}</span>)}
        </div>
      </div>
    );
  }

  // Donut Chart
  if (cat === 'donut-charts') {
    const items = rows.slice(0, 5).map((r) => ({ label: String(r[xKey] ?? 'Segment'), value: Math.max(1, numVal(r[valKey]) ?? 1) }));
    const tot = items.reduce((a, b) => a + b.value, 0) || 1;
    const radius = 34;
    const circ = 2 * Math.PI * radius;
    let acc = 0;
    return (
      <div className="mt-3 flex items-center gap-5">
        <svg viewBox="0 0 84 84" className="h-28 w-28 shrink-0 -rotate-90">
          {items.map((it, i) => {
            const dash = (it.value / tot) * circ;
            const offset = -acc;
            acc += dash;
            return <circle key={it.label} cx="42" cy="42" r={radius} fill="none" stroke={THEME.chartPalette[i % THEME.chartPalette.length]} strokeWidth="9" strokeDasharray={\`\${dash} \${circ - dash}\`} strokeDashoffset={offset} />;
          })}
        </svg>
        <ul className="flex-1 space-y-1.5 text-xs">
          {items.map((it, i) => (
            <li key={it.label} className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 truncate">
                <span className="h-2 w-2 rounded-full" style={{ background: THEME.chartPalette[i % THEME.chartPalette.length] }} />
                <span className="truncate">{it.label}</span>
              </span>
              <span className="font-semibold tabular-nums">{fmtVal(it.value, widget.format)}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // Bar List
  if (cat === 'bar-lists') {
    const list = rows.slice(0, 5).map((r) => ({ name: String(r[xKey] ?? 'Item'), value: Math.max(1, numVal(r[valKey]) ?? 1) }));
    const max = Math.max(...list.map((l) => l.value), 1);
    return (
      <div className="mt-3 space-y-2">
        {list.map((it) => (
          <div key={it.name} className="flex items-center justify-between gap-3">
            <div className="relative flex h-7 flex-1 items-center">
              <div className="absolute inset-y-0 left-0 rounded" style={{ width: \`\${Math.max(5, (it.value / max) * 100)}%\`, background: THEME.colors.primarySoft }} />
              <span className="relative z-10 truncate px-2 text-xs font-medium">{it.name}</span>
            </div>
            <span className="text-xs font-semibold tabular-nums">{fmtVal(it.value, widget.format)}</span>
          </div>
        ))}
      </div>
    );
  }

  // Tables, Table Actions, Pagination
  if (['tables', 'table-actions', 'table-pagination'].includes(cat)) {
    const cols = widget.columns?.length ? widget.columns : keys.slice(0, 4).map((k) => ({ key: k, label: k }));
    return (
      <div className="mt-3 overflow-x-auto rounded-lg border" style={{ borderColor: THEME.colors.border }}>
        <table className="w-full text-left text-xs">
          <thead style={{ background: THEME.colors.surfaceMuted }}>
            <tr>
              {cols.map((c: any) => <th key={c.key} className="px-3 py-2 font-semibold">{c.label}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: THEME.colors.border }}>
            {rows.slice(0, 8).map((r, ri) => (
              <tr key={ri}>
                {cols.map((c: any) => (
                  <td key={c.key} className="px-3 py-2 tabular-nums">
                    {c.format ? fmtVal(r[c.key], c.format) : String(r[c.key] ?? '—')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Status Monitoring Tracker
  if (cat === 'status-monitoring') {
    return (
      <div className="mt-3 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium">Operational telemetry</span>
          <span className="rounded-full px-2 py-0.5 font-semibold" style={{ background: THEME.colors.positiveSoft, color: THEME.colors.positive }}>99.95% SLA</span>
        </div>
        <div className="flex h-7 gap-1 rounded-lg border p-1" style={{ borderColor: THEME.colors.border }}>
          {Array.from({ length: 24 }, (_, idx) => (
            <div key={idx} className="flex-1 rounded-sm" style={{ background: idx === 16 ? THEME.colors.warning : THEME.colors.positive }} />
          ))}
        </div>
      </div>
    );
  }

  // Default KPI / Quota / Workflow Card
  return (
    <div className="mt-2 space-y-2.5">
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold tabular-nums">{typeof rawVal === 'number' ? fmtVal(rawVal, widget.format) : String(rawVal)}</span>
        <span
          className="rounded-full px-2 py-0.5 text-xs font-semibold"
          style={{
            background: delta >= 0 ? THEME.colors.positiveSoft : THEME.colors.negativeSoft,
            color: delta >= 0 ? THEME.colors.positive : THEME.colors.negative,
          }}
        >
          {delta > 0 ? '+' : ''}{delta.toFixed(1)}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: THEME.colors.surfaceMuted }}>
        <div className="h-full rounded-full" style={{ width: \`\${pct}%\`, background: THEME.colors.primary }} />
      </div>
      {widget.comparisonLabel && <div className="text-xs" style={{ color: THEME.colors.textMuted }}>{widget.comparisonLabel}</div>}
    </div>
  );
};

export function ${compName}() {
  const [activeTabId, setActiveTabId] = useState<string>(DASHBOARD_SPEC.tabs[0].id);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const tab = DASHBOARD_SPEC.tabs.find((t) => t.id === activeTabId) || DASHBOARD_SPEC.tabs[0];
  const layoutMap = Object.fromEntries((tab.layout || []).map((l) => [l.i, l]));
  const activeFilters = DASHBOARD_SPEC.globalFilters || [];

  const filterRows = useMemo(() => {
    return (inputRows: readonly any[]) => {
      if (!activeFilters.length) return [...inputRows];
      return inputRows.filter((row) =>
        activeFilters.every((f: any) => {
          const val = filters[f.id];
          if (!val || val === 'All') return true;
          return String(row[f.field] ?? '') === val;
        })
      );
    };
  }, [activeFilters, filters]);

  return (
    <div className="min-h-screen p-6" style={{ background: THEME.colors.canvas, color: THEME.colors.text }}>
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b pb-4" style={{ borderColor: THEME.colors.border }}>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{DASHBOARD_SPEC.title}</h1>
            <p className="mt-1 text-sm" style={{ color: THEME.colors.textMuted }}>{DASHBOARD_SPEC.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {DASHBOARD_SPEC.tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTabId(t.id)}
                className="rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer"
                style={{
                  background: t.id === activeTabId ? THEME.colors.primary : THEME.colors.surface,
                  color: t.id === activeTabId ? THEME.colors.primaryText : THEME.colors.text,
                  border: \`1px solid \${THEME.colors.border}\`,
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </header>

        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            {activeFilters.map((f: any) => (
              <label key={f.id} className="inline-flex items-center gap-1.5 text-xs">
                <span style={{ color: THEME.colors.textMuted }}>{f.label}:</span>
                <select
                  value={filters[f.id] || 'All'}
                  onChange={(e) => setFilters((prev) => ({ ...prev, [f.id]: e.target.value }))}
                  className="rounded-lg border px-2.5 py-1 text-xs font-medium"
                  style={{ borderColor: THEME.colors.border, background: THEME.colors.surface, color: THEME.colors.text }}
                >
                  {(f.options || ['All']).map((opt: string) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        )}

        <div className="grid grid-cols-12 gap-4">
          {tab.widgets.map((w: any) => {
            const colSpan = Math.min(12, Math.max(3, layoutMap[w.id]?.w || 6));
            const baseRows = (w.inlineData?.length ? w.inlineData : undefined) || (w.datasetKey ? (DASHBOARD_SPEC.datasets as any)[w.datasetKey] || [] : []);
            const rows = filterRows(baseRows);
            return (
              <div
                key={w.id}
                className="rounded-xl border p-4 col-span-12"
                style={{ gridColumn: \`span \${colSpan} / span \${colSpan}\`, background: THEME.colors.surface, borderColor: THEME.colors.border }}
              >
                <div className="font-semibold text-sm">{w.title}</div>
                {w.subtitle && <div className="mt-0.5 text-xs" style={{ color: THEME.colors.textMuted }}>{w.subtitle}</div>}
                <TremorWidgetCard widget={w} rows={rows} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ${compName};
`;
}

export function downloadVercelDropInTsx(spec: DashboardSpec): void {
  const code = buildVercelDropInTsx(spec);
  const blob = new Blob([code], { type: 'text/typescript;charset=utf-8' });
  const slug = toFileSlug(spec.title);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug}-vercel-dashboard.tsx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
