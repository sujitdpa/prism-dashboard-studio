import {
  DashboardPlanSchema,
  DashboardSpecSchema,
  DashboardTabSchema,
  getTremorBlockMeta,
  organizeDashboardTab,
  RefineResponseSchema,
  resolveTremorBlockId,
  WIDGET_REGISTRY,
  type DashboardPlan,
  type DashboardSpec,
  type DashboardTab,
  type GridItem,
  type PlanTab,
  type RefineResponse,
  type WidgetSpec,
} from '../../../shared/src/index.js';

export function extractJsonString(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) return fenced[1].trim();
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  if (firstBrace !== -1) {
    return trimmed.slice(firstBrace);
  }
  return trimmed;
}

function repairJsonString(input: string): string {
  // Replace smart double quotes outside normal escaping
  let s = input.replace(/[\u201C\u201D]/g, '"').replace(/[\u2018\u2019]/g, "'");

  // Single-pass state machine: strip comments outside strings, escape raw control chars inside strings
  let out = '';
  let inString = false;
  let escape = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const next = s[i + 1];

    if (inString) {
      if (escape) {
        out += ch;
        escape = false;
        continue;
      }
      if (ch === '\\') {
        out += ch;
        escape = true;
        continue;
      }
      if (ch === '"') {
        out += ch;
        inString = false;
        continue;
      }
      if (ch === '\n') {
        out += '\\n';
        continue;
      }
      if (ch === '\r') {
        out += '\\r';
        continue;
      }
      if (ch === '\t') {
        out += '\\t';
        continue;
      }
      out += ch;
      continue;
    }

    // Outside string: strip // and /* */ comments
    if (ch === '/' && next === '/') {
      while (i < s.length && s[i] !== '\n') i++;
      out += '\n';
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) i++;
      i++;
      continue;
    }
    if (ch === '"') {
      inString = true;
    }
    out += ch;
  }

  // Quote simple unquoted object keys and strip trailing commas ONLY outside strings
  let safe = '';
  inString = false;
  escape = false;
  for (let i = 0; i < out.length; i++) {
    const ch = out[i];
    if (inString) {
      safe += ch;
      if (escape) {
        escape = false;
      } else if (ch === '\\') {
        escape = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
      safe += ch;
      continue;
    }
    // Quote bare identifier keys immediately after { or ,
    if (ch === '{' || ch === ',') {
      safe += ch;
      const rest = out.slice(i + 1);
      const keyMatch = rest.match(/^(\s*)([A-Za-z_][A-Za-z0-9_]*)(\s*:)/);
      if (keyMatch) {
        safe += `${keyMatch[1]}"${keyMatch[2]}"${keyMatch[3]}`;
        i += keyMatch[0].length;
        continue;
      }
      // Drop trailing comma before } or ]
      if (ch === ',') {
        const closeMatch = rest.match(/^\s*([}\]])/);
        if (closeMatch) {
          safe = safe.slice(0, -1);
        }
      }
      continue;
    }
    safe += ch;
  }
  out = safe;

  // If still truncated (unclosed string / brackets / braces), close safely
  const stack: string[] = [];
  inString = false;
  escape = false;
  for (let i = 0; i < out.length; i++) {
    const ch = out[i];
    if (inString) {
      if (escape) {
        escape = false;
      } else if (ch === '\\') {
        escape = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === '{') stack.push('}');
    else if (ch === '[') stack.push(']');
    else if ((ch === '}' || ch === ']') && stack.length > 0 && stack[stack.length - 1] === ch) {
      stack.pop();
    }
  }
  if (inString) out += '"';
  if (stack.length > 0) {
    // Drop dangling trailing comma or lone key before closing
    out = out.replace(/,\s*"[^"]*"\s*:\s*$/, '');
    out = out.replace(/,\s*$/, '');
    while (stack.length > 0) {
      out = out.replace(/,\s*$/, '');
      out += stack.pop();
    }
  }

  return out;
}

export function parseJsonLenient(raw: string): unknown {
  const extracted = extractJsonString(raw);
  try {
    return JSON.parse(extracted);
  } catch {
    return JSON.parse(repairJsonString(extracted));
  }
}

export function repairTabLayout(widgets: WidgetSpec[], existing: GridItem[]): GridItem[] {
  const byId = new Map(existing.map((item) => [item.i, item]));
  const result: GridItem[] = [];
  let cursorX = 0;
  let cursorY = 0;
  let rowMaxH = 0;

  for (const w of widgets) {
    const meta = WIDGET_REGISTRY[w.type];
    const existingItem = byId.get(w.id);
    if (existingItem) {
      const width = Math.min(12, Math.max(meta.minW, existingItem.w));
      const x = Math.min(12 - width, Math.max(0, existingItem.x));
      result.push({
        i: w.id,
        x,
        y: Math.max(0, existingItem.y),
        w: width,
        h: Math.max(meta.minH, existingItem.h),
        minW: meta.minW,
        minH: meta.minH,
      });
      continue;
    }

    const width = meta.defaultW;
    const height = meta.defaultH;
    if (cursorX + width > 12) {
      cursorX = 0;
      cursorY += rowMaxH;
      rowMaxH = 0;
    }
    result.push({
      i: w.id,
      x: cursorX,
      y: cursorY,
      w: width,
      h: height,
      minW: meta.minW,
      minH: meta.minH,
    });
    cursorX += width;
    rowMaxH = Math.max(rowMaxH, height);
  }

  return result;
}

export function sanitizeDashboardSpec(spec: DashboardSpec): DashboardSpec {
  return {
    ...spec,
    tabs: spec.tabs.map((tab) => ({
      ...tab,
      layout: repairTabLayout(tab.widgets, tab.layout),
    })),
  };
}

export function parseAndValidatePlan(raw: string): { ok: true; data: DashboardPlan } | { ok: false; error: string } {
  try {
    const parsed = parseJsonLenient(raw);
    const validated = DashboardPlanSchema.safeParse(parsed);
    if (!validated.success) {
      return { ok: false, error: validated.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') };
    }
    const normalizedPlan: DashboardPlan = {
      ...validated.data,
      tabs: validated.data.tabs.map((tab) => ({
        ...tab,
        widgets: tab.widgets.map((pw) => {
          if (pw.type === 'tremor_block') {
            const resolvedId = resolveTremorBlockId(pw.blockId, pw.title) ?? 'kpi_goal_card';
            return {
              ...pw,
              blockId: resolvedId,
              selectionMode: 'tremor_default' as const,
            };
          }
          return {
            ...pw,
            selectionMode: pw.selectionMode ?? 'prism_fallback',
          };
        }),
      })),
    };
    return { ok: true, data: normalizedPlan };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Invalid JSON output' };
  }
}

function parseLooseNumber(val: unknown): number | undefined {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val !== 'string') return undefined;
  const cleaned = val.replace(/[,$%\s]+/g, '');
  const match = cleaned.match(/[+-]?\d+(?:\.\d+)?/);
  if (!match) return undefined;
  const n = Number(match[0]);
  return Number.isFinite(n) ? n : undefined;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function normalizeRawWidget(raw: unknown, idx: number): Record<string, unknown> {
  const w: Record<string, unknown> =
    raw && typeof raw === 'object' ? { ...(raw as Record<string, unknown>) } : {};

  if (typeof w.id !== 'string' || !w.id.trim()) w.id = `w_gen_${idx}`;
  if (typeof w.title !== 'string' || !w.title.trim()) w.title = `Widget ${idx + 1}`;
  if (typeof w.type !== 'string' || !(w.type in WIDGET_REGISTRY)) w.type = 'bar';

  // Common LLM alias: "data" -> "inlineData"
  if (!Array.isArray(w.inlineData) && Array.isArray(w.data)) {
    w.inlineData = w.data;
  }

  // Coerce known enum typos gracefully
  const validFormats = new Set(['number', 'currency', 'percent', 'compact', 'duration', 'integer']);
  if (typeof w.format === 'string' && !validFormats.has(w.format)) {
    delete w.format;
  }

  switch (w.type) {
    case 'kpi_card': {
      if (w.value === undefined || w.value === null) w.value = 0;
      if (typeof w.delta === 'string') {
        if (!w.deltaLabel) w.deltaLabel = w.delta;
        const parsedDelta = parseLooseNumber(w.delta);
        if (parsedDelta !== undefined) w.delta = parsedDelta;
        else delete w.delta;
      } else if (w.delta !== undefined && typeof w.delta !== 'number') {
        delete w.delta;
      }
      if (typeof w.target === 'string') {
        const t = parseLooseNumber(w.target);
        if (t !== undefined) w.target = t;
        else delete w.target;
      }
      if (Array.isArray(w.sparkline)) {
        const nums = w.sparkline
          .map((x) => parseLooseNumber(x))
          .filter((x): x is number => x !== undefined);
        w.sparkline = nums.length ? nums : undefined;
      }
      if (!['up', 'down', 'neutral'].includes(String(w.deltaDirection))) {
        const d = typeof w.delta === 'number' ? w.delta : 0;
        w.deltaDirection = d > 0 ? 'up' : d < 0 ? 'down' : 'neutral';
      }
      if (!['up', 'down'].includes(String(w.goodDirection))) w.goodDirection = 'up';
      if (!['positive', 'warning', 'negative', 'neutral'].includes(String(w.status))) {
        w.status = 'neutral';
      }
      break;
    }

    case 'radar': {
      const hasIndicators = Array.isArray(w.indicators) && w.indicators.length > 0;
      const hasSeries = Array.isArray(w.series) && w.series.length > 0;
      if ((!hasIndicators || !hasSeries) && Array.isArray(w.inlineData) && w.inlineData.length > 0) {
        const rows = w.inlineData.filter((r): r is Record<string, unknown> => Boolean(r && typeof r === 'object'));
        if (rows.length > 0) {
          const sample = rows[0];
          const labelKey =
            Object.keys(sample).find((k) => typeof sample[k] === 'string') || Object.keys(sample)[0];
          const numKeys = Object.keys(sample).filter(
            (k) => k !== labelKey && parseLooseNumber(sample[k]) !== undefined
          );
          if (numKeys.length > 0) {
            const allNums = rows.flatMap((r) => numKeys.map((k) => parseLooseNumber(r[k]) ?? 0));
            const maxVal = Math.max(100, ...allNums);
            w.indicators = rows.map((r) => ({
              name: String(r[labelKey] ?? 'Metric'),
              max: maxVal,
            }));
            w.series = numKeys.map((k) => ({
              name: k,
              values: rows.map((r) => parseLooseNumber(r[k]) ?? 0),
            }));
          }
        }
      }
      if (!Array.isArray(w.indicators) || w.indicators.length === 0) {
        w.indicators = [
          { name: 'Performance', max: 100 },
          { name: 'Quality', max: 100 },
          { name: 'Efficiency', max: 100 },
          { name: 'Velocity', max: 100 },
        ];
      } else {
        w.indicators = (w.indicators as unknown[]).map((ind, i) => {
          const o = ind && typeof ind === 'object' ? (ind as Record<string, unknown>) : {};
          return {
            name: String(o.name ?? o.label ?? `Axis ${i + 1}`),
            max: parseLooseNumber(o.max) ?? 100,
          };
        });
      }
      const indLen = (w.indicators as unknown[]).length;
      if (!Array.isArray(w.series) || w.series.length === 0) {
        w.series = [{ name: 'Current', values: Array.from({ length: indLen }, () => 78) }];
      } else {
        w.series = (w.series as unknown[]).map((s, si) => {
          const o = s && typeof s === 'object' ? (s as Record<string, unknown>) : {};
          const rawVals = Array.isArray(o.values) ? o.values : Array.isArray(o.data) ? o.data : [];
          const vals = Array.from({ length: indLen }, (_, i) => parseLooseNumber(rawVals[i]) ?? 70);
          return {
            name: String(o.name ?? o.label ?? `Series ${si + 1}`),
            values: vals,
          };
        });
      }
      break;
    }

    case 'gauge': {
      w.value = parseLooseNumber(w.value) ?? 75;
      w.min = parseLooseNumber(w.min) ?? 0;
      w.max = parseLooseNumber(w.max) ?? 100;
      if (w.target !== undefined) {
        const t = parseLooseNumber(w.target);
        if (t !== undefined) w.target = t;
        else delete w.target;
      }
      break;
    }

    case 'line':
    case 'area':
    case 'bar':
    case 'horizontal_bar': {
      if (typeof w.xKey !== 'string' || !w.xKey) w.xKey = 'label';
      if (!Array.isArray(w.series) || w.series.length === 0) {
        const rows = Array.isArray(w.inlineData) ? (w.inlineData as Record<string, unknown>[]) : [];
        const sample = rows[0] || {};
        const fallbackKey = Object.keys(sample).find((k) => k !== w.xKey && parseLooseNumber(sample[k]) !== undefined) || 'value';
        w.series = [{ key: fallbackKey, label: String(w.title || 'Value') }];
      }
      break;
    }

    case 'donut':
    case 'pie':
    case 'funnel': {
      if (typeof w.nameKey !== 'string' || !w.nameKey) w.nameKey = 'name';
      if (typeof w.valueKey !== 'string' || !w.valueKey) w.valueKey = 'value';
      break;
    }

    case 'floor_plan': {
      if (Array.isArray(w.zones)) {
        w.zones = (w.zones as Record<string, unknown>[]).map((z, i) => ({
          ...z,
          id: typeof z.id === 'string' && z.id ? z.id : `z_${i}`,
          label: String(z.label ?? `Zone ${i + 1}`),
          x: parseLooseNumber(z.x) ?? (i % 3) * 32 + 4,
          y: parseLooseNumber(z.y) ?? Math.floor(i / 3) * 28 + 4,
          w: parseLooseNumber(z.w) ?? 28,
          h: parseLooseNumber(z.h) ?? 22,
          utilization: clamp(parseLooseNumber(z.utilization) ?? 72, 0, 100),
          metric: String(z.metric ?? 'Active'),
          status: ['optimal', 'healthy', 'watch', 'critical'].includes(String(z.status)) ? z.status : 'healthy',
        }));
      }
      break;
    }

    case 'route_map': {
      if (Array.isArray(w.hubs)) {
        w.hubs = (w.hubs as Record<string, unknown>[]).map((h, i) => ({
          ...h,
          id: typeof h.id === 'string' && h.id ? h.id : `h_${i}`,
          label: String(h.label ?? `Hub ${i + 1}`),
          code: String(h.code ?? `H${i + 1}`),
          x: clamp(parseLooseNumber(h.x) ?? 15 + i * 20, 0, 100),
          y: clamp(parseLooseNumber(h.y) ?? 50, 0, 100),
          volume: parseLooseNumber(h.volume) ?? 60,
          status: ['optimal', 'healthy', 'watch', 'critical'].includes(String(h.status)) ? h.status : 'healthy',
        }));
      }
      break;
    }

    case 'timeline_roadmap': {
      if (w.todayPct !== undefined) {
        const tp = parseLooseNumber(w.todayPct);
        w.todayPct = tp !== undefined ? clamp(tp, 0, 100) : undefined;
      }
      if (Array.isArray(w.phases)) {
        w.phases = (w.phases as Record<string, unknown>[]).map((ph, i) => ({
          ...ph,
          id: typeof ph.id === 'string' && ph.id ? ph.id : `p_${i}`,
          label: String(ph.label ?? `Phase ${i + 1}`),
          startPct: clamp(parseLooseNumber(ph.startPct) ?? i * 20, 0, 100),
          endPct: clamp(parseLooseNumber(ph.endPct) ?? Math.min(100, i * 20 + 35), 0, 100),
          progress: clamp(parseLooseNumber(ph.progress) ?? 50, 0, 100),
          status: ['complete', 'on_track', 'at_risk', 'upcoming'].includes(String(ph.status)) ? ph.status : 'on_track',
        }));
      }
      break;
    }

    case 'allocation_grid': {
      if (Array.isArray(w.segments)) {
        w.segments = (w.segments as Record<string, unknown>[]).map((s, i) => ({
          ...s,
          label: String(s.label ?? `Segment ${i + 1}`),
          value: parseLooseNumber(s.value) ?? 25,
          ...(s.percent !== undefined ? { percent: parseLooseNumber(s.percent) } : {}),
        }));
      }
      break;
    }

    case 'tremor_block': {
      const resolvedId =
        resolveTremorBlockId(
          typeof w.blockId === 'string' ? w.blockId : undefined,
          typeof w.title === 'string' ? w.title : undefined
        ) ?? 'kpi_goal_card';
      const meta = getTremorBlockMeta(resolvedId);
      w.blockId = resolvedId;
      if (!w.category && meta) {
        w.category = meta.category;
      }
      if ((typeof w.subtitle !== 'string' || !w.subtitle.trim()) && meta) {
        w.subtitle = meta.bestFor;
      }
      if (typeof w.delta === 'string') {
        if (!w.deltaLabel) w.deltaLabel = w.delta;
        const parsedDelta = parseLooseNumber(w.delta);
        if (parsedDelta !== undefined) w.delta = parsedDelta;
        else delete w.delta;
      } else if (w.delta !== undefined && typeof w.delta !== 'number') {
        delete w.delta;
      }
      if (typeof w.target === 'string') {
        const t = parseLooseNumber(w.target);
        if (t !== undefined) w.target = t;
        else delete w.target;
      } else if (w.target !== undefined && typeof w.target !== 'number') {
        delete w.target;
      }
      if (Array.isArray(w.sparkline)) {
        const nums = w.sparkline
          .map((x) => parseLooseNumber(x))
          .filter((x): x is number => x !== undefined);
        w.sparkline = nums.length ? nums : undefined;
      }
      if (Array.isArray(w.segments)) {
        const segs = (w.segments as unknown[])
          .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
          .map((s, i) => ({
            label: String(s.label ?? `Segment ${i + 1}`),
            value: parseLooseNumber(s.value) ?? 0,
            ...(typeof s.color === 'string' ? { color: s.color } : {}),
          }));
        w.segments = segs.length ? segs : undefined;
      }
      if (Array.isArray(w.columns)) {
        const cols = (w.columns as unknown[])
          .filter((c): c is Record<string, unknown> => Boolean(c && typeof c === 'object'))
          .map((c) => ({
            key: String(c.key ?? ''),
            label: String(c.label ?? c.key ?? ''),
            ...(typeof c.format === 'string' && validFormats.has(c.format) ? { format: c.format } : {}),
            ...(c.align === 'left' || c.align === 'right' || c.align === 'center' ? { align: c.align } : {}),
            sortable: typeof c.sortable === 'boolean' ? c.sortable : true,
            ...(typeof c.badge === 'boolean' ? { badge: c.badge } : {}),
          }))
          .filter((c) => c.key.length > 0);
        w.columns = cols.length ? cols : undefined;
      }
      if (Array.isArray(w.series)) {
        const ser = (w.series as unknown[])
          .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
          .map((s) => ({
            key: String(s.key ?? ''),
            label: String(s.label ?? s.key ?? ''),
            ...(typeof s.color === 'string' ? { color: s.color } : {}),
            ...(s.type === 'line' || s.type === 'bar' || s.type === 'area' ? { type: s.type } : {}),
          }))
          .filter((s) => s.key.length > 0);
        w.series = ser.length ? ser : undefined;
      }
      break;
    }
  }

  return w;
}

function normalizeRawTab(tab: Record<string, unknown>): Record<string, unknown> {
  return {
    ...tab,
    widgets: Array.isArray(tab.widgets)
      ? tab.widgets.map((w, idx) => normalizeRawWidget(w, idx))
      : [],
  };
}

export function parseAndValidateDashboard(
  raw: string,
  defaults?: {
    brief?: DashboardSpec['brief'];
    dataSource?: DashboardSpec['dataSource'];
    model?: string;
  }
): { ok: true; data: DashboardSpec } | { ok: false; error: string } {
  try {
    const parsed = parseJsonLenient(raw) as Record<string, unknown>;
    const now = new Date().toISOString();
    const hydrated: Record<string, unknown> = {
      schemaVersion: '1.0',
      id: typeof parsed.id === 'string' && parsed.id ? parsed.id : `dash_${Date.now().toString(36)}`,
      createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : now,
      updatedAt: now,
      generatedBy: 'gemini',
      ...(defaults?.brief && !parsed.brief ? { brief: defaults.brief } : {}),
      ...(defaults?.dataSource && !parsed.dataSource ? { dataSource: defaults.dataSource } : {}),
      ...(defaults?.model ? { model: defaults.model } : {}),
      ...parsed,
      tabs: Array.isArray(parsed.tabs)
        ? parsed.tabs.map((t) =>
            t && typeof t === 'object' ? normalizeRawTab(t as Record<string, unknown>) : t
          )
        : parsed.tabs,
    };
    const validated = DashboardSpecSchema.safeParse(hydrated);
    if (!validated.success) {
      return { ok: false, error: validated.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') };
    }
    return { ok: true, data: sanitizeDashboardSpec(validated.data) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Invalid JSON output' };
  }
}

export function parseAndValidateRefine(
  raw: string,
  fallbackDashboard?: DashboardSpec
): { ok: true; data: RefineResponse } | { ok: false; error: string } {
  try {
    const parsed = parseJsonLenient(raw) as Record<string, unknown>;
    if (parsed.dashboard && typeof parsed.dashboard === 'object' && fallbackDashboard) {
      const d = parsed.dashboard as Record<string, unknown>;
      parsed.dashboard = {
        schemaVersion: '1.0',
        id: fallbackDashboard.id,
        createdAt: fallbackDashboard.createdAt,
        updatedAt: new Date().toISOString(),
        brief: fallbackDashboard.brief,
        dataSource: fallbackDashboard.dataSource,
        generatedBy: 'gemini',
        ...d,
        tabs: Array.isArray(d.tabs)
          ? d.tabs.map((t) =>
              t && typeof t === 'object' ? normalizeRawTab(t as Record<string, unknown>) : t
            )
          : d.tabs,
      };
    }
    if (!parsed.source) parsed.source = 'gemini';
    const validated = RefineResponseSchema.safeParse(parsed);
    if (!validated.success) {
      return { ok: false, error: validated.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') };
    }
    return {
      ok: true,
      data: {
        ...validated.data,
        dashboard: sanitizeDashboardSpec(validated.data.dashboard),
      },
    };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Invalid JSON output' };
  }
}

export function parseAndValidateTab(
  raw: string,
  planTab: PlanTab
): { ok: true; data: DashboardTab } | { ok: false; error: string } {
  try {
    const parsed = parseJsonLenient(raw) as Record<string, unknown>;
    const plannedById = new Map(planTab.widgets.map((pw) => [pw.id, pw]));
    const rawWidgets = Array.isArray(parsed.widgets) ? parsed.widgets : [];
    const reconciledWidgets = rawWidgets.map((rw) => {
      if (!rw || typeof rw !== 'object') return rw;
      const obj = rw as Record<string, unknown>;
      const planned = typeof obj.id === 'string' ? plannedById.get(obj.id) : undefined;
      const resolvedSubtitle =
        typeof obj.subtitle === 'string' && obj.subtitle.trim()
          ? obj.subtitle.trim()
          : planned?.rationale?.trim() || undefined;
      if (planned && planned.type === 'tremor_block' && planned.blockId) {
        const meta = getTremorBlockMeta(planned.blockId);
        return {
          ...obj,
          id: planned.id,
          type: 'tremor_block',
          title: typeof obj.title === 'string' && obj.title.trim() ? obj.title : planned.title,
          subtitle: resolvedSubtitle || meta?.bestFor || meta?.description,
          blockId: meta ? meta.id : resolveTremorBlockId(planned.blockId, planned.title) ?? 'kpi_goal_card',
          category: meta?.category,
        };
      }
      return {
        ...obj,
        ...(resolvedSubtitle ? { subtitle: resolvedSubtitle } : {}),
      };
    });
    const hydrated: Record<string, unknown> = normalizeRawTab({
      id: typeof parsed.id === 'string' && parsed.id ? parsed.id : planTab.id,
      label: typeof parsed.label === 'string' && parsed.label ? parsed.label : planTab.label,
      icon: typeof parsed.icon === 'string' && parsed.icon ? parsed.icon : planTab.icon,
      description:
        typeof parsed.description === 'string' && parsed.description.trim()
          ? parsed.description.trim()
          : planTab.purpose,
      layout: Array.isArray(parsed.layout) ? parsed.layout : [],
      widgets: reconciledWidgets,
    });
    const validated = DashboardTabSchema.safeParse(hydrated);
    if (!validated.success) {
      return { ok: false, error: validated.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') };
    }
    const organized = organizeDashboardTab(
      validated.data.widgets,
      repairTabLayout(validated.data.widgets, validated.data.layout)
    );
    return {
      ok: true,
      data: {
        ...validated.data,
        widgets: organized.widgets,
        layout: organized.layout,
      },
    };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Invalid JSON output' };
  }
}
