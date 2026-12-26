import {
  DashboardPlanSchema,
  DashboardSpecSchema,
  DashboardTabSchema,
  RefineResponseSchema,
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
  return trimmed;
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
    const parsed = JSON.parse(extractJsonString(raw));
    const validated = DashboardPlanSchema.safeParse(parsed);
    if (!validated.success) {
      return { ok: false, error: validated.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') };
    }
    return { ok: true, data: validated.data };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Invalid JSON output' };
  }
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
    const parsed = JSON.parse(extractJsonString(raw)) as Record<string, unknown>;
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
    const parsed = JSON.parse(extractJsonString(raw)) as Record<string, unknown>;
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
    const parsed = JSON.parse(extractJsonString(raw)) as Record<string, unknown>;
    const hydrated: Record<string, unknown> = {
      id: typeof parsed.id === 'string' && parsed.id ? parsed.id : planTab.id,
      label: typeof parsed.label === 'string' && parsed.label ? parsed.label : planTab.label,
      icon: typeof parsed.icon === 'string' && parsed.icon ? parsed.icon : planTab.icon,
      description: typeof parsed.description === 'string' ? parsed.description : planTab.purpose,
      layout: Array.isArray(parsed.layout) ? parsed.layout : [],
      widgets: Array.isArray(parsed.widgets) ? parsed.widgets : [],
    };
    const validated = DashboardTabSchema.safeParse(hydrated);
    if (!validated.success) {
      return { ok: false, error: validated.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') };
    }
    return {
      ok: true,
      data: {
        ...validated.data,
        layout: repairTabLayout(validated.data.widgets, validated.data.layout),
      },
    };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Invalid JSON output' };
  }
}
