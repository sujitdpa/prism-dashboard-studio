import { describe, expect, it } from 'vitest';
import { DashboardSpecSchema, type DashboardBrief } from '../../../shared/src/index.js';
import {
  generateDemoDashboard,
  generateDemoPlan,
  refineDemoDashboard,
} from '../services/demoFallback.js';
import {
  parseAndValidateDashboard,
  parseAndValidateTab,
  repairTabLayout,
} from '../services/validator.js';

const baseBrief: DashboardBrief = {
  context: 'B2B SaaS platform selling Enterprise and SMB plans across North America and EMEA.',
  intent: 'Monitor ARR growth, NRR, conversion funnel drop-off, and regional performance.',
  purpose: 'Executive Monitoring',
  audience: 'CEO & Board',
  keyMetrics: ['ARR', 'Net Revenue Retention', 'Active Customers', 'Churn Rate'],
  preferredTheme: 'auto',
  density: 'comfortable',
};

describe('demoFallback & validator', () => {
  it('generates a valid multi-tab plan and DashboardSpec covering all 15 extended widget types', () => {
    const plan = generateDemoPlan(baseBrief);
    expect(plan.tabs.length).toBeGreaterThanOrEqual(3);

    const spec = generateDemoDashboard(baseBrief, plan);
    const validated = DashboardSpecSchema.safeParse(spec);
    expect(validated.success).toBe(true);

    const widgetTypes = new Set(spec.tabs.flatMap((t) => t.widgets.map((w) => w.type)));
    for (const expected of [
      'kpi_card',
      'area',
      'donut',
      'horizontal_bar',
      'bar',
      'funnel',
      'scatter',
      'heatmap',
      'radar',
      'gauge',
      'geo_map',
      'data_table',
      'insight_card',
    ]) {
      expect(widgetTypes.has(expected as never)).toBe(true);
    }

    // Verify layout IDs match widgets and stay within 12 columns
    for (const tab of spec.tabs) {
      expect(tab.layout.length).toBe(tab.widgets.length);
      for (const item of tab.layout) {
        expect(item.x).toBeGreaterThanOrEqual(0);
        expect(item.x + item.w).toBeLessThanOrEqual(12);
      }
    }
  });

  it('refines theme, density, and adds widgets via natural language instructions', () => {
    const plan = generateDemoPlan(baseBrief);
    const spec = generateDemoDashboard(baseBrief, plan);
    const initialCount = spec.tabs[0].widgets.length;

    const refined = refineDemoDashboard(
      spec,
      'Switch to Obsidian Dark, make it compact, and add a gauge widget',
      spec.tabs[0].id
    );
    expect(refined.dashboard.themeId).toBe('obsidian_dark');
    expect(refined.dashboard.density).toBe('compact');
    expect(refined.dashboard.tabs[0].widgets.length).toBe(initialCount + 1);
    expect(refined.changes.length).toBeGreaterThanOrEqual(3);
  });

  it('extracts JSON from markdown code fences and repairs invalid layout coords', () => {
    const plan = generateDemoPlan(baseBrief);
    const spec = generateDemoDashboard(baseBrief, plan);
    const fenced = '```json\n' + JSON.stringify(spec) + '\n```';
    const parsed = parseAndValidateDashboard(fenced);
    expect(parsed.ok).toBe(true);

    const repaired = repairTabLayout(spec.tabs[0].widgets, [
      { i: spec.tabs[0].widgets[0].id, x: 10, y: 0, w: 6, h: 1 },
    ]);
    expect(repaired[0].x + repaired[0].w).toBeLessThanOrEqual(12);
    expect(repaired.length).toBe(spec.tabs[0].widgets.length);
  });

  it('hydrates and validates individual tabs for parallel generation', () => {
    const plan = generateDemoPlan(baseBrief);
    const planTab = plan.tabs[0];
    const spec = generateDemoDashboard(baseBrief, plan);
    const rawTab = JSON.stringify({ widgets: spec.tabs[0].widgets });
    const parsed = parseAndValidateTab(rawTab, planTab);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.id).toBe(planTab.id);
      expect(parsed.data.label).toBe(planTab.label);
      expect(parsed.data.layout.length).toBe(spec.tabs[0].widgets.length);
    }
  });
});
