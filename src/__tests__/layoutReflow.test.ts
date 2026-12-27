import { describe, expect, it } from 'vitest';
import { organizeDashboardTab, reorganizeDashboardTab, type GridItem, type WidgetSpec } from '@shared/index.js';
import { reflowLayoutAfterDelete } from '../lib/layoutReflow.js';

function makeKpi(id: string): WidgetSpec {
  return {
    id,
    type: 'kpi_card',
    title: id,
    value: 100,
    format: 'integer',
    status: 'positive',
    deltaDirection: 'up',
    goodDirection: 'up',
  };
}

function makeBar(id: string): WidgetSpec {
  return {
    id,
    type: 'bar',
    title: id,
    xKey: 'label',
    series: [{ key: 'value', label: 'Value' }],
    format: 'integer',
    inlineData: [{ label: 'A', value: 10 }],
  };
}

function makeTable(id: string): WidgetSpec {
  return {
    id,
    type: 'data_table',
    title: id,
    columns: [{ key: 'name', label: 'Name', sortable: true, align: 'left', badge: false }],
    inlineData: [{ name: 'Alpha' }],
    pageSize: 8,
    searchable: true,
  };
}

function assertRowsFillFullWidth(layout: GridItem[]) {
  const byY = new Map<number, GridItem[]>();
  for (const item of layout) {
    const row = byY.get(item.y) ?? [];
    row.push(item);
    byY.set(item.y, row);
  }
  const ys = Array.from(byY.keys()).sort((a, b) => a - b);
  let expectedY = 0;
  for (const y of ys) {
    expect(y).toBe(expectedY);
    const row = byY.get(y)!.sort((a, b) => a.x - b.x);
    let cursorX = 0;
    const rowH = row[0].h;
    for (const item of row) {
      expect(item.x).toBe(cursorX);
      expect(item.h).toBe(rowH);
      cursorX += item.w;
    }
    expect(cursorX).toBe(12);
    expectedY += rowH;
  }
}

describe('reflowLayoutAfterDelete', () => {
  it('expands 3 remaining KPIs evenly to 4+4+4 without pulling tall charts up', () => {
    const widgets = [makeKpi('k1'), makeKpi('k3'), makeKpi('k4'), makeBar('c1'), makeBar('c2')];
    const layout: GridItem[] = [
      { i: 'k1', x: 0, y: 0, w: 3, h: 3, minW: 2, minH: 2 },
      { i: 'k3', x: 6, y: 0, w: 3, h: 3, minW: 2, minH: 2 },
      { i: 'k4', x: 9, y: 0, w: 3, h: 3, minW: 2, minH: 2 },
      { i: 'c1', x: 0, y: 3, w: 6, h: 6, minW: 3, minH: 3 },
      { i: 'c2', x: 6, y: 3, w: 6, h: 6, minW: 3, minH: 3 },
    ];

    const result = reflowLayoutAfterDelete(widgets, layout);
    assertRowsFillFullWidth(result);
    expect(result.filter((r) => r.y === 0).map((r) => r.w)).toEqual([4, 4, 4]);
    expect(result.filter((r) => r.y === 3).map((r) => r.w)).toEqual([6, 6]);
  });

  it('keeps height-incompatible tall charts on the next row when 2 KPIs remain', () => {
    const widgets = [makeKpi('k1'), makeKpi('k4'), makeBar('c1'), makeBar('c2')];
    const layout: GridItem[] = [
      { i: 'k1', x: 0, y: 0, w: 3, h: 3, minW: 2, minH: 2 },
      { i: 'k4', x: 9, y: 0, w: 3, h: 3, minW: 2, minH: 2 },
      { i: 'c1', x: 0, y: 3, w: 6, h: 6, minW: 3, minH: 3 },
      { i: 'c2', x: 6, y: 3, w: 6, h: 6, minW: 3, minH: 3 },
    ];

    const result = reflowLayoutAfterDelete(widgets, layout);
    assertRowsFillFullWidth(result);
    expect(result.filter((r) => r.y === 0).map((r) => r.w)).toEqual([6, 6]);
    expect(result.filter((r) => r.y === 3).map((r) => r.w)).toEqual([6, 6]);
  });

  it('pulls compatible charts up and expands an orphaned chart to full width', () => {
    const widgets = [makeBar('c2'), makeBar('c3'), makeBar('c4'), makeTable('t1')];
    const layout: GridItem[] = [
      { i: 'c2', x: 6, y: 0, w: 6, h: 6, minW: 3, minH: 3 },
      { i: 'c3', x: 0, y: 6, w: 6, h: 6, minW: 3, minH: 3 },
      { i: 'c4', x: 6, y: 6, w: 6, h: 6, minW: 3, minH: 3 },
      { i: 't1', x: 0, y: 12, w: 12, h: 6, minW: 4, minH: 4 },
    ];

    const result = reflowLayoutAfterDelete(widgets, layout);
    assertRowsFillFullWidth(result);
    expect(result.filter((r) => r.y === 0).map((r) => r.i)).toEqual(['c2', 'c3']);
    expect(result.find((r) => r.i === 'c4')).toMatchObject({ x: 0, y: 6, w: 12, h: 6 });
    expect(result.find((r) => r.i === 't1')).toMatchObject({ x: 0, y: 12, w: 12, h: 6 });
  });

  it('expands 2 remaining thirds (4+4) to 6+6', () => {
    const widgets = [makeBar('a'), makeBar('c')];
    const layout: GridItem[] = [
      { i: 'a', x: 0, y: 0, w: 4, h: 5, minW: 3, minH: 3 },
      { i: 'c', x: 8, y: 0, w: 4, h: 5, minW: 3, minH: 3 },
    ];

    const result = reflowLayoutAfterDelete(widgets, layout);
    assertRowsFillFullWidth(result);
    expect(result.map((r) => r.w)).toEqual([6, 6]);
  });

  it('expands a single remaining widget to full 12-column width at (0, 0)', () => {
    const widgets = [makeBar('only')];
    const layout: GridItem[] = [{ i: 'only', x: 4, y: 8, w: 4, h: 5, minW: 3, minH: 3 }];

    const result = reflowLayoutAfterDelete(widgets, layout);
    expect(result).toEqual([{ i: 'only', x: 0, y: 0, w: 12, h: 5, minW: 3, minH: 3 }]);
  });

  it('returns empty array when no widgets remain', () => {
    expect(reflowLayoutAfterDelete([], [])).toEqual([]);
  });
});

describe('organizeDashboardTab', () => {
  it('orders scrambled widgets into KPIs -> Charts -> Insights -> Table with balanced 5-KPI rows', () => {
    const scrambled: WidgetSpec[] = [
      makeTable('t_bottom'),
      {
        id: 'i_mid',
        type: 'insight_card',
        title: 'Key Takeaways',
        tone: 'info',
        headline: 'Strong growth',
        summary: 'Summary',
        highlights: ['A'],
        recommendedActions: ['B'],
      },
      makeKpi('k1'),
      makeBar('c1'),
      makeKpi('k2'),
      makeKpi('k3'),
      makeKpi('k4'),
      makeKpi('k5'),
      {
        id: 'tb_donut',
        type: 'tremor_block',
        title: 'Channel Mix',
        blockId: 'donut_chart_legend',
        category: 'Breakdown',
      },
    ];

    const { widgets, layout } = organizeDashboardTab(scrambled);
    assertRowsFillFullWidth(layout);

    // 5 KPIs appear first as 3 (4+4+4) + 2 (6+6)
    expect(widgets.slice(0, 5).map((w) => w.type)).toEqual([
      'kpi_card',
      'kpi_card',
      'kpi_card',
      'kpi_card',
      'kpi_card',
    ]);
    expect(layout.filter((l) => l.y === 0).map((l) => l.w)).toEqual([4, 4, 4]);
    expect(layout.filter((l) => l.y === 3).map((l) => l.w)).toEqual([6, 6]);

    // Primary chart precedes secondary breakdown, insight, and full-width table last
    const ids = widgets.map((w) => w.id);
    expect(ids.indexOf('c1')).toBeLessThan(ids.indexOf('tb_donut'));
    expect(ids.indexOf('tb_donut')).toBeLessThan(ids.indexOf('i_mid'));
    expect(ids[ids.length - 1]).toBe('t_bottom');
    expect(layout.find((l) => l.i === 't_bottom')?.w).toBe(12);
  });
});

describe('reorganizeDashboardTab', () => {
  it('snaps misaligned widgets into executive mode, toggles compact mode when already aligned, and snaps back cleanly', () => {
    const rawWidgets: WidgetSpec[] = [
      makeBar('c1'),
      makeKpi('k1'),
      makeKpi('k2'),
      makeKpi('k3'),
      {
        id: 'tb_donut',
        type: 'tremor_block',
        title: 'Share',
        blockId: 'donut-chart-01',
        category: 'Breakdown',
      },
      makeTable('t1'),
    ];
    const messyLayout: GridItem[] = [
      { i: 'c1', x: 0, y: 0, w: 5, h: 7 },
      { i: 'k1', x: 5, y: 0, w: 3, h: 3 },
      { i: 'k2', x: 0, y: 7, w: 4, h: 4 },
      { i: 'k3', x: 4, y: 7, w: 8, h: 3 },
      { i: 'tb_donut', x: 0, y: 11, w: 6, h: 5 },
      { i: 't1', x: 0, y: 16, w: 12, h: 6 },
    ];

    // Click 1: Messy -> Executive balanced
    const step1 = reorganizeDashboardTab(rawWidgets, messyLayout);
    expect(step1.mode).toBe('executive');
    assertRowsFillFullWidth(step1.layout);
    expect(step1.widgets.slice(0, 3).map((w) => w.type)).toEqual(['kpi_card', 'kpi_card', 'kpi_card']);

    // Click 2: Already Executive -> Alternate Compact Grid (flush 12-col)
    const step2 = reorganizeDashboardTab(step1.widgets, step1.layout);
    expect(step2.mode).toBe('compact');
    assertRowsFillFullWidth(step2.layout);

    // Click 3: Compact -> Snaps cleanly back to Executive
    const step3 = reorganizeDashboardTab(step2.widgets, step2.layout);
    expect(step3.mode).toBe('executive');
    assertRowsFillFullWidth(step3.layout);
  });
});
