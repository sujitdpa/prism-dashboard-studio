import { describe, expect, it } from 'vitest';
import {
  DOMAIN_WIDGET_LIBRARY,
  DOMAIN_WIDGETS_BY_DEMO,
  getWidgetsForDemo,
  matchDemoIdForDashboard,
  searchDomainWidgets,
  STARTER_DEMOS,
  WidgetSpecSchema,
} from '../../../shared/src/index.js';

describe('domainWidgetLibrary (26 demos × 10 reusable widgets = 260)', () => {
  it('contains exactly 10 unique, schema-valid widgets for every single starter demo', () => {
    expect(STARTER_DEMOS.length).toBe(26);
    expect(DOMAIN_WIDGET_LIBRARY.length).toBe(260);

    const seenIds = new Set<string>();
    const seenTypes = new Set<string>();
    const seenKinds = new Set<string>();

    for (const demo of STARTER_DEMOS) {
      const list = getWidgetsForDemo(demo.id);
      expect(list.length, `Expected 10 widgets for ${demo.id}`).toBe(10);
      expect(DOMAIN_WIDGETS_BY_DEMO[demo.id].length).toBe(10);

      for (const preset of list) {
        expect(seenIds.has(preset.id), `Duplicate preset id: ${preset.id}`).toBe(false);
        seenIds.add(preset.id);

        const parsed = WidgetSpecSchema.safeParse(preset.widget);
        expect(
          parsed.success,
          `Invalid WidgetSpec for ${preset.id}: ${parsed.success ? '' : JSON.stringify(parsed.error.issues)}`
        ).toBe(true);

        expect(JSON.stringify(preset.widget), `Placeholder found in ${preset.id}`).not.toMatch(
          /Cohort [A-Z]\b|Item 1\b|Product A\b|Service A\b/
        );

        expect(preset.recommendedSize.w).toBeGreaterThanOrEqual(2);
        expect(preset.recommendedSize.w).toBeLessThanOrEqual(12);
        expect(preset.recommendedSize.h).toBeGreaterThanOrEqual(2);

        seenTypes.add(preset.widget.type);
        seenKinds.add(preset.kind);
      }
    }

    // All 5 semantic groups + wide widget variety represented
    expect(seenKinds.size).toBe(5);
    expect(seenTypes.size).toBeGreaterThanOrEqual(16);
  });

  it('auto-matches dashboards to the right domain and supports filtered search', () => {
    expect(matchDemoIdForDashboard('St. Jude Outpatient Clinic', 'ER triage')).toBe('healthcare_clinic');
    expect(matchDemoIdForDashboard('SkyLink Airline NOC', 'gate turnaround')).toBe('airline_flight_ops');
    expect(matchDemoIdForDashboard('HelixBio Clinical Trials', 'FDA database lock')).toBe('pharma_clinical_trials');
    expect(matchDemoIdForDashboard('HarborShield P&C Underwriting', 'combined ratio')).toBe('insurance_underwriting');
    for (const demo of STARTER_DEMOS) {
      expect(
        matchDemoIdForDashboard(demo.label, demo.brief.context || ''),
        `Expected ${demo.id} to auto-match itself`
      ).toBe(demo.id);
    }

    const floorPlans = searchDomainWidgets('floor plan', { kind: 'Graphic', limit: 20 });
    expect(floorPlans.length).toBeGreaterThanOrEqual(3);

    const saasKpis = searchDomainWidgets('', { demoId: 'b2b_saas', kind: 'KPI' });
    expect(saasKpis.length).toBeGreaterThanOrEqual(2);

    const capped = searchDomainWidgets('', { limit: 15 });
    expect(capped.length).toBe(15);
  });
});
