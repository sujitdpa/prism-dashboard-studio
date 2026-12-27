import type { GridItem, WidgetSpec } from '@shared/index.js';

const GRID_COLS = 12;

function defaultSizeForWidget(widget: WidgetSpec): { w: number; h: number; minW: number; minH: number } {
  switch (widget.type) {
    case 'kpi_card':
      return { w: 3, h: 3, minW: 2, minH: 2 };
    case 'data_table':
      return { w: 12, h: 6, minW: 4, minH: 4 };
    case 'insight_card':
      return { w: 4, h: 5, minW: 3, minH: 3 };
    case 'geo_map':
    case 'floor_plan':
    case 'route_map':
    case 'pipeline_flow':
    case 'timeline_roadmap':
    case 'status_matrix':
    case 'allocation_grid':
      return { w: 6, h: 6, minW: 4, minH: 4 };
    case 'tremor_block':
      return { w: 6, h: 4, minW: 3, minH: 3 };
    default:
      return { w: 6, h: 6, minW: 3, minH: 3 };
  }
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
 * Reorganizes remaining widgets after deletion to eliminate horizontal and vertical gaps.
 * Preserves visual reading order (top-to-bottom, left-to-right), keeps height-compatible
 * neighbors together, expands each row to fill all 12 columns, and aligns heights within
 * each row so cards form flush, balanced rows.
 */
export function reflowLayoutAfterDelete(
  widgets: WidgetSpec[],
  layout: GridItem[]
): GridItem[] {
  if (widgets.length === 0) return [];

  const widgetIds = new Set(widgets.map((w) => w.id));
  const layoutById = new Map<string, GridItem>();
  for (const item of layout) {
    if (widgetIds.has(item.i)) {
      layoutById.set(item.i, item);
    }
  }

  const normalized: GridItem[] = widgets.map((widget, index) => {
    const existing = layoutById.get(widget.id);
    if (existing) {
      return {
        ...existing,
        w: Math.max(1, Math.min(GRID_COLS, Math.round(existing.w))),
        h: Math.max(2, Math.round(existing.h)),
      };
    }
    const def = defaultSizeForWidget(widget);
    return {
      i: widget.id,
      x: 0,
      y: 1000 + index * def.h,
      w: def.w,
      h: def.h,
      minW: def.minW,
      minH: def.minH,
    };
  });

  normalized.sort((a, b) => a.y - b.y || a.x - b.x);

  const rows: GridItem[][] = [];
  let currentRow: GridItem[] = [];
  let usedW = 0;

  for (const item of normalized) {
    if (currentRow.length === 0) {
      currentRow.push(item);
      usedW = item.w;
      continue;
    }

    const rowHeight = currentRow[0].h;
    const fitsWidth = usedW + item.w <= GRID_COLS;
    const fitsHeight = isHeightCompatible(rowHeight, item.h);

    if (fitsWidth && fitsHeight) {
      currentRow.push(item);
      usedW += item.w;
    } else {
      rows.push(currentRow);
      currentRow = [item];
      usedW = item.w;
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
