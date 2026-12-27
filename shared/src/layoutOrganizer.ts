import type { GridItem, WidgetSpec, WidgetType } from './schema.js';
import { getTremorBlockMeta } from './tremorCatalog.js';
import { getOfficialTremorBlock } from './tremorOfficialCatalog.js';
import { WIDGET_REGISTRY } from './widgetRegistry.js';

export const GRID_COLS = 12;

export interface LayoutBandCandidate {
  type: WidgetType;
  blockId?: string;
  category?: string;
}

/**
 * Classifies a widget into a clean executive dashboard reading-order band:
 * 0 = Controls / Page Shell Header
 * 1 = Headline KPIs (compact top row)
 * 2 = Primary Hero Charts & Spatial Maps
 * 3 = Secondary Breakdowns, Analytics & Operations
 * 4 = Narrative Insights, Callouts & Banners
 * 5 = Data Tables & Ledgers (full width bottom)
 */
export function getVisualBandRank(widget: LayoutBandCandidate): number {
  if (widget.type === 'tremor_block') {
    const meta = getTremorBlockMeta(widget.blockId);
    const official = meta ? undefined : getOfficialTremorBlock(widget.blockId);
    const cat = widget.category || meta?.category || official?.prismCategory;
    const id = meta?.id || official?.previewBlockId || widget.blockId;

    if (cat === 'Controls' || id === 'page_shell_header') return 0;
    if (id === 'revenue_area_card') return 2;
    if (
      id === 'combo_bar_line_card' ||
      id === 'stacked_area_card' ||
      id === 'grouped_bar_chart' ||
      id === 'multi_line_chart'
    ) {
      return 2;
    }
    if (cat === 'KPIs') return 1;
    if (cat === 'Tables') return 5;
    if (cat === 'Narrative' || cat === 'Layout') return 4;
    return 3;
  }

  switch (widget.type) {
    case 'kpi_card':
      return 1;
    case 'line':
    case 'area':
    case 'bar':
    case 'geo_map':
    case 'floor_plan':
    case 'route_map':
      return 2;
    case 'insight_card':
      return 4;
    case 'data_table':
      return 5;
    default:
      return 3;
  }
}

export function getDefaultWidgetSize(widget: LayoutBandCandidate): {
  w: number;
  h: number;
  minW: number;
  minH: number;
} {
  const reg = WIDGET_REGISTRY[widget.type];
  if (widget.type === 'tremor_block') {
    const meta = getTremorBlockMeta(widget.blockId) ?? getOfficialTremorBlock(widget.blockId);
    if (meta) {
      return {
        w: Math.min(GRID_COLS, Math.max(reg.minW, meta.defaultW)),
        h: Math.max(reg.minH, meta.defaultH),
        minW: reg.minW,
        minH: reg.minH,
      };
    }
  }
  return {
    w: reg.defaultW,
    h: reg.defaultH,
    minW: reg.minW,
    minH: reg.minH,
  };
}

function isHeightCompatible(a: number, b: number): boolean {
  if (Math.abs(a - b) <= 2) return true;
  if (a <= 4 && b <= 4) return true;
  if (a >= 5 && b >= 5) return true;
  return false;
}

/**
 * Proportionally scales a row's widget widths so they sum to exactly GRID_COLS (12)
 * while respecting each item's minW.
 */
function expandRowWidths(row: GridItem[]): number[] {
  if (row.length === 0) return [];
  if (row.length === 1) return [GRID_COLS];

  const minWidths = row.map((item) => Math.max(1, Math.min(GRID_COLS, item.minW ?? 2)));
  const minSum = minWidths.reduce((a, b) => a + b, 0);
  if (minSum >= GRID_COLS) {
    return row.map((item, idx) => Math.min(GRID_COLS, Math.max(minWidths[idx], item.w)));
  }

  const currentWidths = row.map((item) => Math.max(1, item.w));
  const currentSum = currentWidths.reduce((a, b) => a + b, 0);
  if (currentSum === GRID_COLS) {
    return currentWidths;
  }

  const exact = currentWidths.map((w) => (w / currentSum) * GRID_COLS);
  const widths = exact.map((val, idx) => Math.max(minWidths[idx], Math.floor(val)));
  let remaining = GRID_COLS - widths.reduce((a, b) => a + b, 0);

  if (remaining > 0) {
    const order = exact
      .map((val, idx) => ({ idx, frac: val - Math.floor(val), width: widths[idx] }))
      .sort((a, b) => b.frac - a.frac || a.width - b.width || a.idx - b.idx);
    let cursor = 0;
    while (remaining > 0) {
      widths[order[cursor % order.length].idx] += 1;
      remaining -= 1;
      cursor += 1;
    }
  } else if (remaining < 0) {
    const order = widths
      .map((w, idx) => ({ idx, slack: w - minWidths[idx] }))
      .sort((a, b) => b.slack - a.slack || a.idx - b.idx);
    let guard = 0;
    while (remaining < 0 && guard < 24) {
      const candidate = order.find((entry) => widths[entry.idx] > minWidths[entry.idx]);
      if (!candidate) break;
      widths[candidate.idx] -= 1;
      remaining += 1;
      guard += 1;
    }
  }

  return widths;
}

/**
 * Packs an already-ordered list of GridItems into crisp, flush 12-column rows
 * with zero horizontal or vertical gaps, height-compatible neighbors, and aligned row heights.
 */
export function packRowsToFullWidth(orderedItems: GridItem[]): GridItem[] {
  if (orderedItems.length === 0) return [];

  const rows: GridItem[][] = [];
  let currentRow: GridItem[] = [];
  let usedW = 0;

  for (const item of orderedItems) {
    const clampedW = Math.max(1, Math.min(GRID_COLS, Math.round(item.w)));
    const clampedH = Math.max(2, Math.round(item.h));
    const normalized: GridItem = { ...item, w: clampedW, h: clampedH };

    if (currentRow.length === 0) {
      currentRow.push(normalized);
      usedW = clampedW;
      continue;
    }

    const rowHeight = currentRow[0].h;
    const fitsWidth = usedW + clampedW <= GRID_COLS;
    const fitsHeight = isHeightCompatible(rowHeight, clampedH);

    if (fitsWidth && fitsHeight) {
      currentRow.push(normalized);
      usedW += clampedW;
    } else {
      rows.push(currentRow);
      currentRow = [normalized];
      usedW = clampedW;
    }
  }

  if (currentRow.length > 0) {
    rows.push(currentRow);
  }

  const result: GridItem[] = [];
  let cursorY = 0;

  for (const row of rows) {
    const widths = expandRowWidths(row);
    const rowH = row.reduce((max, item) => Math.max(max, item.h), 2);
    let cursorX = 0;

    for (let idx = 0; idx < row.length; idx += 1) {
      const item = row[idx];
      const w = widths[idx];
      result.push({
        ...item,
        x: cursorX,
        y: cursorY,
        w,
        h: rowH,
      });
      cursorX += w;
    }

    cursorY += rowH;
  }

  return result;
}

/**
 * Rebalances consecutive rows inside the same band so we avoid lonely 1-widget orphan rows
 * (for example, 5 KPI cards pack cleanly as 3+2 instead of 4+1, and 3 charts pack as 2+1 or 3-up).
 */
function splitBalancedBandItems(items: GridItem[], band: number): GridItem[] {
  if (band !== 1 || items.length !== 5) return items;
  // 5 KPI cards look balanced as a row of 3 (w=4 each) + a row of 2 (w=6 each)
  return items.map((item, idx) => ({
    ...item,
    w: idx < 3 ? 4 : 6,
  }));
}

/**
 * Organizes a dashboard tab's widgets into clean semantic bands (Controls -> KPIs -> Primary Charts
 * -> Secondary Breakdowns -> Insights -> Data Tables) and packs every row flush to 12 columns.
 */
export function organizeDashboardTab(
  widgets: WidgetSpec[],
  existingLayout: GridItem[] = []
): { widgets: WidgetSpec[]; layout: GridItem[] } {
  if (widgets.length === 0) return { widgets: [], layout: [] };

  const layoutById = new Map(existingLayout.map((l) => [l.i, l]));

  // Stable sort by visual band rank
  const decorated = widgets.map((widget, originalIndex) => ({
    widget,
    originalIndex,
    band: getVisualBandRank({
      type: widget.type,
      blockId: widget.type === 'tremor_block' ? widget.blockId : undefined,
      category: widget.type === 'tremor_block' ? widget.category : undefined,
    }),
  }));
  decorated.sort((a, b) => a.band - b.band || a.originalIndex - b.originalIndex);

  const sortedWidgets = decorated.map((d) => d.widget);

  // Group into 4 clean structural sections:
  // 0 = Controls / header, 1 = KPIs, 2 = Primary/Secondary Charts, Graphics & Insights, 3 = Tables
  const sectionForBand = (band: number) => {
    if (band === 0) return 0;
    if (band === 1) return 1;
    if (band === 5) return 3;
    return 2;
  };

  const sectionGroups = new Map<number, GridItem[]>();
  for (const { widget, band } of decorated) {
    const def = getDefaultWidgetSize({
      type: widget.type,
      blockId: widget.type === 'tremor_block' ? widget.blockId : undefined,
    });
    const hint = layoutById.get(widget.id);

    // Tables always span full width so columns remain readable
    const isFullTable = widget.type === 'data_table';
    const w = isFullTable
      ? GRID_COLS
      : hint
        ? Math.min(GRID_COLS, Math.max(def.minW, Math.round(hint.w)))
        : def.w;
    const h = hint
      ? Math.max(def.minH, Math.min(10, Math.round(hint.h)))
      : def.h;

    const item: GridItem = {
      i: widget.id,
      x: 0,
      y: 0,
      w,
      h,
      minW: def.minW,
      minH: def.minH,
    };

    const section = sectionForBand(band);
    const group = sectionGroups.get(section) ?? [];
    group.push(item);
    sectionGroups.set(section, group);
  }

  const finalLayout: GridItem[] = [];
  let cursorY = 0;

  const sections = Array.from(sectionGroups.keys()).sort((a, b) => a - b);
  for (const section of sections) {
    const balanced = splitBalancedBandItems(sectionGroups.get(section)!, section);
    const packed = packRowsToFullWidth(balanced);
    let sectionMaxY = 0;
    for (const item of packed) {
      finalLayout.push({
        ...item,
        y: item.y + cursorY,
      });
      sectionMaxY = Math.max(sectionMaxY, item.y + item.h);
    }
    cursorY += sectionMaxY;
  }

  return {
    widgets: sortedWidgets,
    layout: finalLayout,
  };
}

function sameWidgetsAndLayout(
  aWidgets: WidgetSpec[],
  aLayout: GridItem[],
  bWidgets: WidgetSpec[],
  bLayout: GridItem[]
): boolean {
  if (aWidgets.length !== bWidgets.length || aLayout.length !== bLayout.length) return false;
  for (let i = 0; i < aWidgets.length; i++) {
    if (aWidgets[i].id !== bWidgets[i].id) return false;
  }
  const mapB = new Map(bLayout.map((item) => [item.i, item]));
  return aLayout.every((a) => {
    const b = mapB.get(a.i);
    return Boolean(b && a.x === b.x && a.y === b.y && a.w === b.w && a.h === b.h);
  });
}

/**
 * Reorganizes templates/widgets on screen into clean semantic 12-column bands.
 * If the tab is already in its default organized executive grid, toggles cleanly
 * to a balanced compact/split 12-column arrangement (so clicking Reorganise always
 * yields a clean, gap-free, responsive result).
 */
export function reorganizeDashboardTab(
  widgets: WidgetSpec[],
  existingLayout: GridItem[] = []
): { widgets: WidgetSpec[]; layout: GridItem[]; mode: 'executive' | 'compact' } {
  if (widgets.length === 0) {
    return { widgets: [], layout: [], mode: 'executive' };
  }

  const primary = organizeDashboardTab(widgets);
  if (!sameWidgetsAndLayout(widgets, existingLayout, primary.widgets, primary.layout)) {
    return {
      widgets: primary.widgets,
      layout: primary.layout,
      mode: 'executive',
    };
  }

  // Already organized in executive bands -> compute balanced alternate 12-col packing
  const layoutMap = new Map(primary.layout.map((l) => [l.i, l]));
  const altItems: GridItem[] = primary.widgets.map((widget) => {
    const base = layoutMap.get(widget.id)!;
    const band = getVisualBandRank({
      type: widget.type,
      blockId: widget.type === 'tremor_block' ? widget.blockId : undefined,
      category: widget.type === 'tremor_block' ? widget.category : undefined,
    });
    const minW = base.minW ?? 2;
    const minH = base.minH ?? 2;

    let nextW = base.w;
    if (band === 2 || band === 3) {
      if (base.w >= 7 && base.w < 12) nextW = 6;
      else if (base.w <= 4 && base.w >= minW) nextW = 6;
      else if (base.w === 6) nextW = 8;
    }

    const nextH =
      band === 1
        ? base.h
        : Math.max(minH, base.h > 4 ? base.h - 1 : base.h);

    return {
      ...base,
      w: Math.min(GRID_COLS, Math.max(minW, nextW)),
      h: nextH,
    };
  });

  const packedAlt = packRowsToFullWidth(altItems);
  return {
    widgets: primary.widgets,
    layout: packedAlt,
    mode: 'compact',
  };
}

