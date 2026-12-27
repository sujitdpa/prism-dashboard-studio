import { describe, expect, it } from 'vitest';
import {
  DashboardBriefSchema,
  DashboardSpecSchema,
  STARTER_DEMOS,
  type DashboardBrief,
} from '../../../shared/src/index.js';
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

const saasBrief: DashboardBrief = {
  context: 'B2B SaaS platform selling Enterprise and SMB plans across North America and EMEA.',
  intent: 'Monitor ARR growth, NRR, and customer expansion.',
  outcome: 'Decide which accounts need QBR rescue.',
  purpose: 'Executive Monitoring',
  audience: 'CEO & Board',
  keyMetrics: ['Annual Recurring Revenue', 'Net Revenue Retention', 'Logo Churn Rate'],
  preferredTheme: 'auto',
  density: 'comfortable',
};

const healthcareBrief: DashboardBrief = {
  context: 'Multi-specialty outpatient clinic with Cardiology, Pediatrics, Orthopedics, and ER Triage.',
  intent: 'Track HCAHPS satisfaction, ER wait times, and 30-day readmissions.',
  outcome: 'Rebalance RN shift schedules to cut ER wait time under 24 minutes.',
  purpose: 'Presentation',
  audience: 'Medical Director',
  keyMetrics: [],
  preferredTheme: 'auto',
  density: 'comfortable',
};

const realEstateBrief: DashboardBrief = {
  context: 'Regional multifamily real estate operator across Austin, Seattle, Denver, and Raleigh.',
  intent: 'Compare state-level Net Operating Income, cap rates, and lease renewal pacing.',
  outcome: 'Pick the next state for market expansion.',
  purpose: 'Financial Review',
  audience: 'Investment Committee',
  keyMetrics: [],
  preferredTheme: 'auto',
  density: 'comfortable',
};

const opsBrief: DashboardBrief = {
  context: 'Multi-region cloud SRE platform running edge-gateway and stripe-webhook-worker.',
  intent: 'Monitor uptime SLO, P95 latency, and UTC error bursts.',
  outcome: 'Protect the 99.95% rolling SLO.',
  purpose: 'Operational Tracking',
  audience: 'SRE Team',
  keyMetrics: [],
  preferredTheme: 'auto',
  density: 'comfortable',
};

describe('demoFallback & validator', () => {
  it('generates structurally distinct dashboards across domains with real-world entities', () => {
    const briefs = [saasBrief, healthcareBrief, realEstateBrief, opsBrief];
    const specs = briefs.map((b) => generateDemoDashboard(b, generateDemoPlan(b)));

    for (const spec of specs) {
      expect(DashboardSpecSchema.safeParse(spec).success).toBe(true);
      expect(spec.tabs.length).toBe(1);
      const serialized = JSON.stringify(spec);
      expect(serialized).not.toMatch(/Cohort [A-Z]\b|Item 1\b|Product A\b|Service A\b/);
      for (const tab of spec.tabs) {
        expect(tab.layout.length).toBe(tab.widgets.length);
        for (const item of tab.layout) {
          expect(item.x).toBeGreaterThanOrEqual(0);
          expect(item.x + item.w).toBeLessThanOrEqual(12);
        }
      }
    }

    // Archetypes, themes, and primary tab labels must genuinely differ
    const archetypes = new Set(specs.map((s) => s.layoutArchetype));
    expect(archetypes.size).toBe(4);
    const primaryTabs = new Set(specs.map((s) => s.tabs[0].label));
    expect(primaryTabs.size).toBe(4);
  });

  it('refines theme, archetype, density, and adds widgets via natural language', () => {
    const plan = generateDemoPlan(saasBrief);
    const spec = generateDemoDashboard(saasBrief, plan);
    const initialCount = spec.tabs[0].widgets.length;

    const refined = refineDemoDashboard(
      spec,
      'Switch to Obsidian Dark, make it compact, try Regional Atlas layout, and add a gauge widget',
      spec.tabs[0].id
    );
    expect(refined.dashboard.themeId).toBe('obsidian_dark');
    expect(refined.dashboard.layoutArchetype).toBe('regional_atlas');
    expect(refined.dashboard.density).toBe('compact');
    expect(refined.dashboard.tabs[0].widgets.length).toBe(initialCount + 1);
    expect(refined.changes.length).toBeGreaterThanOrEqual(4);
  });

  it('extracts JSON from markdown code fences and repairs invalid layout coords', () => {
    const plan = generateDemoPlan(saasBrief);
    const spec = generateDemoDashboard(saasBrief, plan);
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
    const plan = generateDemoPlan(healthcareBrief);
    const planTab = plan.tabs[0];
    const spec = generateDemoDashboard(healthcareBrief, plan);
    const rawTab = JSON.stringify({ widgets: spec.tabs[0].widgets });
    const parsed = parseAndValidateTab(rawTab, planTab);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.id).toBe(planTab.id);
      expect(parsed.data.label).toBe(planTab.label);
      expect(parsed.data.layout.length).toBe(spec.tabs[0].widgets.length);
    }
  });

  it('normalizes string KPI deltas and missing radar indicators/series from Gemini output', () => {
    const plan = generateDemoPlan(healthcareBrief);
    const planTab = plan.tabs[0];
    const noisyRaw = JSON.stringify({
      widgets: [
        { id: 'k1', type: 'kpi_card', title: 'HCAHPS Score', value: 91.2, format: 'percent', delta: '+3.1%', status: 'positive' },
        { id: 'k2', type: 'kpi_card', title: 'ER Wait Time', value: 28, format: 'integer', delta: '-4 min', status: 'positive' },
        { id: 'k3', type: 'kpi_card', title: 'Readmissions', value: 7.9, format: 'percent', delta: '-0.8 pts', status: 'positive' },
        {
          id: 'r1',
          type: 'radar',
          title: 'Quality Scorecard',
          inlineData: [
            { metric: 'Safety', current: 92, target: 90 },
            { metric: 'Speed', current: 78, target: 85 },
            { metric: 'Satisfaction', current: 91, target: 88 },
          ],
        },
      ],
    });
    const parsed = parseAndValidateTab(noisyRaw, planTab);
    expect(parsed.ok, parsed.ok ? '' : parsed.error).toBe(true);
    if (parsed.ok) {
      const k1 = parsed.data.widgets[0];
      const k2 = parsed.data.widgets[1];
      const r1 = parsed.data.widgets[3];
      expect(k1.type === 'kpi_card' && k1.delta).toBe(3.1);
      expect(k2.type === 'kpi_card' && k2.delta).toBe(-4);
      expect(r1.type === 'radar' && r1.indicators.length).toBe(3);
      expect(r1.type === 'radar' && r1.series.length).toBe(2);
    }
  });

  it('repairs trailing commas, unquoted keys, comments, and raw newlines in Gemini JSON', () => {
    const plan = generateDemoPlan(saasBrief);
    const planTab = plan.tabs[0];
    const brokenJson = `\`\`\`json
{
  // Generated tab payload
  widgets: [
    {
      id: "k_arr",
      "type": "kpi_card",
      "title": "ARR Run-Rate",
      "value": 4860000,
      "format": "currency",
      "delta": "+18.4%",
      "comparisonLabel": "line one
line two",
    },
  ],
}
\`\`\``;
    const parsed = parseAndValidateTab(brokenJson, planTab);
    expect(parsed.ok, parsed.ok ? '' : parsed.error).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.widgets.length).toBe(1);
      expect(parsed.data.widgets[0].title).toBe('ARR Run-Rate');
    }
  });

  it('respects deleted plan widgets and preserves edited widget heading and description', () => {
    const plan = generateDemoPlan(saasBrief);
    expect(plan.tabs.length).toBe(1);

    // Delete 1 widget and add a custom widget with updated heading + description
    const originalTab = plan.tabs[0];
    const deletedId = originalTab.widgets[0].id;
    const updatedTabs = [
      {
        ...originalTab,
        widgets: [
          ...originalTab.widgets.slice(1),
          {
            id: 'w_custom_user_1',
            title: 'Executive Renewal Focus',
            type: 'insight_card' as const,
            sizeHint: 'md' as const,
            rationale: 'Highlight QBR rescues for accounts above $100K ARR.',
          },
        ],
      },
    ];

    const spec = generateDemoDashboard(saasBrief, { ...plan, tabs: updatedTabs });
    expect(spec.tabs.length).toBe(1);
    expect(spec.tabs[0].widgets.some((w) => w.id === deletedId)).toBe(false);

    const custom = spec.tabs[0].widgets.find((w) => w.id === 'w_custom_user_1');
    expect(custom).toBeDefined();
    expect(custom?.title).toBe('Executive Renewal Focus');
    expect(custom?.subtitle).toBe('Highlight QBR rescues for accounts above $100K ARR.');
  });

  it('validates all 26 real-world starter demos end-to-end with unique titles and valid layouts', () => {
    expect(STARTER_DEMOS.length).toBe(26);
    const titles = new Set<string>();
    const themes = new Set<string>();
    const archetypes = new Set<string>();
    const widgetTypes = new Set<string>();

    for (const demo of STARTER_DEMOS) {
      const brief = DashboardBriefSchema.parse(demo.brief);
      const plan = generateDemoPlan(brief);
      const spec = generateDemoDashboard(brief, plan);
      const validated = DashboardSpecSchema.safeParse(spec);
      expect(validated.success, `Invalid spec for ${demo.id}`).toBe(true);
      expect(spec.tabs.length, `Expected 1 single-page view for ${demo.id}`).toBe(1);
      expect(JSON.stringify(spec), `Placeholder found in ${demo.id}`).not.toMatch(
        /Cohort [A-Z]\b|Item 1\b|Product A\b|Service A\b/
      );
      titles.add(spec.title);
      themes.add(spec.themeId);
      if (spec.layoutArchetype) archetypes.add(spec.layoutArchetype);

      for (const tab of spec.tabs) {
        expect(tab.layout.length).toBe(tab.widgets.length);
        for (const w of tab.widgets) {
          widgetTypes.add(w.type);
        }
        for (const item of tab.layout) {
          expect(item.x).toBeGreaterThanOrEqual(0);
          expect(item.x + item.w).toBeLessThanOrEqual(12);
        }
      }
    }

    expect(titles.size).toBe(26);
    expect(themes.size).toBe(5);
    expect(archetypes.size).toBe(6);
    for (const gfx of [
      'floor_plan',
      'route_map',
      'pipeline_flow',
      'timeline_roadmap',
      'status_matrix',
      'allocation_grid',
    ]) {
      expect(widgetTypes.has(gfx), `Missing graphic widget type: ${gfx}`).toBe(true);
    }
  });

  it('enforces Tremor-first defaults in Gemini prompts, validator, and demo materialization', async () => {
    const { PLAN_SYSTEM_INSTRUCTION } = await import('../services/prompts.js');
    const { parseAndValidatePlan } = await import('../services/validator.js');
    const { TREMOR_BLOCK_CATALOG } = await import('../../../shared/src/index.js');

    expect(PLAN_SYSTEM_INSTRUCTION).toContain('TREMOR-FIRST DEFAULT RULE');
    for (const block of TREMOR_BLOCK_CATALOG) {
      expect(PLAN_SYSTEM_INSTRUCTION).toContain(`"${block.id}"`);
    }

    const plan = generateDemoPlan(saasBrief);
    const tremorPlanRaw = JSON.stringify({
      ...plan,
      tabs: [
        {
          id: 'tab_tremor_1',
          label: 'Revenue Pulse',
          icon: 'layout-dashboard',
          purpose: 'Executive snapshot using Tremor blocks by default.',
          widgets: [
            {
              id: 'w_tr_1',
              title: 'ARR Attainment Goal',
              type: 'tremor_block',
              blockId: 'kpi_goal_card',
              sizeHint: 'sm',
              rationale: 'Selected Tremor Goal KPI card for ARR tracking.',
            },
            {
              id: 'w_fb_1',
              title: 'Regional Market Coverage',
              type: 'geo_map',
              sizeHint: 'lg',
              rationale: 'No Tremor block provides interactive choropleth maps; falling back to Prism Geo Map.',
            },
          ],
        },
      ],
    });

    const validatedPlan = parseAndValidatePlan(tremorPlanRaw);
    expect(validatedPlan.ok, validatedPlan.ok ? '' : validatedPlan.error).toBe(true);
    if (!validatedPlan.ok) return;
    expect(validatedPlan.data.tabs[0].widgets[0].selectionMode).toBe('tremor_default');
    expect(validatedPlan.data.tabs[0].widgets[0].blockId).toBe('kpi_goal_card');
    expect(validatedPlan.data.tabs[0].widgets[1].selectionMode).toBe('prism_fallback');

    // Even if Gemini attempts to downgrade w_tr_1 to kpi_card, parseAndValidateTab keeps tremor_block verbatim
    const downgradedRaw = JSON.stringify({
      widgets: [
        { id: 'w_tr_1', type: 'kpi_card', title: 'ARR Attainment Goal', value: 4860000 },
        { id: 'w_fb_1', type: 'geo_map', title: 'Regional Market Coverage', mapScope: 'world', mode: 'choropleth', regions: [{ name: 'United States of America', value: 1200 }] },
      ],
    });
    const validatedTab = parseAndValidateTab(downgradedRaw, validatedPlan.data.tabs[0]);
    expect(validatedTab.ok, validatedTab.ok ? '' : validatedTab.error).toBe(true);
    if (validatedTab.ok) {
      const first = validatedTab.data.widgets[0];
      expect(first.type).toBe('tremor_block');
      expect(first.type === 'tremor_block' && first.blockId).toBe('kpi_goal_card');
    }

    // Demo generator materializes tremor_block verbatim as well
    const demoSpec = generateDemoDashboard(saasBrief, validatedPlan.data);
    expect(demoSpec.tabs[0].widgets[0].type).toBe('tremor_block');
    expect(demoSpec.tabs[0].widgets[0].type === 'tremor_block' && demoSpec.tabs[0].widgets[0].blockId).toBe('kpi_goal_card');
  });
});
