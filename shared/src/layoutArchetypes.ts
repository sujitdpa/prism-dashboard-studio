import type { DashboardPurpose, LayoutArchetype } from './schema.js';

export interface ArchetypeMeta {
  id: LayoutArchetype;
  label: string;
  tagline: string;
  bestFor: DashboardPurpose[];
  heroGuidance: string;
}

export const LAYOUT_ARCHETYPES: Record<LayoutArchetype, ArchetypeMeta> = {
  executive_briefing: {
    id: 'executive_briefing',
    label: 'Executive Briefing',
    tagline: 'Hero narrative & key takeaways beside focused headline KPIs and strategic trend',
    bestFor: ['Executive Monitoring', 'Presentation'],
    heroGuidance:
      'Start the first tab with a prominent insight_card (w=7, h=5 at x=0,y=0) alongside 3 stacked/compact KPI cards or 2+1 KPIs (w=5) — NOT a plain 4-KPI top row. Follow with a wide trend chart (w=8) and target gauge (w=4).',
  },
  command_center: {
    id: 'command_center',
    label: 'Command Center',
    tagline: 'Dense operational telemetry with KPI strip, heatmap, radar scorecard & alerts',
    bestFor: ['Operational Tracking'],
    heroGuidance:
      'Lead with 4 compact KPI cards (w=3, h=3), immediately paired with a wide multi-series trend (w=8, h=5) + live heatmap or radar (w=4, h=5), then alert/anomaly insight card (w=6) + ranked bottleneck horizontal_bar (w=6).',
  },
  conversion_lab: {
    id: 'conversion_lab',
    label: 'Conversion & Growth Lab',
    tagline: 'Hero funnel + scatter efficiency matrix + ranked drivers for optimization decisions',
    bestFor: ['Growth Analysis', 'Product Analytics'],
    heroGuidance:
      'Open the first tab with a hero funnel (w=5, h=6 at x=0,y=0) next to a scatter efficiency plot or channel trend (w=7, h=6) — NOT 4 KPIs across y=0. Place 3-4 KPIs right beneath (y=6) followed by a horizontal_bar and experiment insight_card.',
  },
  financial_ledger: {
    id: 'financial_ledger',
    label: 'Financial Ledger',
    tagline: '2×2 KPI block beside cashflow/variance chart, gauge pacing & detailed P&L table',
    bestFor: ['Financial Review'],
    heroGuidance:
      'Split the hero row into a 2x2 cluster of 4 KPI cards on the left (x=0..5, w=3,h=3 each) beside a large grouped bar/area cashflow vs budget chart on the right (x=6, y=0, w=6, h=6). Follow with a donut mix (w=4), gauge (w=4), and executive insight_card (w=4).',
  },
  regional_atlas: {
    id: 'regional_atlas',
    label: 'Regional Atlas',
    tagline: 'Hero vector choropleth map flanked by ranked top markets & regional KPIs',
    bestFor: ['Executive Monitoring', 'Growth Analysis', 'Operational Tracking'],
    heroGuidance:
      'Make a geo_map the unmistakable hero (x=0, y=0, w=8, h=6) paired with a ranked horizontal_bar of top regions/cities (x=8, y=0, w=4, h=6). Place 3-4 regional KPI cards directly underneath (y=6) plus regional comparison bar or insight_card.',
  },
  editorial_scorecard: {
    id: 'editorial_scorecard',
    label: 'Editorial Scorecard',
    tagline: 'Calm story-first layout with balanced 2-column visuals & capability radar',
    bestFor: ['Presentation', 'Product Analytics', 'Executive Monitoring'],
    heroGuidance:
      'Lead with a spacious radar scorecard (w=5, h=5) paired with an executive story insight_card (w=7, h=5) — NOT a generic 4-KPI banner. Below it, arrange 3 KPI cards (w=4 each, h=3) and a clean horizontal_bar + area comparison.',
  },
};

export const ARCHETYPE_LIST: ArchetypeMeta[] = Object.values(LAYOUT_ARCHETYPES);
