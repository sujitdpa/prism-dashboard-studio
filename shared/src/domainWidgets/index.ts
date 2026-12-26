import { STARTER_DEMOS, type StarterCategory } from '../starterDemos.js';
import { BUSINESS_FINANCE_WIDGETS } from './businessFinance.js';
import { CONSUMER_MEDIA_WIDGETS } from './consumerMedia.js';
import { HEALTH_CIVIC_WIDGETS } from './healthCivic.js';
import { INDUSTRY_MOBILITY_WIDGETS } from './industryMobility.js';
import { TECH_OPS_WIDGETS } from './techOps.js';
import type { DomainWidgetPreset, WidgetPresetKind } from './types.js';

export * from './types.js';

export const DOMAIN_WIDGET_LIBRARY: DomainWidgetPreset[] = [
  ...BUSINESS_FINANCE_WIDGETS,
  ...TECH_OPS_WIDGETS,
  ...CONSUMER_MEDIA_WIDGETS,
  ...HEALTH_CIVIC_WIDGETS,
  ...INDUSTRY_MOBILITY_WIDGETS,
];

export const DOMAIN_WIDGETS_BY_DEMO: Record<string, DomainWidgetPreset[]> = (() => {
  const map: Record<string, DomainWidgetPreset[]> = {};
  for (const w of DOMAIN_WIDGET_LIBRARY) {
    if (!map[w.demoId]) map[w.demoId] = [];
    map[w.demoId].push(w);
  }
  return map;
})();

export function getWidgetsForDemo(demoId: string): DomainWidgetPreset[] {
  return DOMAIN_WIDGETS_BY_DEMO[demoId] ?? [];
}

const DEMO_MATCHERS: Array<[string, RegExp]> = [
  ['pharma_clinical_trials', /helixbio|clinical trial|\bfda\b|onc-204|screen fail|database lock/i],
  ['healthcare_clinic', /\bclinic\b|\bhospital\b|\bpatient\b|\btriage\b|\bhcahps\b|st\. jude/i],
  ['restaurant_margin', /\bbistro\b|\brestaurant\b|\bdining\b|menu margin|\bcovers\b/i],
  ['retail_store_ops', /\bretail\b|\bflagship\b|\bsoho\b|\bbopis\b|store operations/i],
  ['fitness_studio', /\bfitness\b|foundry wellness|\bpilates\b|cold plunge|\bhiit\b/i],
  ['airline_flight_ops', /skylink|\bairline\b|flight ops|turnaround|\bgate\b|\bd0\b/i],
  ['supply_chain_freight', /\bfreight\b|port logistics|supply chain|\bteu\b|\botif\b|maersk/i],
  ['smart_city_transit', /metrolink|\btransit\b|ev charging|ridership|\bferry\b/i],
  ['cybersecurity_soc', /\bsecops\b|threat defense|crowdstrike|cybersecurity|\bsoc\b|\bcve\b|guardduty/i],
  ['cloud_sre', /platform sre|cloud sre|error budget|\bp95\b|edge-gateway|uptime slo/i],
  ['fintech_fraud', /payments risk|card fraud|chargeback|stripe radar|\b3ds\b/i],
  ['manufacturing_oee', /plant 4|\boee\b|\bcnc\b|\bscrap\b|packaging cell/i],
  ['hr_recruiting', /people ops|talent funnel|talent pipeline|recruiting|time-to-fill|\bhiring\b/i],
  ['legal_clm', /legal ops|\bcontracts?\b|\bmsa\b|\bredline\b|outside counsel|\bclm\b/i],
  ['construction_capex', /meridian build|\bconstruction\b|\bcapex\b|\brfi\b|\bcpi\b|\bjobsite\b/i],
  ['edtech_courses', /cohort academy|\bedtech\b|course completion|quiz mastery|online course/i],
  ['gaming_liveops', /ironfall|\bliveops\b|\bgaming\b|battle pass|\barpdau\b|\bdau\b/i],
  ['media_streaming', /\bstreaming\b|\bbinge\b|night shift protocol|ad-tier|watch hours/i],
  ['podcast_creator', /\bpodcast\b|creator studio|downloads|founders unfiltered|sponsor cpm/i],
  ['personal_wealth', /household wealth|personal wealth|personal finance|vanguard|net worth|savings rate/i],
  ['nonprofit_fundraising', /civic impact|\bnonprofit\b|\bdonor\b|fundraising|\bgrant\b/i],
  ['clean_energy_grid', /clean energy|\bsolar\b|grid dispatch|curtailment|\bmwh\b/i],
  ['insurance_underwriting', /harborshield|\binsurance\b|underwriting|combined ratio|loss ratio/i],
  ['agriculture_precision', /\bagriculture\b|precision farm|\balmond\b|evapotranspiration|soil moisture|\bndmi\b/i],
  ['real_estate', /real estate|multifamily|cap rate|\bnoi\b|lease roll|ballard/i],
  ['b2b_saas', /northstar b2b|board brief|\bsaas\b|\barr\b|\bnrr\b|\bchurn\b/i],
];

export function matchDemoIdForDashboard(title: string, context = ''): string {
  const titleLower = title.toLowerCase();
  for (const [demoId, regex] of DEMO_MATCHERS) {
    if (regex.test(titleLower)) return demoId;
  }
  const haystack = `${title} ${context}`.toLowerCase();
  for (const [demoId, regex] of DEMO_MATCHERS) {
    if (regex.test(haystack)) return demoId;
  }
  return STARTER_DEMOS[0].id;
}

export function searchDomainWidgets(
  query: string,
  opts?: {
    demoId?: string;
    category?: StarterCategory | 'All';
    kind?: WidgetPresetKind | 'All';
    limit?: number;
  }
): DomainWidgetPreset[] {
  const q = query.trim().toLowerCase();
  const limit = opts?.limit ?? 24;

  const filtered = DOMAIN_WIDGET_LIBRARY.filter((item) => {
    if (opts?.demoId && item.demoId !== opts.demoId) return false;
    if (opts?.category && opts.category !== 'All' && item.category !== opts.category) return false;
    if (opts?.kind && opts.kind !== 'All' && item.kind !== opts.kind) return false;
    if (!q) return true;
    const haystack = [
      item.widget.title,
      item.widget.subtitle ?? '',
      item.widget.type,
      item.category,
      item.demoId.replace(/_/g, ' '),
      ...item.tags,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  return filtered.slice(0, limit);
}
