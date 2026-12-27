import {
  getDefaultWidgetSize,
  GRID_COLS,
  packRowsToFullWidth,
  type GridItem,
  type WidgetSpec,
} from '@shared/index.js';

/**
 * Reorganizes remaining widgets after deletion to eliminate horizontal and vertical gaps.
 * Preserves the user's current visual reading order (top-to-bottom, left-to-right),
 * keeps height-compatible neighbors together, expands each row to fill all 12 columns,
 * and aligns heights within each row so cards form flush, balanced rows.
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
    const def = getDefaultWidgetSize({
      type: widget.type,
      blockId: widget.type === 'tremor_block' ? widget.blockId : undefined,
    });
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
  return packRowsToFullWidth(normalized);
}
