import {
  formatMetricValue,
  resolveTremorBlockData,
  type WidgetSpec,
} from '@shared/index.js';

function componentName(title: string): string {
  const cleaned = title
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 4)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');
  return cleaned ? `${cleaned}Card` : 'DashboardMetricCard';
}

function escapeJsx(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$');
}

function generateBoundTremorBlockJsx(
  widget: Extract<WidgetSpec, { type: 'tremor_block' }>,
  rows: Record<string, unknown>[]
): string {
  const name = componentName(widget.title);
  const resolved = resolveTremorBlockData(widget, rows);
  const subtitleJsx = widget.subtitle
    ? `\n      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">${escapeJsx(widget.subtitle)}</p>`
    : '';

  switch (resolved.previewId) {
    case 'kpi_goal_card':
    case 'kpi_delta_bar_card':
    case 'kpi_marker_bar_card':
    case 'billing_usage_meter': {
      const badgeCls = resolved.kpi.isPositiveDelta
        ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400'
        : 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-400';
      return `// Tremor-style KPI Card (Data-Bound) — copy & paste into any React + Tailwind project
export function ${name}() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">${escapeJsx(widget.title)}</p>
        <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${badgeCls}">
          ${escapeJsx(resolved.kpi.deltaText)}
        </span>
      </div>
      <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-slate-50">
        ${escapeJsx(resolved.kpi.formattedValue)}
      </p>
      <div className="mt-4">
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>${escapeJsx(resolved.kpi.targetText)}</span>
          <span className="font-medium tabular-nums">${resolved.kpi.progressPct}%</span>
        </div>
        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400" style={{ width: '${resolved.kpi.progressPct}%' }} />
        </div>
      </div>
    </div>
  );
}`;
    }

    case 'progress_circle_goal': {
      const pct = resolved.progressCircle.pct;
      return `// Tremor-style ProgressCircle Card (Data-Bound)
export function ${name}() {
  const pct = ${pct};
  const r = 34, c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="relative h-20 w-20 shrink-0">
        <svg viewBox="0 0 80 80" className="-rotate-90">
          <circle cx="40" cy="40" r={r} fill="none" stroke="currentColor" strokeWidth="7" className="text-slate-100 dark:text-slate-800" />
          <circle cx="40" cy="40" r={r} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c} className="text-indigo-600 dark:text-indigo-400" />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold tabular-nums">{pct}%</span>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${escapeJsx(widget.title)}</h3>${subtitleJsx}
      </div>
    </div>
  );
}`;
    }

    case 'revenue_area_card':
    case 'spark_chart_grid': {
      const vals = resolved.revenueArea.series;
      return `// Tremor-style Spark Area KPI Card (Data-Bound)
const values = ${JSON.stringify(vals)};

export function ${name}() {
  const min = Math.min(...values, 0);
  const max = Math.max(...values, 1);
  const span = max - min || 1;
  const line = values.map((v, i) => \`\${i === 0 ? 'M' : 'L'}\${((i / Math.max(1, values.length - 1)) * 320).toFixed(1)},\${(68 - ((v - min) / span) * 56).toFixed(1)}\`).join(' ');
  const area = \`\${line} L320,72 L0,72 Z\`;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <p className="text-sm font-medium text-slate-500">${escapeJsx(widget.title)}</p>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-3xl font-semibold tabular-nums tracking-tight text-slate-900 dark:text-slate-50">${escapeJsx(resolved.revenueArea.formattedValue)}</span>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">${escapeJsx(resolved.revenueArea.deltaText)}</span>
      </div>
      <svg viewBox="0 0 320 72" className="mt-4 h-20 w-full" preserveAspectRatio="none">
        <path d={area} className="fill-indigo-500/15" />
        <path d={line} fill="none" stroke="currentColor" strokeWidth="2.2" className="text-indigo-600 dark:text-indigo-400" />
      </svg>
    </div>
  );
}`;
    }

    case 'ranked_bar_list':
      return `// Tremor-style BarList (Data-Bound)
const data = ${JSON.stringify(resolved.barList, null, 2)};

export function ${name}() {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${escapeJsx(widget.title)}</h3>${subtitleJsx}
      <div className="mt-4 space-y-2">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between gap-3">
            <div className="relative flex h-8 flex-1 items-center">
              <div className="absolute inset-y-0 left-0 rounded-md bg-indigo-50 ring-1 ring-inset ring-indigo-500/15 dark:bg-indigo-500/15" style={{ width: \`\${Math.max(4, (item.value / max) * 100)}%\` }} />
              <span className="relative z-10 truncate px-2.5 text-xs font-medium text-slate-900 dark:text-slate-100">{item.name}</span>
            </div>
            <span className="shrink-0 text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">{item.displayValue}</span>
          </div>
        ))}
      </div>
    </div>
  );
}`;

    case 'category_bar':
      return `// Tremor-style CategoryBar (Data-Bound)
const segments = ${JSON.stringify(resolved.categoryBar.segments, null, 2)};
const fills = ['bg-emerald-500', 'bg-indigo-500', 'bg-amber-500', 'bg-sky-500', 'bg-slate-400'];

export function ${name}() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${escapeJsx(widget.title)}</h3>${subtitleJsx}
      <div className="mt-4 flex h-3 w-full gap-0.5 overflow-hidden rounded-full">
        {segments.map((s, i) => (
          <div key={s.label} className={fills[i % fills.length]} style={{ width: \`\${s.value}%\` }} />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-600 dark:text-slate-300">
        {segments.map((s, i) => (
          <span key={s.label} className="inline-flex items-center gap-1.5">
            <span className={\`h-2 w-2 rounded-full \${fills[i % fills.length]}\`} />
            {s.label} <strong className="tabular-nums">{s.value}%</strong>
          </span>
        ))}
      </div>
    </div>
  );
}`;

    case 'donut_chart_legend':
      return `// Tremor-style DonutChart + Legend (Data-Bound)
const items = ${JSON.stringify(resolved.donut.items, null, 2)};
const colors = ['text-indigo-500', 'text-emerald-500', 'text-amber-500', 'text-sky-500', 'text-rose-500', 'text-slate-400'];

export function ${name}() {
  const total = items.reduce((sum, i) => sum + i.value, 0) || 1;
  const r = 34, c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${escapeJsx(widget.title)}</h3>${subtitleJsx}
      <div className="mt-4 flex items-center gap-5">
        <svg viewBox="0 0 84 84" className="h-24 w-24 shrink-0 -rotate-90">
          {items.map((item, i) => {
            const dash = (item.value / total) * c;
            const dashOffset = -offset;
            offset += dash;
            return <circle key={item.label} cx="42" cy="42" r={r} fill="none" stroke="currentColor" strokeWidth="9" strokeDasharray={\`\${dash} \${c - dash}\`} strokeDashoffset={dashOffset} className={colors[i % colors.length]} />;
          })}
        </svg>
        <ul className="flex-1 space-y-1.5 text-xs">
          {items.map((item) => (
            <li key={item.label} className="flex justify-between gap-2">
              <span className="truncate text-slate-600 dark:text-slate-300">{item.label}</span>
              <span className="font-semibold tabular-nums">{item.display}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}`;

    case 'compact_billing_table':
      return `// Tremor-style Table Card (Data-Bound)
const columns = ${JSON.stringify(resolved.table.columns.map((c) => ({ key: c.key, label: c.label })), null, 2)};
const rows = ${JSON.stringify(resolved.table.rows, null, 2)};

export function ${name}() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${escapeJsx(widget.title)}</h3>${subtitleJsx}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            <tr>{columns.map((c) => <th key={c.key} className="px-4 py-2.5 font-semibold">{c.label}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {rows.map((row, idx) => (
              <tr key={idx}>{columns.map((c) => <td key={c.key} className="px-4 py-2.5 tabular-nums text-slate-700 dark:text-slate-200">{String((row as Record<string, unknown>)[c.key] ?? '—')}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}`;

    default: {
      const labels = resolved.seriesChart.labels;
      const firstSeries = resolved.seriesChart.series[0]?.values ?? [];
      return `// Tremor-style Data Chart Card (Data-Bound)
const labels = ${JSON.stringify(labels)};
const values = ${JSON.stringify(firstSeries)};

export function ${name}() {
  const max = Math.max(...values, 1);
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${escapeJsx(widget.title)}</h3>${subtitleJsx}
      <div className="mt-5 flex h-40 items-end gap-2">
        {values.map((v, idx) => (
          <div key={idx} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <span className="text-[10px] font-medium tabular-nums text-slate-500">{v.toLocaleString()}</span>
            <div className="w-full max-w-9 rounded-t-md bg-indigo-600 dark:bg-indigo-400" style={{ height: \`\${Math.max(6, (v / max) * 85)}%\` }} />
            <span className="w-full truncate text-center text-[11px] text-slate-500">{labels[idx] ?? ''}</span>
          </div>
        ))}
      </div>
    </div>
  );
}`;
    }
  }
}

export function generateTremorWidgetJsx(
  widget: WidgetSpec,
  rows: Record<string, unknown>[] = []
): string {
  if (widget.type === 'tremor_block') {
    const hasBoundData =
      rows.length > 0 ||
      Boolean(widget.inlineData?.length) ||
      widget.value !== undefined ||
      widget.delta !== undefined ||
      widget.target !== undefined ||
      Boolean(widget.segments?.length);
    if (hasBoundData) {
      return generateBoundTremorBlockJsx(widget, rows);
    }
    const matched = TREMOR_BLOCKS.find((b) => b.id === widget.blockId);
    if (matched) return matched.code;
  }

  const name = componentName(widget.title);
  const subtitleJsx = widget.subtitle
    ? `\n      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">${widget.subtitle}</p>`
    : '';

  if (widget.type === 'kpi_card') {
    const formatted = formatMetricValue(widget.value, widget.format, widget.unit);
    const deltaText =
      widget.deltaLabel ||
      (widget.delta !== undefined
        ? `${widget.delta > 0 ? '+' : ''}${widget.delta.toFixed(1)}%`
        : '');
    const isGood =
      widget.deltaDirection === widget.goodDirection || widget.status === 'positive';
    const badgeCls =
      widget.deltaDirection === 'neutral'
        ? 'bg-slate-100 text-slate-700 ring-slate-500/20 dark:bg-slate-800 dark:text-slate-300'
        : isGood
          ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400'
          : 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-400';

    const progressPct =
      widget.target && typeof widget.value === 'number' && widget.target > 0
        ? Math.min(100, Math.round((widget.value / widget.target) * 100))
        : null;

    return `// Tremor-style KPI Card — copy & paste into any React + Tailwind project
export function ${name}() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">${widget.title}</p>${
          deltaText
            ? `
        <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${badgeCls}">
          ${deltaText}
        </span>`
            : ''
        }
      </div>
      <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-slate-50">
        ${formatted}
      </p>${
        progressPct !== null
          ? `
      <div className="mt-4">
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Progress</span>
          <span className="tabular-nums font-medium">${progressPct}% of target</span>
        </div>
        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400" style={{ width: '${progressPct}%' }} />
        </div>
      </div>`
          : ''
      }${
        widget.comparisonLabel
          ? `
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">${widget.comparisonLabel}</p>`
          : ''
      }
    </div>
  );
}`;
  }

  if (widget.type === 'horizontal_bar') {
    const items = rows.slice(0, 8).map((r) => ({
      name: String(r[widget.xKey] ?? ''),
      value: Number(r[widget.series[0]?.key || 'value'] ?? 0),
    }));
    return `// Tremor-style BarList — pure React + Tailwind, zero chart deps
const data = ${JSON.stringify(items, null, 2)};

export function ${name}() {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${widget.title}</h3>${subtitleJsx}
      <div className="mt-4 space-y-2">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between gap-3">
            <div className="relative flex h-8 flex-1 items-center">
              <div
                className="absolute inset-y-0 left-0 rounded-md bg-indigo-50 ring-1 ring-inset ring-indigo-500/15 dark:bg-indigo-500/15"
                style={{ width: \`\${Math.max(4, (item.value / max) * 100)}%\` }}
              />
              <span className="relative z-10 truncate px-2.5 text-xs font-medium text-slate-900 dark:text-slate-100">
                {item.name}
              </span>
            </div>
            <span className="shrink-0 text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
              {item.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}`;
  }

  if (widget.type === 'insight_card') {
    const toneCls =
      widget.tone === 'positive'
        ? 'border-l-emerald-500 bg-emerald-50/70 text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-200'
        : widget.tone === 'warning'
          ? 'border-l-amber-500 bg-amber-50/70 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200'
          : widget.tone === 'critical'
            ? 'border-l-rose-500 bg-rose-50/70 text-rose-900 dark:bg-rose-500/10 dark:text-rose-200'
            : 'border-l-indigo-500 bg-indigo-50/70 text-indigo-900 dark:bg-indigo-500/10 dark:text-indigo-200';
    return `// Tremor-style Callout Card — copy & paste React + Tailwind
export function ${name}() {
  const highlights = ${JSON.stringify(widget.highlights, null, 2)};
  const actions = ${JSON.stringify(widget.recommendedActions, null, 2)};
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="rounded-lg border-l-4 p-4 ${toneCls}">
        <h3 className="text-sm font-semibold">${widget.headline}</h3>
        <p className="mt-1 text-xs leading-relaxed opacity-90">${widget.summary}</p>
      </div>
      <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
        {highlights.map((h) => (
          <li key={h}>• {h}</li>
        ))}
      </ul>
      {actions.length > 0 && (
        <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-800">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Recommended Actions</p>
          <div className="mt-1.5 space-y-1">
            {actions.map((a) => (
              <div key={a} className="rounded-md bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                → {a}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}`;
  }

  if (widget.type === 'data_table') {
    const sample = rows.slice(0, 8);
    const cols = widget.columns.map((c) => ({ key: c.key, label: c.label }));
    return `// Tremor-style Table Card — clean tabular-nums layout
const columns = ${JSON.stringify(cols, null, 2)};
const rows = ${JSON.stringify(sample, null, 2)};

export function ${name}() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${widget.title}</h3>${subtitleJsx}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            <tr>
              {columns.map((c) => (
                <th key={c.key} className="px-4 py-2.5 font-semibold">{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-900/60">
                {columns.map((c) => (
                  <td key={c.key} className="px-4 py-2.5 tabular-nums text-slate-700 dark:text-slate-200">
                    {String((row as Record<string, unknown>)[c.key] ?? '—')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}`;
  }

  if (widget.type === 'bar') {
    const key = widget.series[0]?.key || 'value';
    const items = rows.slice(0, 8).map((r) => ({
      label: String(r[widget.xKey] ?? ''),
      value: Number(r[key] ?? 0),
    }));
    return `// Tremor-style BarChart Card — pure React + Tailwind
const data = ${JSON.stringify(items, null, 2)};

export function ${name}() {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${widget.title}</h3>${subtitleJsx}
      <div className="mt-5 flex h-40 items-end gap-2.5">
        {data.map((d) => (
          <div key={d.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <span className="text-[10px] font-medium tabular-nums text-slate-500">{d.value.toLocaleString()}</span>
            <div className="w-full max-w-9 rounded-t-md bg-indigo-600 dark:bg-indigo-400" style={{ height: \`\${Math.max(4, (d.value / max) * 85)}%\` }} />
            <span className="w-full truncate text-center text-[11px] text-slate-500">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}`;
  }

  if (widget.type === 'line' || widget.type === 'area') {
    const key = widget.series[0]?.key || 'value';
    const vals = rows.slice(0, 12).map((r) => Number(r[key] ?? 0));
    const labels = rows.slice(0, 12).map((r) => String(r[widget.xKey] ?? ''));
    return `// Tremor-style ${widget.type === 'area' ? 'AreaChart' : 'LineChart'} Card — zero chart deps
const labels = ${JSON.stringify(labels)};
const values = ${JSON.stringify(vals)};

export function ${name}() {
  const min = Math.min(...values, 0);
  const max = Math.max(...values, 1);
  const span = max - min || 1;
  const pts = values.map((v, i) => ({
    x: values.length > 1 ? (i / (values.length - 1)) * 320 : 160,
    y: 96 - ((v - min) / span) * 80,
  }));
  const line = pts.map((p, i) => \`\${i === 0 ? 'M' : 'L'}\${p.x.toFixed(1)},\${p.y.toFixed(1)}\`).join(' ');
  const area = \`\${line} L320,104 L0,104 Z\`;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${widget.title}</h3>${subtitleJsx}
      <svg viewBox="0 0 320 104" className="mt-4 h-36 w-full" preserveAspectRatio="none">
        ${widget.type === 'area' ? '<path d={area} className="fill-indigo-500/15" />' : ''}
        <path d={line} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-indigo-600 dark:text-indigo-400" />
      </svg>
      <div className="mt-2 flex justify-between text-[11px] text-slate-500">
        <span>{labels[0] ?? ''}</span>
        <span>{labels[labels.length - 1] ?? ''}</span>
      </div>
    </div>
  );
}`;
  }

  if (widget.type === 'donut' || widget.type === 'pie') {
    const items = rows.slice(0, 6).map((r) => ({
      name: String(r[widget.nameKey] ?? ''),
      value: Number(r[widget.valueKey] ?? 0),
    }));
    return `// Tremor-style DonutChart + Legend — pure React + Tailwind
const items = ${JSON.stringify(items, null, 2)};
const colors = ['text-indigo-500', 'text-emerald-500', 'text-amber-500', 'text-sky-500', 'text-rose-500', 'text-slate-400'];

export function ${name}() {
  const total = items.reduce((sum, i) => sum + i.value, 0) || 1;
  const r = 34, c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${widget.title}</h3>${subtitleJsx}
      <div className="mt-4 flex items-center gap-5">
        <svg viewBox="0 0 84 84" className="h-24 w-24 shrink-0 -rotate-90">
          {items.map((item, i) => {
            const dash = (item.value / total) * c;
            const dashOffset = -offset;
            offset += dash;
            return <circle key={item.name} cx="42" cy="42" r={r} fill="none" stroke="currentColor" strokeWidth="9" strokeDasharray={\`\${dash} \${c - dash}\`} strokeDashoffset={dashOffset} className={colors[i % colors.length]} />;
          })}
        </svg>
        <ul className="flex-1 space-y-1.5 text-xs">
          {items.map((item) => (
            <li key={item.name} className="flex justify-between gap-2">
              <span className="truncate text-slate-600 dark:text-slate-300">{item.name}</span>
              <span className="font-semibold tabular-nums">{Math.round((item.value / total) * 100)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}`;
  }

  if (widget.type === 'funnel') {
    const items = rows.slice(0, 6).map((r) => ({
      name: String(r[widget.nameKey] ?? ''),
      value: Number(r[widget.valueKey] ?? 0),
    }));
    return `// Tremor-style Conversion Funnel BarList
const stages = ${JSON.stringify(items, null, 2)};

export function ${name}() {
  const max = Math.max(...stages.map((s) => s.value), 1);
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${widget.title}</h3>${subtitleJsx}
      <div className="mt-4 space-y-2">
        {stages.map((s) => (
          <div key={s.name} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-200">{s.name}</span>
              <span className="tabular-nums text-slate-500">{s.value.toLocaleString()} ({Math.round((s.value / max) * 100)}%)</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400" style={{ width: \`\${Math.max(4, (s.value / max) * 100)}%\` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}`;
  }

  if (widget.type === 'gauge') {
    const pct = Math.max(0, Math.min(100, Math.round(((widget.value - widget.min) / (widget.max - widget.min || 1)) * 100)));
    return `// Tremor-style ProgressCircle Card
export function ${name}() {
  const pct = ${pct};
  const r = 34, c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="relative h-20 w-20 shrink-0">
        <svg viewBox="0 0 80 80" className="-rotate-90">
          <circle cx="40" cy="40" r={r} fill="none" stroke="currentColor" strokeWidth="7" className="text-slate-100 dark:text-slate-800" />
          <circle cx="40" cy="40" r={r} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c} className="text-indigo-600 dark:text-indigo-400" />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold tabular-nums">{pct}%</span>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${widget.title}</h3>${subtitleJsx}
      </div>
    </div>
  );
}`;
  }

  if (widget.type === 'status_matrix') {
    return `// Tremor-style Status Tracker Matrix
const units = ${JSON.stringify(widget.units, null, 2)};

export function ${name}() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${widget.title}</h3>${subtitleJsx}
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-${Math.min(4, widget.columns || 4)}">
        {units.map((u) => (
          <div key={u.id} className="rounded-lg border border-slate-200 p-2.5 text-xs dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold truncate">{u.label}</span>
              <span className={\`h-2 w-2 rounded-full \${u.status === 'online' ? 'bg-emerald-500' : u.status === 'degraded' || u.status === 'offline' ? 'bg-amber-500' : 'bg-slate-400'}\`} />
            </div>
            {u.metric && <p className="mt-1 tabular-nums text-slate-500">{u.metric}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}`;
  }

  if (widget.type === 'allocation_grid') {
    return `// Tremor-style CategoryBar Allocation Mix
const segments = ${JSON.stringify(widget.segments, null, 2)};
const fills = ['bg-emerald-500', 'bg-indigo-500', 'bg-amber-500', 'bg-sky-500', 'bg-slate-400'];

export function ${name}() {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${widget.title}</h3>${subtitleJsx}
      <div className="mt-4 flex h-3 w-full gap-0.5 overflow-hidden rounded-full">
        {segments.map((s, i) => (
          <div key={s.label} className={fills[i % fills.length]} style={{ width: \`\${(s.value / total) * 100}%\` }} />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-600 dark:text-slate-300">
        {segments.map((s, i) => (
          <span key={s.label} className="inline-flex items-center gap-1.5">
            <span className={\`h-2 w-2 rounded-full \${fills[i % fills.length]}\`} />
            {s.label} <strong className="tabular-nums">{s.percent ?? Math.round((s.value / total) * 100)}%</strong>
          </span>
        ))}
      </div>
    </div>
  );
}`;
  }

  if (widget.type === 'timeline_roadmap') {
    return `// Tremor-style Timeline Roadmap Progress Card
const phases = ${JSON.stringify(widget.phases, null, 2)};

export function ${name}() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${widget.title}</h3>${subtitleJsx}
      <div className="mt-4 space-y-3 text-xs">
        {phases.map((p) => (
          <div key={p.id}>
            <div className="flex justify-between mb-1">
              <span className="font-medium">{p.label}</span>
              <span className="tabular-nums text-slate-500">{p.progress}%</span>
            </div>
            <div className="relative h-2.5 rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="absolute inset-y-0 rounded-full bg-indigo-600 dark:bg-indigo-400" style={{ left: \`\${p.startPct}%\`, width: \`\${Math.max(4, p.endPct - p.startPct)}%\` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}`;
  }

  if (widget.type === 'pipeline_flow') {
    return `// Tremor-style Pipeline Flow Card
const stages = ${JSON.stringify(widget.stages, null, 2)};

export function ${name}() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">${widget.title}</h3>${subtitleJsx}
      <div className="mt-4 flex flex-wrap gap-2">
        {stages.map((s) => (
          <div key={s.id} className="min-w-[120px] flex-1 rounded-lg border border-slate-200 p-3 text-xs dark:border-slate-800">
            <p className="font-semibold text-slate-900 dark:text-slate-100">{s.label}</p>
            <p className="mt-1 text-base font-bold tabular-nums text-indigo-600 dark:text-indigo-400">{s.metric}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`;
  }

  // Generic Tremor wrapper snippet for geo maps & specialized graphics with inline JSON config
  const serialized = escapeJsx(JSON.stringify(widget, null, 2));
  return `// Tremor-style Dashboard Card wrapper for "${widget.title}" (${widget.type})
const widgetSpec = ${serialized};

export function ${name}() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-4 border-b border-slate-100 pb-3 dark:border-slate-800">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">{widgetSpec.title}</h3>
        {widgetSpec.subtitle && (
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{widgetSpec.subtitle}</p>
        )}
      </div>
      {/* Render with Tremor, Recharts, ECharts, or Prism WidgetCard */}
      <pre className="max-h-64 overflow-auto rounded-lg bg-slate-50 p-3 text-[11px] text-slate-700 dark:bg-slate-900 dark:text-slate-300">
        {JSON.stringify(widgetSpec, null, 2)}
      </pre>
    </div>
  );
}`;
}

export type TremorBlockCategory =
  | 'KPIs'
  | 'Charts'
  | 'Monitoring'
  | 'Breakdown'
  | 'Narrative'
  | 'Tables'
  | 'Controls'
  | 'Layout';

export interface TremorBlockTemplate {
  id: string;
  name: string;
  category: TremorBlockCategory;
  description: string;
  code: string;
  addableWidget?: {
    w: number;
    h: number;
    widget: import('@shared/index.js').WidgetSpecInput;
  };
}

const CORE_TREMOR_BLOCKS: TremorBlockTemplate[] = [
  {
    id: 'kpi_goal_card',
    name: 'KPI Card with Ring Delta & Goal Bar',
    category: 'KPIs',
    description: 'Signature Tremor KPI card with ring-inset badge, tabular numerals, and target progress strip.',
    addableWidget: {
      w: 4,
      h: 3,
      widget: {
        type: 'kpi_card',
        title: 'Quarterly Revenue Attainment',
        value: 4860000,
        target: 5000000,
        format: 'currency',
        delta: 18.4,
        deltaDirection: 'up',
        goodDirection: 'up',
        comparisonLabel: '$4.86M of $5.0M Q4 plan (97%)',
        sparkline: [3.9, 4.1, 4.3, 4.5, 4.7, 4.86],
        status: 'positive',
      },
    },
    code: `export function KpiGoalCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Quarterly Revenue</p>
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400">
          +18.4%
        </span>
      </div>
      <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-slate-50">$4.86M</p>
      <div className="mt-4">
        <div className="flex justify-between text-xs text-slate-500">
          <span>Target $5.0M</span>
          <span className="font-medium tabular-nums">97%</span>
        </div>
        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div className="h-full w-[97%] rounded-full bg-indigo-600 dark:bg-indigo-400" />
        </div>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'uptime_tracker',
    name: 'Service Uptime Tracker',
    category: 'Monitoring',
    description: 'Iconic Tremor vertical bar status strip for rolling SLA monitoring across 30–45 days.',
    addableWidget: {
      w: 8,
      h: 4,
      widget: {
        type: 'status_matrix',
        title: 'API Service Uptime & Pool Status',
        subtitle: '99.96% rolling 30-day availability',
        groupLabel: 'Production Endpoints',
        columns: 4,
        units: [
          { id: 'u1', label: 'edge-gateway', subLabel: 'us-east', metric: '99.99%', status: 'online' },
          { id: 'u2', label: 'auth-token-svc', subLabel: 'global', metric: '99.98%', status: 'online' },
          { id: 'u3', label: 'webhook-worker', subLabel: 'queue', metric: 'Lag 194ms', status: 'degraded' },
          { id: 'u4', label: 'pg-primary', subLabel: 'rds', metric: '99.97%', status: 'online' },
        ],
      },
    },
    code: `const uptime = Array.from({ length: 30 }, (_, i) => ({
  day: \`Dec \${i + 1}\`,
  status: i === 18 ? 'degraded' : 'operational',
}));

export function UptimeTrackerCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">API Availability</h3>
          <p className="text-xs text-slate-500">Rolling 30-day SLA monitor</p>
        </div>
        <span className="text-sm font-semibold tabular-nums text-emerald-600">99.96%</span>
      </div>
      <div className="mt-4 flex h-8 gap-0.5">
        {uptime.map((d) => (
          <div
            key={d.day}
            title={\`\${d.day}: \${d.status}\`}
            className={\`flex-1 rounded-[2px] \${d.status === 'degraded' ? 'bg-amber-500' : 'bg-emerald-500'}\`}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-slate-500">
        <span>30 days ago</span>
        <span>Today</span>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'category_bar',
    name: 'Segmented CategoryBar with Marker',
    category: 'Breakdown',
    description: 'Compact Tremor distribution strip with a target threshold marker needle.',
    addableWidget: {
      w: 6,
      h: 4,
      widget: {
        type: 'allocation_grid',
        title: 'Cloud Infrastructure Budget Split',
        subtitle: 'Each cell = 1% of $124K monthly commitment',
        headline: 'Compute accounts for 52% — Savings Plan renewal locks 18% discount.',
        format: 'currency',
        segments: [
          { label: 'Compute (EC2/GKE)', value: 64480, percent: 52 },
          { label: 'Managed DB (RDS)', value: 31000, percent: 25 },
          { label: 'Object Storage', value: 16120, percent: 13 },
          { label: 'Networking & CDN', value: 12400, percent: 10 },
        ],
      },
    },
    code: `const segments = [
  { label: 'Compute', pct: 52, cls: 'bg-emerald-500' },
  { label: 'Database', pct: 25, cls: 'bg-indigo-500' },
  { label: 'Storage', pct: 13, cls: 'bg-amber-500' },
  { label: 'Network', pct: 10, cls: 'bg-slate-400' },
];

export function CategoryBarCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-baseline justify-between">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Monthly Spend Mix</h3>
        <span className="text-xs font-medium tabular-nums text-slate-500">Target marker: 75%</span>
      </div>
      <div className="relative mt-4 flex h-3 w-full gap-0.5">
        {segments.map((s) => (
          <div key={s.label} className={\`\${s.cls} h-full first:rounded-l-full last:rounded-r-full\`} style={{ width: \`\${s.pct}%\` }} />
        ))}
        <div className="absolute -top-1 bottom-0 left-[75%] h-5 w-1 -translate-x-1/2 rounded-full bg-slate-900 ring-2 ring-white dark:bg-white dark:ring-slate-950" />
      </div>
    </div>
  );
}`,
  },
  {
    id: 'ranked_bar_list',
    name: 'Top Channels BarList',
    category: 'Breakdown',
    description: 'Tremor embedded-bar ranked breakdown keeping labels inside soft tinted bars.',
    addableWidget: {
      w: 5,
      h: 5,
      widget: {
        type: 'horizontal_bar',
        title: 'Acquisition Channels by Revenue',
        subtitle: 'Past 30 days attributed conversions',
        format: 'currency',
        xKey: 'channel',
        series: [{ key: 'rev', label: 'Revenue' }],
        showLegend: false,
        inlineData: [
          { channel: 'Organic Search', rev: 184000 },
          { channel: 'Direct / Brand', rev: 142000 },
          { channel: 'Partner Referrals', rev: 96000 },
          { channel: 'LinkedIn Ads', rev: 68000 },
          { channel: 'Email Lifecycle', rev: 54000 },
        ],
      },
    },
    code: `const channels = [
  { name: 'Organic Search', value: 184000 },
  { name: 'Direct / Brand', value: 142000 },
  { name: 'Partner Referrals', value: 96000 },
  { name: 'LinkedIn Ads', value: 68000 },
  { name: 'Email Lifecycle', value: 54000 },
];

export function BarListCard() {
  const max = Math.max(...channels.map((c) => c.value));
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-3 flex justify-between text-xs font-medium text-slate-500">
        <span>Channel</span>
        <span>Revenue</span>
      </div>
      <div className="space-y-1.5">
        {channels.map((c) => (
          <div key={c.name} className="flex items-center justify-between gap-3">
            <div className="relative flex h-8 flex-1 items-center">
              <div className="absolute inset-y-0 left-0 rounded-md bg-indigo-50 dark:bg-indigo-500/15" style={{ width: \`\${(c.value / max) * 100}%\` }} />
              <span className="relative z-10 px-2.5 text-xs font-medium text-slate-900 dark:text-slate-100">{c.name}</span>
            </div>
            <span className="text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-200">\${(c.value / 1000).toFixed(0)}K</span>
          </div>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    id: 'progress_circle_goal',
    name: 'Goal Progress Circle',
    category: 'KPIs',
    description: 'Compact Tremor radial completion ring paired with concise target copy.',
    addableWidget: {
      w: 4,
      h: 4,
      widget: {
        type: 'gauge',
        title: 'Annual Quota Attainment',
        subtitle: '$4.2M closed of $5.0M target',
        value: 84,
        min: 0,
        max: 100,
        target: 85,
        label: 'Attained',
      },
    },
    code: `export function ProgressCircleCard({ value = 84 }: { value?: number }) {
  const r = 34, c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="relative h-20 w-20 shrink-0">
        <svg viewBox="0 0 80 80" className="-rotate-90">
          <circle cx="40" cy="40" r={r} fill="none" stroke="currentColor" strokeWidth="7" className="text-slate-100 dark:text-slate-800" />
          <circle cx="40" cy="40" r={r} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (value / 100) * c} className="text-indigo-600 dark:text-indigo-400" />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold tabular-nums">{value}%</span>
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">Annual Quota</p>
        <p className="mt-0.5 text-xs text-slate-500">$4.2M closed of $5.0M target</p>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'callout_banner',
    name: 'Operational Callout Banner',
    category: 'Narrative',
    description: 'Left-accented Tremor status callout ideal for anomalies and next actions.',
    addableWidget: {
      w: 6,
      h: 4,
      widget: {
        type: 'insight_card',
        title: 'SLA Threshold Callout',
        tone: 'warning',
        headline: 'Queue latency crossed 180ms warning band in eu-central-1',
        summary: 'Autoscaling triggered two additional worker replicas; monitor recovery over the next 15 minutes.',
        highlights: ['Webhook retry rate stabilized under 0.4%.', 'Customer checkout latency remained unaffected.'],
        recommendedActions: ['Raise minReplicas from 6 to 10 ahead of EU afternoon traffic.'],
      },
    },
    code: `export function CalloutBanner() {
  return (
    <div className="rounded-lg border-l-4 border-amber-500 bg-amber-50/80 p-4 dark:bg-amber-500/10">
      <h4 className="text-sm font-semibold text-amber-900 dark:text-amber-300">
        Queue latency crossed 180ms in eu-central-1
      </h4>
      <p className="mt-1 text-xs leading-relaxed text-amber-800/90 dark:text-amber-200/80">
        Autoscaling added 2 worker replicas. Raise minReplicas to 10 ahead of peak traffic.
      </p>
    </div>
  );
}`,
  },
  {
    id: 'revenue_area_card',
    name: 'Revenue Trend Area Card',
    category: 'KPIs',
    description: 'Clean Tremor headline card combining metric value, delta ring, and area spark curve.',
    addableWidget: {
      w: 6,
      h: 5,
      widget: {
        type: 'area',
        title: 'Monthly Recurring Revenue Trend',
        subtitle: 'New logo vs expansion revenue',
        format: 'currency',
        xKey: 'month',
        series: [
          { key: 'newArr', label: 'New Logo' },
          { key: 'expansion', label: 'Expansion' },
        ],
        smooth: true,
        showLegend: true,
        inlineData: [
          { month: 'Jul', newArr: 142000, expansion: 94000 },
          { month: 'Aug', newArr: 158000, expansion: 108000 },
          { month: 'Sep', newArr: 176000, expansion: 121000 },
          { month: 'Oct', newArr: 194000, expansion: 138000 },
          { month: 'Nov', newArr: 212000, expansion: 152000 },
          { month: 'Dec', newArr: 228000, expansion: 169000 },
        ],
      },
    },
    code: `export function RevenueAreaCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <p className="text-sm font-medium text-slate-500">Monthly Recurring Revenue</p>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-3xl font-semibold tabular-nums tracking-tight text-slate-900 dark:text-slate-50">$397K</span>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">+14.2%</span>
      </div>
      <svg viewBox="0 0 320 72" className="mt-4 h-20 w-full" preserveAspectRatio="none">
        <path d="M0,62 L64,50 L128,42 L192,30 L256,18 L320,8 L320,72 L0,72 Z" className="fill-indigo-500/15" />
        <path d="M0,62 L64,50 L128,42 L192,30 L256,18 L320,8" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-indigo-600 dark:text-indigo-400" />
      </svg>
    </div>
  );
}`,
  },
  {
    id: 'compact_billing_table',
    name: 'Compact Usage & Billing Table',
    category: 'Tables',
    description: 'Tremor crisp tabular-nums ledger with subtle row dividers and status ring pills.',
    addableWidget: {
      w: 12,
      h: 5,
      widget: {
        type: 'data_table',
        title: 'Usage & Billing Ledger',
        subtitle: 'Latest enterprise workspace invoices',
        columns: [
          { key: 'workspace', label: 'Workspace', sortable: true },
          { key: 'plan', label: 'Plan', sortable: true },
          { key: 'amount', label: 'Amount', format: 'currency', align: 'right', sortable: true },
          { key: 'status', label: 'Status', badge: true, sortable: true },
        ],
        pageSize: 6,
        searchable: true,
        defaultSortKey: 'amount',
        defaultSortDir: 'desc',
        inlineData: [
          { workspace: 'Northstar Logistics', plan: 'Enterprise', amount: 18500, status: 'Paid' },
          { workspace: 'Helios Cloud', plan: 'Enterprise', amount: 14200, status: 'Paid' },
          { workspace: 'Kestrel Robotics', plan: 'Growth', amount: 6400, status: 'Pending' },
          { workspace: 'Meridian BioLabs', plan: 'Enterprise', amount: 11800, status: 'Paid' },
        ],
      },
    },
    code: `const rows = [
  { workspace: 'Northstar Logistics', plan: 'Enterprise', amount: '$18,500', status: 'Paid' },
  { workspace: 'Helios Cloud', plan: 'Enterprise', amount: '$14,200', status: 'Paid' },
  { workspace: 'Kestrel Robotics', plan: 'Growth', amount: '$6,400', status: 'Pending' },
];

export function BillingTableCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Usage & Billing</h3>
      </div>
      <table className="w-full text-left text-xs">
        <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 dark:bg-slate-900">
          <tr>
            <th className="px-5 py-2.5">Workspace</th>
            <th className="px-5 py-2.5">Plan</th>
            <th className="px-5 py-2.5 text-right">Amount</th>
            <th className="px-5 py-2.5">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
          {rows.map((r) => (
            <tr key={r.workspace} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
              <td className="px-5 py-3 font-medium text-slate-900 dark:text-slate-100">{r.workspace}</td>
              <td className="px-5 py-3 text-slate-500">{r.plan}</td>
              <td className="px-5 py-3 text-right tabular-nums font-medium">{r.amount}</td>
              <td className="px-5 py-3">
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">{r.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`,
  },
];

import { EXTRA_TREMOR_BLOCKS } from './tremorBlocksExtra.js';

export const TREMOR_BLOCKS: TremorBlockTemplate[] = [
  ...CORE_TREMOR_BLOCKS,
  ...EXTRA_TREMOR_BLOCKS,
];

/**
 * Returns faithful default 12-column grid dimensions matching each Tremor block's
 * original visual proportions so added blocks render cleanly without distortion.
 */
export function getTremorBlockGridSize(block: TremorBlockTemplate): { w: number; h: number } {
  if (block.addableWidget) {
    return { w: block.addableWidget.w, h: block.addableWidget.h };
  }
  switch (block.id) {
    case 'page_shell_header':
    case 'filterbar_control':
    case 'table_actions_pagination':
    case 'announcement_banner':
      return { w: 12, h: 3 };
    case 'pricing_tiers_card':
    case 'grid_list_workspaces':
      return { w: 8, h: 4 };
    case 'chart_tooltip_showcase':
    case 'badges_showcase':
    case 'dialog_confirm_card':
      return { w: 4, h: 4 };
    case 'file_upload_dropzone':
    case 'empty_state_card':
    case 'account_access_card':
      return { w: 6, h: 4 };
    default:
      return { w: 6, h: 4 };
  }
}
