import { resolvePreviewBlockId, THEMES, type DashboardSpec } from '@shared/index.js';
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
  const tremorPreviewMap: Record<string, string> = {};
  for (const tab of spec.tabs) {
    for (const w of tab.widgets) {
      if (w.type === 'geo_map') usedMaps.add(w.mapScope);
      if (w.type === 'tremor_block') {
        tremorPreviewMap[w.blockId] = resolvePreviewBlockId(w.blockId);
      }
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
const TREMOR_PREVIEW_MAP = ${safeJsonForScript(tremorPreviewMap)};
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

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function numVal(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v !== 'string') return null;
  const c = v.trim().replace(/^[+$€£¥]\s*/, '').replace(/%$/, '').replace(/,/g, '');
  if (!/^[+-]?\d+(?:\.\d+)?$/.test(c)) return null;
  const n = Number(c);
  return Number.isFinite(n) ? n : null;
}

function getRows(w) {
  const raw = (w.inlineData && w.inlineData.length ? w.inlineData : null) ||
    (w.datasetKey && SPEC.datasets[w.datasetKey]) ||
    (w.type === 'tremor_block' && SPEC.datasets.records) || [];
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
    } else if (w.type === 'floor_plan') {
      const tone = s => s==='optimal'?t.colors.positive:s==='watch'?t.colors.warning:s==='critical'?t.colors.negative:t.colors.info;
      const bg = s => s==='optimal'?t.colors.positiveSoft:s==='watch'?t.colors.warningSoft:s==='critical'?t.colors.negativeSoft:t.colors.infoSoft;
      const d = document.createElement('div');
      d.innerHTML = '<svg viewBox="0 0 100 62" style="width:100%;height:240px;background:' + t.colors.canvas + ';border-radius:10px;border:1px solid ' + t.colors.border + '">' +
        (w.zones||[]).map(z => '<g><rect x="'+z.x+'" y="'+z.y+'" width="'+z.w+'" height="'+z.h+'" rx="2" fill="'+bg(z.status)+'" stroke="'+tone(z.status)+'" stroke-width="0.7"/><text x="'+(z.x+z.w/2)+'" y="'+(z.y+z.h/2)+'" text-anchor="middle" font-size="3.2" font-weight="700" fill="'+t.colors.text+'">'+z.label+'</text><text x="'+(z.x+z.w/2)+'" y="'+(z.y+z.h/2+4)+'" text-anchor="middle" font-size="2.6" fill="'+t.colors.textSecondary+'">'+z.metric+'</text></g>').join('') + '</svg>';
      card.appendChild(d);
    } else if (w.type === 'route_map') {
      const hm = {}; (w.hubs||[]).forEach(h => hm[h.id]=h);
      const tone = s => s==='optimal'?t.colors.positive:s==='watch'?t.colors.warning:s==='critical'?t.colors.negative:t.colors.primary;
      const d = document.createElement('div');
      d.innerHTML = '<svg viewBox="0 0 100 62" style="width:100%;height:240px;background:' + t.colors.canvas + ';border-radius:10px;border:1px solid ' + t.colors.border + '">' +
        (w.routes||[]).map(r => { const a=hm[r.from],b=hm[r.to]; if(!a||!b) return ''; const mx=(a.x+b.x)/2, my=((a.y+b.y)/2/100)*60-6; return '<path d="M '+a.x+' '+(a.y/100*60+1)+' Q '+mx+' '+my+' '+b.x+' '+(b.y/100*60+1)+'" fill="none" stroke="'+tone(r.status)+'" stroke-width="1"/>'; }).join('') +
        (w.hubs||[]).map(h => '<g><circle cx="'+h.x+'" cy="'+(h.y/100*60+1)+'" r="3.4" fill="'+t.colors.surface+'" stroke="'+tone(h.status)+'" stroke-width="1"/><text x="'+h.x+'" y="'+(h.y/100*60+2)+'" text-anchor="middle" font-size="2.2" font-weight="700" fill="'+tone(h.status)+'">'+h.code+'</text><text x="'+h.x+'" y="'+(h.y/100*60+8)+'" text-anchor="middle" font-size="2.4" fill="'+t.colors.textSecondary+'">'+h.label+'</text></g>').join('') + '</svg>';
      card.appendChild(d);
    } else if (w.type === 'pipeline_flow') {
      const d = document.createElement('div');
      d.style.cssText = 'display:flex;gap:8px;overflow-x:auto;padding-top:4px';
      d.innerHTML = (w.stages||[]).map((s,i) => '<div style="flex:1;min-width:120px;padding:10px;border-radius:10px;border:1px solid '+t.colors.border+';background:'+t.colors.canvas+'"><div style="font-size:10px;font-weight:700;color:'+t.colors.primary+'">'+(s.code||('S'+(i+1)))+'</div><div style="font-size:12px;font-weight:700;margin-top:4px">'+s.label+'</div><div style="font-size:15px;font-weight:700;margin-top:2px">'+s.metric+'</div></div>' + (i<w.stages.length-1?'<div style="display:flex;align-items:center;color:'+t.colors.textMuted+'">→</div>':'')).join('');
      card.appendChild(d);
    } else if (w.type === 'timeline_roadmap') {
      const d = document.createElement('div');
      d.innerHTML = (w.phases||[]).map(p => { const c=p.status==='complete'?t.colors.positive:p.status==='at_risk'?t.colors.negative:t.colors.primary; return '<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-size:11px;font-weight:600;margin-bottom:3px"><span>'+p.label+'</span><span style="color:'+c+'">'+(p.milestone||(p.progress+'%'))+'</span></div><div style="height:14px;background:'+t.colors.surfaceMuted+';border-radius:6px;position:relative;overflow:hidden"><div style="position:absolute;top:0;bottom:0;left:'+p.startPct+'%;width:'+Math.max(6,p.endPct-p.startPct)+'%;background:'+c+';opacity:.75;border-radius:6px"></div></div></div>'; }).join('');
      card.appendChild(d);
    } else if (w.type === 'status_matrix') {
      const d = document.createElement('div');
      d.style.cssText = 'display:grid;grid-template-columns:repeat('+Math.min(6,Math.max(2,w.columns||4))+',minmax(0,1fr));gap:8px';
      d.innerHTML = (w.units||[]).map(u => { const c=u.status==='online'?t.colors.positive:u.status==='degraded'?t.colors.warning:u.status==='offline'?t.colors.negative:t.colors.info; return '<div style="padding:8px;border-radius:10px;border:1px solid '+t.colors.border+';background:'+t.colors.canvas+'"><div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700"><span>'+u.label+'</span><span style="width:7px;height:7px;border-radius:99px;background:'+c+';display:inline-block;margin-top:3px"></span></div>'+(u.metric?'<div style="font-size:11px;color:'+c+';margin-top:4px">'+u.metric+'</div>':'')+'</div>'; }).join('');
      card.appendChild(d);
    } else if (w.type === 'allocation_grid') {
      const d = document.createElement('div');
      const tot = (w.segments||[]).reduce((a,s)=>a+Math.max(0,s.value),0)||1;
      const cols = []; (w.segments||[]).forEach((s,i)=>{ const n=Math.round((Math.max(0,s.value)/tot)*100); for(let k=0;k<n&&cols.length<100;k++) cols.push(s.color||t.chartPalette[i%t.chartPalette.length]); }); while(cols.length<100) cols.push(t.chartPalette[0]);
      d.style.cssText = 'display:flex;gap:14px;align-items:center;flex-wrap:wrap';
      d.innerHTML = '<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:3px;width:150px">' + cols.map(c => '<span style="aspect-ratio:1;background:'+c+';border-radius:2px;display:block"></span>').join('') + '</div><div style="flex:1;min-width:140px;font-size:11px">' + (w.segments||[]).map((s,i)=>'<div style="display:flex;justify-content:space-between;margin:3px 0"><span><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:'+(s.color||t.chartPalette[i%t.chartPalette.length])+';margin-right:6px"></span>'+s.label+'</span><strong>'+((s.percent??(s.value/tot*100)).toFixed(1))+'%</strong></div>').join('') + '</div>';
      card.appendChild(d);
    } else if (w.type === 'tremor_block') {
      const pid = TREMOR_PREVIEW_MAP[w.blockId] || w.blockId;
      const keys = rows.length ? Object.keys(rows[0]) : [];
      const numKeys = keys.filter(k => rows.slice(0, 10).filter(r => numVal(r[k]) !== null).length >= Math.max(1, Math.ceil(Math.min(rows.length, 10) * 0.6)));
      const strKeys = keys.filter(k => !numKeys.includes(k));
      const xK = (w.xKey && keys.includes(w.xKey)) ? w.xKey : (w.nameKey && keys.includes(w.nameKey)) ? w.nameKey : (strKeys[0] || keys[0] || 'label');
      const vK = (w.series && w.series[0] && keys.includes(w.series[0].key)) ? w.series[0].key : (w.valueKey && keys.includes(w.valueKey)) ? w.valueKey : (numKeys[0] || 'value');
      const nums = rows.map(r => numVal(r[vK])).filter(n => n !== null);
      const isRate = w.format === 'percent' || /rate|pct|percent|margin|avg|score|nps|uptime/i.test(vK);
      const val = w.value !== undefined ? w.value : (nums.length ? (isRate ? nums.reduce((a,b)=>a+b,0)/nums.length : nums.reduce((a,b)=>a+b,0)) : '$4.86M');
      const delta = w.delta !== undefined ? w.delta : (nums.length >= 2 && nums[0] !== 0 ? ((nums[nums.length-1]-nums[0])/Math.abs(nums[0]))*100 : (rows.length ? 0 : 18.4));
      const deltaTxt = w.deltaLabel || ((delta > 0 ? '+' : '') + delta.toFixed(1) + '%');
      const numV = typeof val === 'number' ? val : numVal(val);
      const pct = w.target && numV ? Math.min(100, Math.max(0, Math.round((numV / w.target) * 100))) : (w.format === 'percent' && numV !== null ? Math.min(100, Math.max(0, Math.round(numV))) : 84);

      if (['combo_bar_line_card','stacked_area_card','grouped_bar_chart','multi_line_chart','donut_chart_legend'].includes(pid)) {
        const chEl = document.createElement('div'); chEl.className = 'chart';
        card.appendChild(chEl); grid.appendChild(card);
        const ch = echarts.init(chEl);
        let opt = { color: t.chartPalette, tooltip: { trigger: 'item' } };
        if (pid === 'donut_chart_legend') {
          const agg = {};
          rows.forEach(r => { const k = String(r[xK] || 'Other'); agg[k] = (agg[k] || 0) + (numVal(r[vK]) ?? 1); });
          const items = Object.entries(agg).map(([name, value]) => ({ name, value })).slice(0, 7);
          opt = { color: t.chartPalette, tooltip: { trigger: 'item' }, legend: { bottom: 0, textStyle: { color: t.colors.textSecondary } }, series: [{ type: 'pie', radius: ['52%','76%'], label: { show: false }, data: items.length ? items : [{ name: 'Primary', value: 60 }, { name: 'Secondary', value: 40 }] }] };
        } else {
          const sKeys = (w.series && w.series.length) ? w.series : numKeys.slice(0, 3).map(k => ({ key: k, label: k }));
          const labels = rows.slice(0, 14).map(r => r[xK]);
          opt = {
            color: t.chartPalette, tooltip: { trigger: 'axis' }, legend: { bottom: 0, textStyle: { color: t.colors.textSecondary } },
            xAxis: { type: 'category', data: labels.length ? labels : ['Q1','Q2','Q3','Q4'], axisLabel: { color: t.colors.textMuted } },
            yAxis: { type: 'value', axisLabel: { color: t.colors.textMuted }, splitLine: { lineStyle: { color: t.colors.gridLine, type: 'dashed' } } },
            series: (sKeys.length ? sKeys : [{ key: vK, label: vK }]).map((s, si) => ({
              name: s.label || s.key,
              type: pid === 'grouped_bar_chart' ? 'bar' : (pid === 'combo_bar_line_card' ? (si === 0 ? 'bar' : 'line') : 'line'),
              smooth: true,
              areaStyle: pid === 'stacked_area_card' ? { opacity: 0.25 } : undefined,
              data: rows.length ? rows.slice(0, 14).map(r => numVal(r[s.key]) ?? 0) : [42, 58, 71, 86]
            }))
          };
        }
        ch.setOption(opt); charts.push(ch); return;
      } else if (pid === 'ranked_bar_list') {
        const agg = {};
        rows.forEach(r => { const k = String(r[xK] || 'Item'); agg[k] = (agg[k] || 0) + (numVal(r[vK]) ?? 1); });
        const list = Object.entries(agg).sort((a,b)=>b[1]-a[1]).slice(0,6);
        const max = Math.max(...list.map(x=>x[1]), 1);
        const d = document.createElement('div');
        d.innerHTML = (list.length ? list : [['Organic', 184000], ['Direct', 142000]]).map(([n,v]) =>
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin:6px 0"><div style="position:relative;flex:1;height:28px;display:flex;align-items:center"><div style="position:absolute;inset:0 auto 0 0;border-radius:6px;background:'+t.colors.primarySoft+';width:'+Math.max(5,(v/max)*100)+'%"></div><span style="position:relative;padding:0 10px;font-size:12px;font-weight:500">'+esc(n)+'</span></div><strong style="font-size:12px;font-variant-numeric:tabular-nums">'+esc(fmt(v, w.format))+'</strong></div>'
        ).join('');
        card.appendChild(d);
      } else if (pid === 'compact_billing_table') {
        const cols = (w.columns && w.columns.length) ? w.columns : keys.slice(0, 5).map(k => ({ key: k, label: k }));
        const wrap = document.createElement('div'); wrap.className = 'table-wrap';
        const tbl = document.createElement('table');
        tbl.innerHTML = '<thead><tr>' + cols.map(c => '<th>' + esc(c.label) + '</th>').join('') + '</tr></thead><tbody>' +
          rows.slice(0, 8).map(r => '<tr>' + cols.map(c => '<td>' + (c.badge ? '<span class="badge">' + esc(r[c.key]??'') + '</span>' : esc(c.format ? fmt(r[c.key], c.format) : (r[c.key]??'—'))) + '</td>').join('') + '</tr>').join('') + '</tbody>';
        wrap.appendChild(tbl); card.appendChild(wrap);
      } else if (pid === 'category_bar') {
        const segs = (w.segments && w.segments.length) ? w.segments : rows.slice(0,5).map(r => ({ label: String(r[xK]||'Seg'), value: Math.max(1, numVal(r[vK]) ?? 1) }));
        const tot = segs.reduce((a,s)=>a+Math.max(0,s.value),0)||1;
        const d = document.createElement('div');
        d.innerHTML = '<div style="display:flex;height:12px;gap:2px;border-radius:99px;overflow:hidden;margin:10px 0">' + segs.map((s,i)=>'<div style="width:'+((s.value/tot)*100)+'%;background:'+t.chartPalette[i%t.chartPalette.length]+'"></div>').join('') + '</div><div style="display:flex;flex-wrap:wrap;gap:10px;font-size:11px">' + segs.map((s,i)=>'<span><span style="display:inline-block;width:8px;height:8px;border-radius:99px;background:'+t.chartPalette[i%t.chartPalette.length]+';margin-right:4px"></span>'+esc(s.label)+' <strong>'+Math.round((s.value/tot)*100)+'%</strong></span>').join('') + '</div>';
        card.appendChild(d);
      } else if (pid === 'progress_circle_goal') {
        const r = 34, c = 2 * Math.PI * r;
        const d = document.createElement('div');
        d.style.cssText = 'display:flex;align-items:center;gap:16px;padding-top:6px';
        d.innerHTML = '<svg width="78" height="78" style="transform:rotate(-90deg)"><circle cx="39" cy="39" r="'+r+'" fill="none" stroke="'+t.colors.surfaceMuted+'" stroke-width="7"/><circle cx="39" cy="39" r="'+r+'" fill="none" stroke="'+t.colors.primary+'" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+(c-(pct/100)*c)+'"/></svg><div><div style="font-size:22px;font-weight:700">'+pct+'%</div><div class="card-sub" style="margin:2px 0 0">' + esc(w.comparisonLabel || w.subtitle || '') + '</div></div>';
        card.appendChild(d);
      } else if (pid === 'callout_banner' || pid === 'announcement_banner') {
        const d = document.createElement('div');
        d.style.cssText = 'padding:12px;border-radius:10px;border-left:4px solid '+t.colors.primary+';background:'+t.colors.primarySoft+';font-size:12px;color:'+t.colors.text;
        d.innerHTML = '<strong>'+esc(w.title)+'</strong>'+(w.subtitle?'<div style="margin-top:4px;color:'+t.colors.textSecondary+'">'+esc(w.subtitle)+'</div>':'');
        card.appendChild(d);
      } else {
        const d = document.createElement('div');
        const badgeBg = delta >= 0 ? t.colors.positiveSoft : t.colors.negativeSoft;
        const badgeFg = delta >= 0 ? t.colors.positive : t.colors.negative;
        d.innerHTML = '<div class="kpi-val">' + esc(typeof val === 'number' ? fmt(val, w.format) : val) + '<span class="kpi-delta" style="background:' + badgeBg + ';color:' + badgeFg + '">' + esc(deltaTxt) + '</span></div>' +
          '<div style="height:8px;background:'+t.colors.surfaceMuted+';border-radius:99px;overflow:hidden;margin-top:12px"><div style="height:100%;width:'+pct+'%;background:'+t.colors.primary+'"></div></div>' +
          '<div class="card-sub" style="margin-top:8px">' + esc(w.comparisonLabel || w.subtitle || (rows.length ? rows.length + ' records' : '')) + '</div>';
        card.appendChild(d);
      }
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
