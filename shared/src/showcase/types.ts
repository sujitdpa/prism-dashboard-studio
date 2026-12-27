import type {
  DashboardPurpose,
  Density,
  LayoutArchetype,
  ThemeId,
  ValueFormat,
} from '../schema.js';

export type ShowcaseSector =
  | 'B2B SaaS & Cloud'
  | 'Fintech & Banking'
  | 'Healthcare & Life Sciences'
  | 'E-Commerce & Retail'
  | 'DevOps, SRE & Security'
  | 'AI, Data & ML Ops'
  | 'Supply Chain & Mobility'
  | 'Energy, Real Estate & Mfg'
  | 'Media, EdTech & Consumer'
  | 'People, Legal & Public'
  | 'Insurance & InsurTech'
  | 'Telecom & 5G Networks'
  | 'Aerospace & Defense'
  | 'Automotive & Autonomous EV'
  | 'AgriTech & Food Systems'
  | 'Hospitality, Travel & Aviation'
  | 'Construction, Mining & Infra'
  | 'Pharmaceuticals & Biotech'
  | 'Semiconductors & Hardware'
  | 'Marketing, AdTech & Agencies'
  | 'Crypto, Web3 & Capital Markets'
  | 'Sports, Gaming & Esports'
  | 'Climate Tech & Carbon Markets'
  | 'Nonprofits, Grants & NGOs'
  | 'Government, Civic & Smart Cities';

export const SHOWCASE_SECTORS: ShowcaseSector[] = [
  'B2B SaaS & Cloud',
  'Fintech & Banking',
  'Healthcare & Life Sciences',
  'E-Commerce & Retail',
  'DevOps, SRE & Security',
  'AI, Data & ML Ops',
  'Supply Chain & Mobility',
  'Energy, Real Estate & Mfg',
  'Media, EdTech & Consumer',
  'People, Legal & Public',
  'Insurance & InsurTech',
  'Telecom & 5G Networks',
  'Aerospace & Defense',
  'Automotive & Autonomous EV',
  'AgriTech & Food Systems',
  'Hospitality, Travel & Aviation',
  'Construction, Mining & Infra',
  'Pharmaceuticals & Biotech',
  'Semiconductors & Hardware',
  'Marketing, AdTech & Agencies',
  'Crypto, Web3 & Capital Markets',
  'Sports, Gaming & Esports',
  'Climate Tech & Carbon Markets',
  'Nonprofits, Grants & NGOs',
  'Government, Civic & Smart Cities',
];

export interface ShowcaseKpiDef {
  title: string;
  blockId: string;
  value: number | string;
  target?: number;
  delta: number;
  deltaLabel?: string;
  unit?: string;
  format: ValueFormat;
  comparisonLabel: string;
}

export interface ShowcasePanelDef {
  title: string;
  subtitle: string;
  blockId: string;
  unit?: string;
  format?: ValueFormat;
}

export interface ShowcaseTableDef {
  title: string;
  subtitle: string;
  blockId: string;
  entityColLabel: string;
  segmentColLabel: string;
  primaryColLabel: string;
  secondaryColLabel: string;
  primaryFormat: ValueFormat;
  secondaryFormat: ValueFormat;
}

export interface ShowcaseDashboardEntry {
  rank: number;
  id: string;
  title: string;
  sector: ShowcaseSector;
  useCase: string;
  persona: string;
  summary: string;
  decisionImpact: string;
  purpose: DashboardPurpose;
  themeId: ThemeId;
  layoutArchetype: LayoutArchetype;
  density: Density;
  unitTags: string[];
  /** Curated top 3 KPI Tremor block combinations */
  kpis: [ShowcaseKpiDef, ShowcaseKpiDef, ShowcaseKpiDef];
  /** Left wide chart (8 cols) + right breakdown/monitor panel (4 cols) */
  heroChart: ShowcasePanelDef;
  sideBreakdown: ShowcasePanelDef;
  /** Primary bottom ledger / action table + optional companion workflow panel */
  ledger: ShowcaseTableDef;
  workflowPanel: ShowcasePanelDef;
  /** Deep dive Tab 2 panels combining additional Tremor templates */
  deepDive: [ShowcasePanelDef, ShowcasePanelDef, ShowcasePanelDef];
  /** Domain-specific entities and series labels for realistic live bound data */
  entities: [string, string, string, string, string];
  segments: [string, string, string];
  seriesLabels: [string, string];
  /** Base numeric magnitude for realistic industry dataset generation */
  baseMetric: number;
  secondaryBase: number;
}
