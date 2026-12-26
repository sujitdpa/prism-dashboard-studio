import { THEMES, type DashboardSpec } from '@shared/index.js';
import { getRawMapGeoJson } from '@/lib/topoMaps.js';

function safeJsonForScript(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildOfflineHtmlString(
  spec: DashboardSpec,
  echartsSource: string
): string {
  const usedMaps = new Set<'world' | 'us'>();
  for (const tab of spec.tabs) {
    for (const w of tab.widgets) {
      if (w.type === 'geo_map') usedMaps.add(w.mapScope);
    }
  }
  const mapPayloads: Record<string, unknown> = {};
  if (usedMaps.has('world')) mapPayloads.world = getRawMapGeoJson('world');
  if (usedMaps.has('us')) mapPayloads.us = getRawMapGeoJson('us');

  const safeTitle = escapeHtml(spec.title);
  const inlineEcharts = echartsSource.replace(/<\/script>/gi, '<\\/script>');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${safeTitle}</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:var(--canvas);color:var(--text);transition:background .2s,color .2s}
  .shell{display:flex;min-height:100vh}
  .side{width:240px;background:var(--sidebar);color:var(--sidebar-text);border-right:1px solid var(--border);padding:20px 14px;display:flex;flex-direction:column;gap:16px;flex-shrink:0}
  .brand{font-size:15px;font-weight:700;letter-spacing:-.02em}
  .brand-sub{font-size:11px;color:var(--sidebar-muted);margin-top:2px}
  .nav-btn{width:100%;text-align:left;padding:9px 12px;border-radius:10px;border:none;background:transparent;color:var(--sidebar-muted);font-size:13px;font-weight:500;cursor:pointer;display:block;margin-bottom:4px}
  .nav-btn.active{background:var(--sidebar-active);color:var(--sidebar-text);font-weight:600}
  .main{flex:1;min-width:0;padding:24px 28px}
  .topbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px}
  h1{margin:0;font-size:22px;letter-spacing:-.02em}
  .sub{margin:4px 0 0;font-size:13px;color:var(--text-muted)}
  .controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  select,input{padding:7px 10px;border-radius:9px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-size:12px}
  .grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px}
  .card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:16px;box-shadow:0 2px 6px rgba(15,23,42,.04);display:flex;flex-direction:column;min-height:130px}
  .card-title{font-size:13px;font-weight:600;margin:0}
  .card-sub{font-size:11px;color:var(--text-muted);margin:2px 0 10px}
  .chart{flex:1;min-height:240px;width:100%}
  .kpi-val{font-size:28px;font-weight:700;font-variant-numeric:tabular-nums;margin-top:6px}
  .kpi-delta{display:inline-block;padding:3px 8px;border-radius:999px;font-size:11px;font-weight:600;margin-left:8px}
  .table-wrap{overflow:auto;max-height:360px;border:1px solid var(--border);border-radius:10px}
  table{width:100%;border-collapse:collapse;font-size:12px}
  th,td{padding:8px 10px;border-bottom:1px solid var(--border);text-align:left;white-space:nowrap}
  th{background:var(--muted);cursor:pointer;position:sticky;top:0}
  .badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;background:var(--primary-soft);color:var(--primary)}
  .insight-h{font-size:14px;font-weight:600;margin:4px 0 6px}
  .insight-p{font-size:12px;color:var(--text-secondary);line-height:1.5;margin:0 0 8px}
  .insight-li{font-size:12px;color:var(--text-secondary);margin:3px 0}
  .act{font-size:11px;background:var(--muted);padding:6px 10px;border-radius:8px;margin-top:5px}
  @media(max-width:900px){.shell{flex-direction:column}.side{width:100%;border-right:none;border-bottom:1px solid var(--border)}.card{grid-column:span 12 !important}}
</style>
</head>
<body>
<div class="shell">
  <aside class="side">
    <div>
      <div class="brand">${safeTitle}</div>
      <div class="brand-sub">Offline Interactive Snapshot</div>
    </div>
    <nav id="tabs"></nav>
    <div style="margin-top:auto">
      <div style="font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:var(--sidebar-muted);margin-bottom:6px">Theme</div>
      <select id="themeSel" style="width:100%"></select>
    </div>
  </aside>
  <main class="main">
    <div class="topbar">
      <div>
        <h1 id="tabTitle"></h1>
        <p class="sub" id="tabDesc"></p>
      </div>
      <div class="controls" id="filters"></div>
    </div>
    <div class="grid" id="grid"></div>
  </main>
</div>
<script>${inlineEcharts}</script>
<script>
const SPEC = ${safeJsonForScript(spec)};
const THEMES = ${safeJsonForScript(THEMES)};
const MAPS = ${safeJsonForScript(mapPayloads)};
if (MAPS.world) echarts.registerMap('prism_world', MAPS.world);
if (MAPS.us) echarts.registerMap('prism_us', MAPS.us, { Alaska: { left: -131, top: 25, width: 15 }, Hawaii: { left: -110, top: 28, width: 5 } });

let currentTab = SPEC.tabs[0].id;
let currentThemeId = SPEC.themeId;
let filterVals = {};
let charts = [];

function applyTheme(id) {
  currentThemeId = id;
  const t = THEMES[id] || THEMES.minimal_light;
  const r = document.documentElement.style;
  r.setProperty('--canvas', t.colors.canvas);
  r.setProperty('--surface', t.colors.surface);
  r.setProperty('--muted', t.colors.surfaceMuted);
  r.setProperty('--sidebar', t.colors.sidebar);
  r.setProperty('--sidebar-text', t.colors.sidebarText);
  r.setProperty('--sidebar-muted', t.colors.sidebarMuted);
  r.setProperty('--sidebar-active', t.colors.sidebarActive);
  r.setProperty('--border', t.colors.border);
  r.setProperty('--text', t.colors.text);
  r.setProperty('--text-secondary', t.colors.textSecondary);
  r.setProperty('--text-muted', t.colors.textMuted);
  r.setProperty('--primary', t.colors.primary);
  r.setProperty('--primary-soft', t.colors.primarySoft);
  renderTab();
}

function fmt(v, format) {
  if (v === null || v === undefined) return '—';
  const n = Number(v);
  if (!Number.isFinite(n)) return String(v);
  if (format === 'currency') return n >= 1e6 ? '$' + (n/1e6).toFixed(2) + 'M' : n >= 1e3 ? '$' + (n/1e3).toFixed(1) + 'K' : '$' + n.toFixed(0);
  if (format === 'percent') return n.toFixed(1) + '%';
  if (format === 'integer') return Math.round(n).toLocaleString();
  if (format === 'compact') return n >= 1e6 ? (n/1e6).toFixed(2)+'M' : n >= 1e3 ? (n/1e3).toFixed(1)+'K' : n.toFixed(1);
  return n.toLocaleString();
}

function getRows(w) {
  const raw = w.inlineData || (w.datasetKey && SPEC.datasets[w.datasetKey]) || [];
  return raw.filter(row => {
    for (const f of (SPEC.globalFilters || [])) {
      const fv = filterVals[f.id];
      if (!fv || fv === 'all') continue;
      if (f.field === '__search__') {
        if (!Object.values(row).some(c => String(c ?? '').toLowerCase().includes(fv.toLowerCase()))) return false;
      } else if (f.field in row) {
        if (String(row[f.field] ?? '').toLowerCase() !== fv.toLowerCase()) return false;
      }
    }
    return true;
  });
}

function buildNav() {
  const nav = document.getElementById('tabs');
  nav.innerHTML = '';
  SPEC.tabs.forEach(t => {
    const b = document.createElement('button');
    b.className = 'nav-btn' + (t.id === currentTab ? ' active' : '');
    b.textContent = t.label;
    b.onclick = () => { currentTab = t.id; buildNav(); renderTab(); };
    nav.appendChild(b);
  });
}

function buildControls() {
  const sel = document.getElementById('themeSel');
  Object.values(THEMES).forEach(t => {
    const o = document.createElement('option');
    o.value = t.id; o.textContent = t.name; if (t.id === currentThemeId) o.selected = true;
    sel.appendChild(o);
  });
  sel.onchange = e => applyTheme(e.target.value);

  const flt = document.getElementById('filters');
  (SPEC.globalFilters || []).forEach(f => {
    if (f.type === 'select' && f.options) {
      const s = document.createElement('select');
      const all = document.createElement('option'); all.value = 'all'; all.textContent = 'All ' + f.label; s.appendChild(all);
      f.options.forEach(opt => { const o = document.createElement('option'); o.value = opt; o.textContent = opt; s.appendChild(o); });
      s.onchange = e => { filterVals[f.id] = e.target.value; renderTab(); };
      flt.appendChild(s);
    } else if (f.type === 'search') {
      const inp = document.createElement('input'); inp.placeholder = f.label + '…';
      inp.oninput = e => { filterVals[f.id] = e.target.value; renderTab(); };
      flt.appendChild(inp);
    }
  });
}

function renderTab() {
  charts.forEach(c => c.dispose()); charts = [];
  const t = THEMES[currentThemeId] || THEMES.minimal_light;
  const tab = SPEC.tabs.find(x => x.id === currentTab) || SPEC.tabs[0];
  document.getElementById('tabTitle').textContent = tab.label;
  document.getElementById('tabDesc').textContent = tab.description || SPEC.subtitle;
  const grid = document.getElementById('grid');
  grid.innerHTML = '';

  const layoutMap = {};
  (tab.layout || []).forEach(l => layoutMap[l.i] = l);

  tab.widgets.forEach(w => {
    const l = layoutMap[w.id] || { w: 6 };
    const card = document.createElement('div');
    card.className = 'card';
    card.style.gridColumn = 'span ' + Math.min(12, Math.max(3, l.w || 6));
    const head = document.createElement('div');
    head.innerHTML = '<div class="card-title">' + w.title + '</div>' + (w.subtitle ? '<div class="card-sub">' + w.subtitle + '</div>' : '');
    card.appendChild(head);
    const rows = getRows(w);

    if (w.type === 'kpi_card') {
      const d = document.createElement('div');
      const deltaTxt = w.delta !== undefined ? '<span class="kpi-delta" style="background:' + t.colors.positiveSoft + ';color:' + t.colors.positive + '">' + (w.delta > 0 ? '+' : '') + w.delta.toFixed(1) + '%</span>' : '';
      d.innerHTML = '<div class="kpi-val">' + fmt(w.value, w.format) + deltaTxt + '</div>' + (w.comparisonLabel ? '<div class="card-sub" style="margin-top:8px">' + w.comparisonLabel + '</div>' : '');
      card.appendChild(d);
    } else if (w.type === 'insight_card') {
      const d = document.createElement('div');
      d.innerHTML = '<div class="insight-h">' + w.headline + '</div><p class="insight-p">' + w.summary + '</p>' +
        (w.highlights||[]).map(h => '<div class="insight-li">• ' + h + '</div>').join('') +
        (w.recommendedActions||[]).map(a => '<div class="act">→ ' + a + '</div>').join('');
      card.appendChild(d);
    } else if (w.type === 'data_table') {
      const wrap = document.createElement('div'); wrap.className = 'table-wrap';
      const tbl = document.createElement('table');
      tbl.innerHTML = '<thead><tr>' + w.columns.map(c => '<th>' + c.label + '</th>').join('') + '</tr></thead><tbody>' +
        rows.map(r => '<tr>' + w.columns.map(c => '<td>' + (c.badge ? '<span class="badge">' + (r[c.key]??'') + '</span>' : (c.format ? fmt(r[c.key], c.format) : (r[c.key]??'—'))) + '</td>').join('') + '</tr>').join('') + '</tbody>';
      wrap.appendChild(tbl); card.appendChild(wrap);
    } else {
      const chEl = document.createElement('div'); chEl.className = 'chart';
      card.appendChild(chEl);
      grid.appendChild(card);
      const ch = echarts.init(chEl);
      let opt = { color: t.chartPalette, tooltip: { trigger: 'item' } };
      if (['line','area','bar'].includes(w.type)) {
        opt = {
          color: t.chartPalette, tooltip: { trigger: 'axis' }, legend: { bottom: 0, textStyle: { color: t.colors.textSecondary } },
          xAxis: { type: 'category', data: rows.map(r => r[w.xKey]), axisLabel: { color: t.colors.textMuted } },
          yAxis: { type: 'value', axisLabel: { color: t.colors.textMuted }, splitLine: { lineStyle: { color: t.colors.gridLine, type: 'dashed' } } },
          series: w.series.map(s => ({ name: s.label, type: s.type === 'bar' ? 'bar' : (w.type === 'bar' ? 'bar' : 'line'), smooth: true, areaStyle: w.type === 'area' ? { opacity: 0.2 } : undefined, data: rows.map(r => Number(r[s.key]??0)) }))
        };
      } else if (w.type === 'horizontal_bar') {
        const rev = [...rows].reverse();
        opt = {
          color: t.chartPalette, tooltip: { trigger: 'axis' }, grid: { containLabel: true, left: 10, right: 30, top: 10, bottom: 10 },
          xAxis: { type: 'value', axisLabel: { color: t.colors.textMuted } },
          yAxis: { type: 'category', data: rev.map(r => r[w.xKey]), axisLabel: { color: t.colors.textSecondary } },
          series: [{ type: 'bar', data: rev.map(r => Number(r[w.series[0].key]??0)) }]
        };
      } else if (w.type === 'donut' || w.type === 'pie') {
        opt = { color: t.chartPalette, tooltip: { trigger: 'item' }, legend: { bottom: 0, textStyle: { color: t.colors.textSecondary } },
          series: [{ type: 'pie', radius: w.type === 'donut' ? ['52%','76%'] : '72%', label: { show: false }, data: rows.map(r => ({ name: r[w.nameKey], value: Number(r[w.valueKey]??0) })) }] };
      } else if (w.type === 'funnel') {
        opt = { color: t.chartPalette, tooltip: { trigger: 'item' },
          series: [{ type: 'funnel', sort: 'descending', data: rows.map(r => ({ name: r[w.nameKey], value: Number(r[w.valueKey]??0) })) }] };
      } else if (w.type === 'scatter') {
        opt = { color: t.chartPalette, tooltip: { trigger: 'item' }, xAxis: { type: 'value', name: w.xLabel||w.xKey }, yAxis: { type: 'value', name: w.yLabel||w.yKey },
          series: [{ type: 'scatter', symbolSize: 16, data: rows.map(r => [Number(r[w.xKey]??0), Number(r[w.yKey]??0)]) }] };
      } else if (w.type === 'heatmap') {
        opt = { tooltip: { position: 'top' }, xAxis: { type: 'category', data: w.xLabels }, yAxis: { type: 'category', data: w.yLabels },
          visualMap: { min: w.min??0, max: w.max??100, orient: 'horizontal', left: 'center', bottom: 0 },
          series: [{ type: 'heatmap', data: w.matrix }] };
      } else if (w.type === 'radar') {
        opt = { color: t.chartPalette, legend: { bottom: 0, textStyle: { color: t.colors.textSecondary } }, radar: { indicator: w.indicators },
          series: [{ type: 'radar', data: w.series.map(s => ({ name: s.name, value: s.values })) }] };
      } else if (w.type === 'gauge') {
        opt = { series: [{ type: 'gauge', min: w.min??0, max: w.max??100, progress: { show: true, width: 12 }, detail: { formatter: '{value}%', color: t.colors.text }, data: [{ value: w.value, name: w.label||'' }] }] };
      } else if (w.type === 'geo_map') {
        const vals = (w.regions||[]).map(r => r.value);
        opt = { tooltip: { trigger: 'item' }, visualMap: { min: Math.min(...vals, 0), max: Math.max(...vals, 100), left: 10, bottom: 10, textStyle: { color: t.colors.textMuted } },
          series: [{ type: 'map', map: w.mapScope === 'us' ? 'prism_us' : 'prism_world', roam: true, data: (w.regions||[]).map(r => ({ name: r.name, value: r.value })) }] };
      }
      ch.setOption(opt);
      charts.push(ch);
      return;
    }
    grid.appendChild(card);
  });
}

window.addEventListener('resize', () => charts.forEach(c => c.resize()));
buildNav();
buildControls();
applyTheme(currentThemeId);
</script>
</body>
</html>`;
}

export async function downloadOfflineHtml(spec: DashboardSpec): Promise<void> {
  const echartsMod = await import('echarts/dist/echarts.min.js?raw');
  const html = buildOfflineHtmlString(spec, echartsMod.default);
  const slug = spec.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'dashboard';
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug}-offline.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
