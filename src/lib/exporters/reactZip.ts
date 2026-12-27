import JSZip from 'jszip';
import {
  getOfficialTremorBlock,
  resolvePreviewBlockId,
  THEMES,
  type DashboardSpec,
} from '@shared/index.js';

export async function buildReactExportZip(spec: DashboardSpec): Promise<JSZip> {
  const zip = new JSZip();
  const slug =
    spec.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'prism-dashboard';
  const theme = THEMES[spec.themeId];
  const usesGeo = spec.tabs.some((t) => t.widgets.some((w) => w.type === 'geo_map'));
  const tremorPreviewMap: Record<string, string> = {};
  const tremorCategoryMap: Record<string, string> = {};
  for (const tab of spec.tabs) {
    for (const w of tab.widgets) {
      if (w.type === 'tremor_block') {
        tremorPreviewMap[w.blockId] = resolvePreviewBlockId(w.blockId);
        const official = getOfficialTremorBlock(w.blockId);
        if (official) {
          tremorCategoryMap[w.blockId] = official.categoryId;
        }
      }
    }
  }

  const pkg = {
    name: slug,
    private: true,
    version: '1.0.0',
    type: 'module',
    scripts: {
      dev: 'vite',
      build: 'vite build',
      preview: 'vite preview',
    },
    dependencies: {
      echarts: '^5.6.0',
      'lucide-react': '^0.475.0',
      react: '^19.0.0',
      'react-dom': '^19.0.0',
      ...(usesGeo
        ? {
            'topojson-client': '^3.1.0',
            'us-atlas': '^3.0.1',
            'world-atlas': '^2.0.2',
          }
        : {}),
    },
    devDependencies: {
      '@tailwindcss/vite': '^4.0.9',
      '@types/react': '^19.0.10',
      '@types/react-dom': '^19.0.4',
      '@vitejs/plugin-react': '^4.3.4',
      tailwindcss: '^4.0.9',
      typescript: '^5.7.3',
      vite: '^6.2.0',
    },
  };

  zip.file('package.json', JSON.stringify(pkg, null, 2));
  zip.file(
    'vercel.json',
    JSON.stringify(
      {
        $schema: 'https://openapi.vercel.sh/vercel.json',
        framework: 'vite',
        buildCommand: 'npm run build',
        outputDirectory: 'dist',
        rewrites: [{ source: '/(.*)', destination: '/index.html' }],
      },
      null,
      2
    )
  );
  zip.file(
    '.gitignore',
    `node_modules\ndist\n.vercel\n.env*\n*.local\n`
  );
  zip.file(
    'vite.config.ts',
    `import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\nimport tailwindcss from '@tailwindcss/vite';\n\nexport default defineConfig({\n  plugins: [react(), tailwindcss()],\n});\n`
  );
  zip.file(
    'tsconfig.json',
    JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          lib: ['ES2022', 'DOM', 'DOM.Iterable'],
          module: 'ESNext',
          moduleResolution: 'bundler',
          jsx: 'react-jsx',
          strict: true,
          skipLibCheck: true,
          noEmit: true,
          resolveJsonModule: true,
        },
        include: ['src'],
      },
      null,
      2
    )
  );
  zip.file(
    'index.html',
    `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>${spec.title}</title>\n  </head>\n  <body>\n    <div id="root"></div>\n    <script type="module" src="/src/main.tsx"></script>\n  </body>\n</html>\n`
  );

  zip.file(
    'README.md',
    `# ${spec.title}

${spec.subtitle}

Exported from **Prism Dashboard Studio** — compatible with **React 19**, **Tailwind CSS v4**, and **Vercel** (standalone Vite app or Next.js App Router drop-in).

## Option 1: Deploy Immediately to Vercel

\`\`\`bash
npm install
npx vercel --prod
\`\`\`

\`vercel.json\` is pre-configured for zero-setup deployment.

## Option 2: Run Locally

\`\`\`bash
npm install
npm run dev
\`\`\`

## Option 3: Integrate into an Existing Next.js / Vercel App

1. Install peer runtime libraries in your Vercel app:
   \`\`\`bash
   npm install echarts lucide-react
   \`\`\`
2. Copy \`src/components/Dashboard.tsx\`, \`src/components/widgets/*\`, and \`src/data.ts\` into your app (for example, \`components/dashboard/\`).
3. All components already include the \`'use client';\` directive for Next.js App Router compatibility:
   \`\`\`tsx
   import { Dashboard } from '@/components/dashboard/Dashboard';

   export default function Page() {
     return <Dashboard />;
   }
   \`\`\`
`
  );

  zip.file(
    'src/theme.css',
    `@import "tailwindcss";\n\n:root {\n  --canvas: ${theme.colors.canvas};\n  --surface: ${theme.colors.surface};\n  --border: ${theme.colors.border};\n  --text: ${theme.colors.text};\n  --text-muted: ${theme.colors.textMuted};\n  --primary: ${theme.colors.primary};\n  --sidebar: ${theme.colors.sidebar};\n  --sidebar-text: ${theme.colors.sidebarText};\n}\n\nbody {\n  margin: 0;\n  background: var(--canvas);\n  color: var(--text);\n  font-family: Inter, system-ui, sans-serif;\n}\n`
  );

  zip.file(
    'src/data.ts',
    `export const DASHBOARD_SPEC = ${JSON.stringify(spec, null, 2)} as const;\nexport const THEME = ${JSON.stringify(theme, null, 2)} as const;\nexport const TREMOR_PREVIEW_MAP: Record<string, string> = ${JSON.stringify(tremorPreviewMap, null, 2)};\nexport const TREMOR_CATEGORY_MAP: Record<string, string> = ${JSON.stringify(tremorCategoryMap, null, 2)};\n`
  );

  zip.file(
    'src/main.tsx',
    `import React from 'react';\nimport { createRoot } from 'react-dom/client';\nimport './theme.css';\nimport { Dashboard } from './components/Dashboard';\n\ncreateRoot(document.getElementById('root')!).render(\n  <React.StrictMode>\n    <Dashboard />\n  </React.StrictMode>\n);\n`
  );

  zip.file(
    'src/components/widgets/TremorBlockCard.tsx',
    `'use client';

import React from 'react';
import { THEME, TREMOR_CATEGORY_MAP, TREMOR_PREVIEW_MAP } from '../../data';
import { ChartCard } from './ChartCard';

function numVal(v: unknown): number | null {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v !== 'string') return null;
  const c = v.trim().replace(/^[+$€£¥]\\s*/, '').replace(/%$/, '').replace(/,/g, '');
  if (!/^[+-]?\\d+(?:\\.\\d+)?$/.test(c)) return null;
  const n = Number(c);
  return Number.isFinite(n) ? n : null;
}

function fmt(v: unknown, format?: string): string {
  if (v === null || v === undefined) return '—';
  const n = numVal(v);
  if (n === null) return String(v);
  if (format === 'currency') return n >= 1e6 ? \`$\${(n / 1e6).toFixed(2)}M\` : n >= 1e3 ? \`$\${(n / 1e3).toFixed(1)}K\` : \`$\${n.toFixed(0)}\`;
  if (format === 'percent') return \`\${n.toFixed(1)}%\`;
  if (format === 'duration') return \`\${n.toFixed(1)}\`;
  if (format === 'integer') return Math.round(n).toLocaleString();
  if (format === 'compact') return n >= 1e6 ? \`\${(n / 1e6).toFixed(2)}M\` : n >= 1e3 ? \`\${(n / 1e3).toFixed(1)}K\` : n.toFixed(1);
  return n.toLocaleString();
}

export const TremorBlockCard: React.FC<{ widget: any; rows: any[] }> = ({ widget, rows }) => {
  const pid = TREMOR_PREVIEW_MAP[widget.blockId] || widget.blockId;
  const officialCat = TREMOR_CATEGORY_MAP[widget.blockId] || '';
  const keys = rows.length ? Object.keys(rows[0]) : [];
  const numKeys = keys.filter((k) => rows.slice(0, 10).filter((r) => numVal(r[k]) !== null).length >= Math.max(1, Math.ceil(Math.min(rows.length, 10) * 0.6)));
  const strKeys = keys.filter((k) => !numKeys.includes(k));
  const xKey = (widget.xKey && keys.includes(widget.xKey)) ? widget.xKey : (widget.nameKey && keys.includes(widget.nameKey)) ? widget.nameKey : (strKeys[0] || keys[0] || 'label');
  const valKey = (widget.series?.[0] && keys.includes(widget.series[0].key)) ? widget.series[0].key : (widget.valueKey && keys.includes(widget.valueKey)) ? widget.valueKey : (numKeys[0] || 'value');
  const nums = rows.map((r) => numVal(r[valKey])).filter((n): n is number => n !== null);
  const isRate = widget.format === 'percent' || /rate|pct|percent|margin|avg|score|nps|uptime/i.test(valKey);
  const rawVal = widget.value !== undefined ? widget.value : (nums.length ? (isRate ? nums.reduce((a, b) => a + b, 0) / nums.length : nums.reduce((a, b) => a + b, 0)) : '$4.86M');
  const delta = widget.delta !== undefined ? widget.delta : (nums.length >= 2 && nums[0] !== 0 ? ((nums[nums.length - 1] - nums[0]) / Math.abs(nums[0])) * 100 : (rows.length ? 0 : 18.4));
  const deltaText = widget.deltaLabel || \`\${delta > 0 ? '+' : ''}\${delta.toFixed(1)}%\`;
  const numV = typeof rawVal === 'number' ? rawVal : numVal(rawVal);
  const pct = widget.target && numV ? Math.min(100, Math.max(0, Math.round((numV / widget.target) * 100))) : (widget.format === 'percent' && numV !== null ? Math.min(100, Math.max(0, Math.round(numV))) : 84);

  if (
    ['combo_bar_line_card', 'stacked_area_card', 'grouped_bar_chart', 'multi_line_chart', 'donut_chart_legend'].includes(pid) ||
    ['area-charts', 'bar-charts', 'line-charts', 'chart-compositions', 'donut-charts'].includes(officialCat)
  ) {
    const chartType =
      pid === 'donut_chart_legend' || officialCat === 'donut-charts'
        ? 'donut'
        : pid === 'grouped_bar_chart' || officialCat === 'bar-charts'
          ? 'bar'
          : pid === 'stacked_area_card' || officialCat === 'area-charts'
            ? 'area'
            : 'line';
    const synthetic = chartType === 'donut'
      ? { ...widget, type: 'donut', nameKey: xKey, valueKey: valKey }
      : { ...widget, type: chartType, xKey, series: (widget.series?.length ? widget.series : numKeys.slice(0, 3).map((k) => ({ key: k, label: k }))) };
    return <ChartCard widget={synthetic} rows={rows} palette={THEME.chartPalette} />;
  }

  if (pid === 'ranked_bar_list' || officialCat === 'bar-lists') {
    const agg = new Map<string, number>();
    rows.forEach((r) => { const k = String(r[xKey] ?? 'Item'); agg.set(k, (agg.get(k) ?? 0) + (numVal(r[valKey]) ?? 1)); });
    const items = Array.from(agg.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const max = Math.max(...items.map((x) => x[1]), 1);
    return (
      <div className="space-y-2 mt-2">
        {(items.length ? items : [['Organic Search', 184000], ['Direct / Brand', 142000]] as Array<[string, number]>).map(([name, val]) => (
          <div key={name} className="flex items-center justify-between gap-3">
            <div className="relative flex h-8 flex-1 items-center">
              <div className="absolute inset-y-0 left-0 rounded-md" style={{ width: \`\${Math.max(4, (val / max) * 100)}%\`, background: THEME.colors.primarySoft }} />
              <span className="relative z-10 px-2.5 text-xs font-medium truncate">{name}</span>
            </div>
            <span className="text-xs font-semibold tabular-nums">{fmt(val, widget.format)}</span>
          </div>
        ))}
      </div>
    );
  }

  if (pid === 'compact_billing_table' || ['tables', 'table-actions', 'table-pagination'].includes(officialCat)) {
    const cols = widget.columns?.length ? widget.columns : keys.slice(0, 5).map((k) => ({ key: k, label: k }));
    return (
      <div className="mt-2 space-y-2">
        <div className="overflow-auto max-h-72 rounded-lg border" style={{ borderColor: THEME.colors.border }}>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr style={{ background: THEME.colors.surfaceMuted }}>
                {cols.map((c: any) => <th key={c.key} className="text-left p-2 border-b font-semibold" style={{ borderColor: THEME.colors.border }}>{c.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 8).map((r: any, i: number) => (
                <tr key={i} className="border-b last:border-b-0" style={{ borderColor: THEME.colors.border }}>
                  {cols.map((c: any) => (
                    <td key={c.key} className="p-2 tabular-nums">
                      {c.badge ? (
                        <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: THEME.colors.positiveSoft, color: THEME.colors.positive }}>
                          {String(r[c.key] ?? 'Healthy')}
                        </span>
                      ) : c.format ? fmt(r[c.key], c.format) : String(r[c.key] ?? '—')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {officialCat === 'table-pagination' && (
          <div className="flex items-center justify-between text-[11px]" style={{ color: THEME.colors.textMuted }}>
            <span>Showing 1–{Math.min(8, rows.length)} of {rows.length}</span>
            <span>Page 1 of {Math.max(1, Math.ceil(rows.length / 8))}</span>
          </div>
        )}
      </div>
    );
  }

  if (officialCat === 'status-monitoring' || widget.blockId.startsWith('tracker-')) {
    const slaVal = nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2) : '99.95';
    return (
      <div className="mt-3 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium">All checks operational</span>
          <span className="rounded-full px-2 py-0.5 font-semibold tabular-nums" style={{ background: THEME.colors.positiveSoft, color: THEME.colors.positive }}>
            {slaVal}% SLA
          </span>
        </div>
        <div className="flex h-7 gap-1 rounded-lg border p-1" style={{ borderColor: THEME.colors.border }}>
          {Array.from({ length: 24 }, (_, idx) => (
            <div key={idx} className="flex-1 rounded-sm" style={{ background: idx === 17 ? THEME.colors.warning : THEME.colors.positive }} />
          ))}
        </div>
      </div>
    );
  }

  if (officialCat === 'onboarding-feed' || widget.blockId.startsWith('onboarding-feed-')) {
    const steps = rows.slice(0, 4);
    return (
      <ol className="mt-3 divide-y rounded-lg border text-xs" style={{ borderColor: THEME.colors.border }}>
        {(steps.length ? steps : [{ entity: 'Primary checklist step', secondaryMetric: 100 }]).map((s: any, idx: number) => (
          <li key={idx} className="flex items-center justify-between px-3 py-2" style={{ borderColor: THEME.colors.border }}>
            <span className="font-medium truncate">{String(s[xKey] ?? \`Step \${idx + 1}\`)}</span>
            <span className="font-semibold tabular-nums" style={{ color: THEME.colors.positive }}>{fmt(s[valKey], widget.format)}</span>
          </li>
        ))}
      </ol>
    );
  }

  if (officialCat === 'filterbar' || widget.blockId.startsWith('filterbar-')) {
    return (
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        {rows.slice(0, 4).map((r: any, idx: number) => (
          <span
            key={idx}
            className="rounded-lg border px-2.5 py-1 font-medium"
            style={{
              borderColor: idx === 0 ? THEME.colors.primary : THEME.colors.border,
              background: idx === 0 ? THEME.colors.primarySoft : THEME.colors.canvas,
              color: idx === 0 ? THEME.colors.primary : THEME.colors.text,
            }}
          >
            {String(r[xKey] ?? \`Filter \${idx + 1}\`)}
          </span>
        ))}
      </div>
    );
  }

  if (pid === 'progress_circle_goal') {
    const r = 34, c = 2 * Math.PI * r;
    return (
      <div className="flex items-center gap-4 mt-2">
        <svg width={80} height={80} className="-rotate-90">
          <circle cx={40} cy={40} r={r} fill="none" stroke={THEME.colors.surfaceMuted} strokeWidth={7} />
          <circle cx={40} cy={40} r={r} fill="none" stroke={THEME.colors.primary} strokeWidth={7} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c} />
        </svg>
        <div>
          <div className="text-xl font-bold tabular-nums">{pct}%</div>
          <div className="text-xs" style={{ color: THEME.colors.textMuted }}>{widget.comparisonLabel || widget.subtitle}</div>
        </div>
      </div>
    );
  }

  if (pid === 'category_bar') {
    const segs = widget.segments?.length ? widget.segments : rows.slice(0, 5).map((r) => ({ label: String(r[xKey] ?? 'Seg'), value: Math.max(1, numVal(r[valKey]) ?? 1) }));
    const tot = segs.reduce((a: number, s: any) => a + Math.max(0, s.value), 0) || 1;
    return (
      <div className="mt-3 space-y-2.5">
        <div className="flex h-3 w-full gap-0.5 overflow-hidden rounded-full">
          {segs.map((s: any, i: number) => <div key={s.label} style={{ width: \`\${(s.value / tot) * 100}%\`, background: THEME.chartPalette[i % THEME.chartPalette.length] }} />)}
        </div>
        <div className="flex flex-wrap gap-3 text-xs">
          {segs.map((s: any, i: number) => (
            <span key={s.label} className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: THEME.chartPalette[i % THEME.chartPalette.length] }} />
              {s.label} <strong>{Math.round((s.value / tot) * 100)}%</strong>
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-2 space-y-2.5">
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold tabular-nums">{typeof rawVal === 'number' ? fmt(rawVal, widget.format) : String(rawVal)}</span>
        <span className="rounded-full px-2 py-0.5 text-xs font-semibold" style={{ background: delta >= 0 ? THEME.colors.positiveSoft : THEME.colors.negativeSoft, color: delta >= 0 ? THEME.colors.positive : THEME.colors.negative }}>{deltaText}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: THEME.colors.surfaceMuted }}>
        <div className="h-full rounded-full" style={{ width: \`\${pct}%\`, background: THEME.colors.primary }} />
      </div>
      {(widget.comparisonLabel || rows.length > 0) && (
        <div className="text-xs" style={{ color: THEME.colors.textMuted }}>{widget.comparisonLabel || \`\${rows.length} records\`}</div>
      )}
    </div>
  );
};
`
  );

  zip.file(
    'src/components/widgets/ChartCard.tsx',
    `'use client';

import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
${
  usesGeo
    ? `import { feature } from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';
import usAtlas from 'us-atlas/states-10m.json';

const registered = new Set<string>();
function ensureMap(scope: 'world' | 'us') {
  const name = scope === 'us' ? 'prism_us' : 'prism_world';
  if (registered.has(name)) return name;
  if (scope === 'us') {
    const fc = feature(usAtlas as any, (usAtlas as any).objects.states);
    echarts.registerMap(name, fc as any, { Alaska: { left: -131, top: 25, width: 15 }, Hawaii: { left: -110, top: 28, width: 5 } });
  } else {
    const fc = feature(worldAtlas as any, (worldAtlas as any).objects.countries);
    echarts.registerMap(name, fc as any);
  }
  registered.add(name);
  return name;
}`
    : ''
}

export const ChartCard: React.FC<{ widget: any; rows: any[]; palette: readonly string[] }> = ({ widget, rows, palette }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const chart = echarts.init(ref.current);
    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(ref.current);

    let option: echarts.EChartsOption = { color: [...palette], tooltip: { trigger: 'item' } };
    if (['line', 'area', 'bar'].includes(widget.type)) {
      option = {
        color: [...palette],
        tooltip: { trigger: 'axis' },
        legend: { bottom: 0 },
        xAxis: { type: 'category', data: rows.map((r) => r[widget.xKey]) },
        yAxis: { type: 'value' },
        series: widget.series.map((s: any) => ({
          name: s.label,
          type: s.type === 'bar' || widget.type === 'bar' ? 'bar' : 'line',
          smooth: true,
          areaStyle: widget.type === 'area' ? { opacity: 0.22 } : undefined,
          data: rows.map((r) => Number(r[s.key] ?? 0)),
        })),
      };
    } else if (widget.type === 'horizontal_bar') {
      const rev = [...rows].reverse();
      option = {
        color: [...palette],
        tooltip: { trigger: 'axis' },
        grid: { containLabel: true, left: 10, right: 24, top: 10, bottom: 10 },
        xAxis: { type: 'value' },
        yAxis: { type: 'category', data: rev.map((r) => r[widget.xKey]) },
        series: [{ type: 'bar', data: rev.map((r) => Number(r[widget.series[0].key] ?? 0)) }],
      };
    } else if (widget.type === 'donut' || widget.type === 'pie') {
      option = {
        color: [...palette],
        tooltip: { trigger: 'item' },
        legend: { bottom: 0 },
        series: [{ type: 'pie', radius: widget.type === 'donut' ? ['52%', '76%'] : '72%', label: { show: false }, data: rows.map((r) => ({ name: r[widget.nameKey], value: Number(r[widget.valueKey] ?? 0) })) }],
      };
    } else if (widget.type === 'funnel') {
      option = { color: [...palette], tooltip: { trigger: 'item' }, series: [{ type: 'funnel', sort: 'descending', data: rows.map((r) => ({ name: r[widget.nameKey], value: Number(r[widget.valueKey] ?? 0) })) }] };
    } else if (widget.type === 'scatter') {
      option = { color: [...palette], tooltip: { trigger: 'item' }, xAxis: { type: 'value' }, yAxis: { type: 'value' }, series: [{ type: 'scatter', symbolSize: 16, data: rows.map((r) => [Number(r[widget.xKey] ?? 0), Number(r[widget.yKey] ?? 0)]) }] };
    } else if (widget.type === 'heatmap') {
      option = { tooltip: { position: 'top' }, xAxis: { type: 'category', data: widget.xLabels }, yAxis: { type: 'category', data: widget.yLabels }, visualMap: { min: widget.min ?? 0, max: widget.max ?? 100, orient: 'horizontal', left: 'center', bottom: 0 }, series: [{ type: 'heatmap', data: widget.matrix }] };
    } else if (widget.type === 'radar') {
      option = { color: [...palette], legend: { bottom: 0 }, radar: { indicator: widget.indicators }, series: [{ type: 'radar', data: widget.series.map((s: any) => ({ name: s.name, value: s.values })) }] };
    } else if (widget.type === 'gauge') {
      option = { series: [{ type: 'gauge', min: widget.min ?? 0, max: widget.max ?? 100, progress: { show: true, width: 12 }, detail: { formatter: '{value}%' }, data: [{ value: widget.value, name: widget.label || '' }] }] };
    }${
      usesGeo
        ? ` else if (widget.type === 'geo_map') {
      const mapName = ensureMap(widget.mapScope || 'world');
      option = { tooltip: { trigger: 'item' }, visualMap: { min: 0, max: Math.max(...widget.regions.map((r: any) => r.value), 100), left: 10, bottom: 10 }, series: [{ type: 'map', map: mapName, roam: true, data: widget.regions.map((r: any) => ({ name: r.name, value: r.value })) }] };
    }`
        : ''
    }
    chart.setOption(option);
    return () => { ro.disconnect(); chart.dispose(); };
  }, [widget, rows, palette]);

  return <div ref={ref} className="w-full h-64" />;
};
`
  );

  zip.file(
    'src/components/Dashboard.tsx',
    `'use client';

import React, { useMemo, useState } from 'react';
import { DASHBOARD_SPEC, THEME } from '../data';
import { ChartCard } from './widgets/ChartCard';
import { TremorBlockCard } from './widgets/TremorBlockCard';

export const Dashboard: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>(DASHBOARD_SPEC.tabs[0].id);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const tab = DASHBOARD_SPEC.tabs.find((t) => t.id === activeTabId) || DASHBOARD_SPEC.tabs[0];
  const layoutMap = Object.fromEntries((tab.layout || []).map((l) => [l.i, l]));

  const activeFilters = DASHBOARD_SPEC.globalFilters || [];

  const filterRows = useMemo(() => {
    return (inputRows: any[]) => {
      if (!activeFilters.length) return inputRows;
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
    <div className="min-h-screen flex flex-col md:flex-row" style={{ background: THEME.colors.canvas, color: THEME.colors.text }}>
      <aside className="w-full md:w-64 p-5 border-b md:border-b-0 md:border-r shrink-0" style={{ background: THEME.colors.sidebar, color: THEME.colors.sidebarText, borderColor: THEME.colors.border }}>
        <div className="font-bold text-base tracking-tight">{DASHBOARD_SPEC.title}</div>
        <div className="text-xs opacity-70 mt-1">{DASHBOARD_SPEC.subtitle}</div>
        <nav className="mt-6 space-y-1">
          {DASHBOARD_SPEC.tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTabId(t.id)}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer"
              style={{ background: t.id === activeTabId ? THEME.colors.sidebarActive : 'transparent', color: t.id === activeTabId ? THEME.colors.sidebarText : THEME.colors.sidebarMuted }}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-6">
        <header className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{tab.label}</h1>
            {tab.description && <p className="text-sm mt-1" style={{ color: THEME.colors.textMuted }}>{tab.description}</p>}
          </div>
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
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
        </header>
        <div className="grid grid-cols-12 gap-4">
          {tab.widgets.map((w: any) => {
            const colSpan = Math.min(12, Math.max(3, layoutMap[w.id]?.w || 6));
            const baseRows = (w.inlineData?.length ? w.inlineData : undefined) || (w.datasetKey ? (DASHBOARD_SPEC.datasets as any)[w.datasetKey] || [] : (w.type === 'tremor_block' ? (DASHBOARD_SPEC.datasets as any).records || [] : []));
            const rows = filterRows(baseRows);
            return (
              <div
                key={w.id}
                className="rounded-xl border p-4 col-span-12"
                style={{ gridColumn: \`span \${colSpan} / span \${colSpan}\`, background: THEME.colors.surface, borderColor: THEME.colors.border }}
              >
                <div className="font-semibold text-sm">{w.title}</div>
                {w.subtitle && <div className="text-xs mt-0.5 mb-3" style={{ color: THEME.colors.textMuted }}>{w.subtitle}</div>}
                {w.type === 'kpi_card' ? (
                  <div className="mt-2">
                    <div className="text-3xl font-bold tabular-nums">{String(w.value)}</div>
                    {w.comparisonLabel && <div className="text-xs mt-1" style={{ color: THEME.colors.textMuted }}>{w.comparisonLabel}</div>}
                  </div>
                ) : w.type === 'insight_card' ? (
                  <div className="mt-2 space-y-2 text-xs">
                    <div className="font-semibold text-sm">{w.headline}</div>
                    <p style={{ color: THEME.colors.textSecondary }}>{w.summary}</p>
                    {(w.highlights || []).map((h: string, i: number) => <div key={i}>• {h}</div>)}
                  </div>
                ) : w.type === 'data_table' ? (
                  <div className="overflow-auto max-h-80 mt-2">
                    <table className="w-full text-xs border-collapse">
                      <thead><tr>{w.columns.map((c: any) => <th key={c.key} className="text-left p-2 border-b" style={{ borderColor: THEME.colors.border }}>{c.label}</th>)}</tr></thead>
                      <tbody>{rows.map((r: any, i: number) => <tr key={i}>{w.columns.map((c: any) => <td key={c.key} className="p-2 border-b" style={{ borderColor: THEME.colors.border }}>{String(r[c.key] ?? '—')}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                ) : w.type === 'floor_plan' ? (
                  <svg viewBox="0 0 100 62" className="w-full h-56 mt-2 rounded-lg" style={{ background: THEME.colors.canvas }}>
                    {(w.zones || []).map((z: any) => {
                      const color = z.status === 'critical' ? '#ef4444' : z.status === 'watch' ? '#f59e0b' : z.status === 'optimal' ? THEME.colors.primary : '#10b981';
                      return (
                        <g key={z.id}>
                          <rect x={z.x} y={z.y} width={z.w} height={z.h} rx={2} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={0.5} />
                          <text x={z.x + 2} y={z.y + 4.5} fontSize={2.8} fontWeight={700} fill={THEME.colors.text}>{z.code ? \`\${z.code} · \` : ''}{z.label}</text>
                          <text x={z.x + 2} y={z.y + 8.5} fontSize={2.5} fill={THEME.colors.textMuted}>{z.metric} ({z.utilization}%)</text>
                        </g>
                      );
                    })}
                  </svg>
                ) : w.type === 'route_map' ? (
                  <svg viewBox="0 0 100 95" className="w-full h-56 mt-2 rounded-lg" style={{ background: THEME.colors.canvas }}>
                    {(w.routes || []).map((r: any, i: number) => {
                      const a = (w.hubs || []).find((h: any) => h.id === r.from);
                      const b = (w.hubs || []).find((h: any) => h.id === r.to);
                      if (!a || !b) return null;
                      const mx = (a.x + b.x) / 2;
                      const my = (a.y + b.y) / 2 - 8;
                      const color = r.status === 'critical' ? '#ef4444' : r.status === 'watch' ? '#f59e0b' : THEME.colors.primary;
                      return <path key={i} d={\`M\${a.x},\${a.y} Q\${mx},\${my} \${b.x},\${b.y}\`} fill="none" stroke={color} strokeWidth={0.7} strokeDasharray="2 1.5" />;
                    })}
                    {(w.hubs || []).map((h: any) => (
                      <g key={h.id}>
                        <circle cx={h.x} cy={h.y} r={2.4} fill={THEME.colors.primary} />
                        <text x={h.x} y={h.y - 3.8} fontSize={2.8} fontWeight={700} textAnchor="middle" fill={THEME.colors.text}>{h.code}</text>
                      </g>
                    ))}
                  </svg>
                ) : w.type === 'pipeline_flow' ? (
                  <div className="flex flex-wrap items-stretch gap-2 mt-2">
                    {(w.stages || []).map((s: any, i: number) => {
                      const color = s.status === 'critical' ? '#ef4444' : s.status === 'watch' ? '#f59e0b' : THEME.colors.primary;
                      return (
                        <React.Fragment key={s.id}>
                          <div className="flex-1 min-w-[130px] rounded-lg border p-3" style={{ borderColor: color, background: THEME.colors.canvas }}>
                            {s.code && <div className="text-[10px] font-bold opacity-70">{s.code}</div>}
                            <div className="text-xs font-semibold">{s.label}</div>
                            <div className="text-lg font-bold tabular-nums mt-1">{s.metric}</div>
                            {s.subMetric && <div className="text-[11px]" style={{ color: THEME.colors.textMuted }}>{s.subMetric}</div>}
                          </div>
                          {i < w.stages.length - 1 && <div className="self-center text-sm opacity-40">→</div>}
                        </React.Fragment>
                      );
                    })}
                  </div>
                ) : w.type === 'timeline_roadmap' ? (
                  <div className="space-y-2.5 mt-2">
                    {(w.phases || []).map((p: any) => {
                      const color = p.status === 'at_risk' ? '#f59e0b' : p.status === 'complete' ? '#10b981' : THEME.colors.primary;
                      return (
                        <div key={p.id} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">{p.label}</span>
                            <span style={{ color: THEME.colors.textMuted }}>{p.milestone || \`\${p.progress}%\`}</span>
                          </div>
                          <div className="relative h-3 rounded-full overflow-hidden" style={{ background: THEME.colors.canvas }}>
                            <div className="absolute top-0 bottom-0 rounded-full opacity-25" style={{ left: \`\${p.startPct}%\`, width: \`\${Math.max(4, p.endPct - p.startPct)}%\`, background: color }} />
                            <div className="absolute top-0 bottom-0 rounded-full" style={{ left: \`\${p.startPct}%\`, width: \`\${Math.max(2, ((p.endPct - p.startPct) * p.progress) / 100)}%\`, background: color }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : w.type === 'status_matrix' ? (
                  <div className="grid gap-2 mt-2" style={{ gridTemplateColumns: \`repeat(\${w.columns || 4}, minmax(0, 1fr))\` }}>
                    {(w.units || []).map((u: any) => {
                      const color = u.status === 'offline' ? '#ef4444' : u.status === 'degraded' ? '#f59e0b' : u.status === 'busy' ? THEME.colors.primary : '#10b981';
                      return (
                        <div key={u.id} className="rounded-lg border p-2.5" style={{ borderColor: THEME.colors.border, background: THEME.colors.canvas }}>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold">{u.label}</span>
                            <span className="w-2 h-2 rounded-full" style={{ background: color }} />
                          </div>
                          {u.subLabel && <div className="text-[10px]" style={{ color: THEME.colors.textMuted }}>{u.subLabel}</div>}
                          {u.metric && <div className="text-xs font-medium mt-1">{u.metric}</div>}
                        </div>
                      );
                    })}
                  </div>
                ) : w.type === 'allocation_grid' ? (
                  <div className="mt-2 space-y-3">
                    <div className="grid grid-cols-10 gap-1 max-w-[240px]">
                      {(() => {
                        const segs = w.segments || [];
                        const total = segs.reduce((a: number, s: any) => a + (s.percent ?? s.value), 0) || 1;
                        const cells: string[] = [];
                        segs.forEach((s: any, idx: number) => {
                          const cnt = Math.round(((s.percent ?? s.value) / total) * 100);
                          for (let k = 0; k < cnt && cells.length < 100; k++) cells.push(s.color || THEME.chartPalette[idx % THEME.chartPalette.length]);
                        });
                        while (cells.length < 100) cells.push(THEME.colors.border);
                        return cells.map((c, idx) => <div key={idx} className="aspect-square rounded-[2px]" style={{ background: c }} />);
                      })()}
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs">
                      {(w.segments || []).map((s: any, idx: number) => (
                        <span key={s.label} className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm" style={{ background: s.color || THEME.chartPalette[idx % THEME.chartPalette.length] }} />
                          {s.label}: <strong>{s.percent ?? s.value}%</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                ) : w.type === 'tremor_block' ? (
                  <TremorBlockCard widget={w} rows={rows} />
                ) : (
                  <ChartCard widget={w} rows={rows} palette={THEME.chartPalette} />
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};
`
  );

  return zip;
}

export async function downloadReactZip(spec: DashboardSpec): Promise<void> {
  const zip = await buildReactExportZip(spec);
  const blob = await zip.generateAsync({ type: 'blob' });
  const slug =
    spec.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'prism-dashboard';
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug}-vercel-react.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
