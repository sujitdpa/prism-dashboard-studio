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
      expect(spec.tabs.length).toBe(10);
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
      expect(spec.tabs.length, `Expected 10 views for ${demo.id}`).toBe(10);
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
});
