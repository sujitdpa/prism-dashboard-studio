import JSZip from 'jszip';
import { THEMES, type DashboardSpec } from '@shared/index.js';

export async function buildReactExportZip(spec: DashboardSpec): Promise<JSZip> {
  const zip = new JSZip();
  const slug =
    spec.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'prism-dashboard';
  const theme = THEMES[spec.themeId];
  const usesGeo = spec.tabs.some((t) => t.widgets.some((w) => w.type === 'geo_map'));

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
    `# ${spec.title}\n\n${spec.subtitle}\n\nExported from **Prism Studio** (Gemini Dashboard Generator).\n\n## Run Locally\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n`
  );

  zip.file(
    'src/theme.css',
    `@import "tailwindcss";\n\n:root {\n  --canvas: ${theme.colors.canvas};\n  --surface: ${theme.colors.surface};\n  --border: ${theme.colors.border};\n  --text: ${theme.colors.text};\n  --text-muted: ${theme.colors.textMuted};\n  --primary: ${theme.colors.primary};\n  --sidebar: ${theme.colors.sidebar};\n  --sidebar-text: ${theme.colors.sidebarText};\n}\n\nbody {\n  margin: 0;\n  background: var(--canvas);\n  color: var(--text);\n  font-family: Inter, system-ui, sans-serif;\n}\n`
  );

  zip.file(
    'src/data.ts',
    `export const DASHBOARD_SPEC = ${JSON.stringify(spec, null, 2)} as const;\nexport const THEME = ${JSON.stringify(theme, null, 2)} as const;\n`
  );

  zip.file(
    'src/main.tsx',
    `import React from 'react';\nimport { createRoot } from 'react-dom/client';\nimport './theme.css';\nimport { Dashboard } from './components/Dashboard';\n\ncreateRoot(document.getElementById('root')!).render(\n  <React.StrictMode>\n    <Dashboard />\n  </React.StrictMode>\n);\n`
  );

  zip.file(
    'src/components/widgets/ChartCard.tsx',
    `import React, { useEffect, useRef } from 'react';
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
    `import React, { useState } from 'react';
import { DASHBOARD_SPEC, THEME } from '../data';
import { ChartCard } from './widgets/ChartCard';

export const Dashboard: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>(DASHBOARD_SPEC.tabs[0].id);
  const tab = DASHBOARD_SPEC.tabs.find((t) => t.id === activeTabId) || DASHBOARD_SPEC.tabs[0];
  const layoutMap = Object.fromEntries((tab.layout || []).map((l) => [l.i, l]));

  return (
    <div className="min-h-screen flex flex-col md:flex-row" style={{ background: THEME.colors.canvas, color: THEME.colors.text }}>
      <aside className="w-full md:w-60 p-5 border-b md:border-b-0 md:border-r shrink-0" style={{ background: THEME.colors.sidebar, color: THEME.colors.sidebarText, borderColor: THEME.colors.border }}>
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
        <header className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">{tab.label}</h1>
          {tab.description && <p className="text-sm mt-1" style={{ color: THEME.colors.textMuted }}>{tab.description}</p>}
        </header>
        <div className="grid grid-cols-12 gap-4">
          {tab.widgets.map((w: any) => {
            const colSpan = Math.min(12, Math.max(3, layoutMap[w.id]?.w || 6));
            const rows = w.inlineData || (w.datasetKey ? (DASHBOARD_SPEC.datasets as any)[w.datasetKey] || [] : []);
            return (
              <div
                key={w.id}
                className="rounded-xl border p-4"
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
  a.download = `${slug}-react-tailwind.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
