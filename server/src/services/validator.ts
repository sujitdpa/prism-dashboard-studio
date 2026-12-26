import {
  DashboardPlanSchema,
  DashboardSpecSchema,
  RefineResponseSchema,
  WIDGET_REGISTRY,
  type DashboardPlan,
  type DashboardSpec,
  type GridItem,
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
  raw: string
): { ok: true; data: DashboardSpec } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(extractJsonString(raw));
    const validated = DashboardSpecSchema.safeParse(parsed);
    if (!validated.success) {
      return { ok: false, error: validated.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') };
    }
    return { ok: true, data: sanitizeDashboardSpec(validated.data) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Invalid JSON output' };
  }
}

export function parseAndValidateRefine(
  raw: string
): { ok: true; data: RefineResponse } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(extractJsonString(raw));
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
