import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Database,
  FileSpreadsheet,
  Layers,
  Loader2,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Upload,
  Wand2,
  X,
} from 'lucide-react';
import {
  getWidgetsForDemo,
  STARTER_CATEGORIES,
  STARTER_DEMOS,
  THEME_LIST,
  WIDGET_REGISTRY,
  type DashboardBrief,
  type DashboardPurpose,
  type DashboardSpec,
  type DatasetProfile,
  type Density,
  type StarterCategory,
  type StarterDemo,
  type ThemeId,
} from '@shared/index.js';
import { uploadDataset } from '@/lib/api.js';
import { SUPPORTED_UPLOAD_ACCEPT } from '@/lib/datasetDashboard.js';
import { tryParsePrismDashboardJson } from '@/lib/exporters/jsonCsv.js';
import { BriefStepper } from './BriefStepper.js';
import { LandingHeroPreview } from './LandingHeroPreview.js';
import { TemplateWireframe } from './TemplateWireframe.js';

const PURPOSES: DashboardPurpose[] = [
  'Executive Monitoring',
  'Operational Tracking',
  'Growth Analysis',
  'Product Analytics',
  'Financial Review',
  'Presentation',
];

const FEATURED_DEMO_IDS = new Set([
  'b2b_saas',
  'healthcare_clinic',
  'cloud_sre',
  'restaurant_margin',
  'airline_flight_ops',
  'personal_wealth',
]);

const QUICK_PROMPTS: Array<{ label: string; prompt: string; demoId: string }> = [
  {
    label: 'SaaS ARR & Churn',
    prompt: 'Track SaaS ARR growth, net dollar retention, and enterprise vs SMB churn cohorts',
    demoId: 'b2b_saas',
  },
  {
    label: 'Cloud FinOps & SRE',
    prompt: 'Monitor multi-cloud spend, Kubernetes utilization, error budgets, and p95 latency',
    demoId: 'cloud_sre',
  },
  {
    label: 'Clinical Ops SLA',
    prompt: 'Analyze patient wait times, clinic occupancy, throughput, and discharge SLA compliance',
    demoId: 'healthcare_clinic',
  },
  {
    label: 'Unit Margin & Ops',
    prompt: 'Compare store-level revenue, food/COGS margin variance, and weekly labor efficiency',
    demoId: 'restaurant_margin',
  },
];

const SAMPLE_DATASETS: Array<{
  filename: string;
  label: string;
  badge: string;
  csv: string;
}> = [
  {
    filename: 'saas_subscriptions_sample.csv',
    label: 'SaaS Revenue & Churn',
    badge: '12 rows · CSV',
    csv: [
      'month,segment,region,mrr_usd,new_arr_usd,churn_rate_pct,active_accounts',
      '2026-01,Enterprise,North America,182000,24000,1.1,94',
      '2026-01,Growth,EMEA,94000,14500,2.3,210',
      '2026-02,Enterprise,North America,196000,28000,0.9,99',
      '2026-02,Growth,EMEA,101500,16200,2.1,226',
      '2026-03,Enterprise,APAC,112000,19800,1.2,61',
      '2026-03,Self-Serve,North America,68400,9200,3.8,640',
      '2026-04,Enterprise,North America,214000,31000,0.8,107',
      '2026-04,Growth,APAC,88500,13900,2.0,178',
      '2026-05,Enterprise,EMEA,149000,22500,1.0,78',
      '2026-05,Self-Serve,EMEA,54200,8100,3.5,512',
      '2026-06,Enterprise,North America,231000,35000,0.7,115',
      '2026-06,Growth,North America,129000,21000,1.8,268',
    ].join('\n'),
  },
  {
    filename: 'ecommerce_orders_sample.csv',
    label: 'Retail Orders & Margin',
    badge: '12 rows · CSV',
    csv: [
      'order_date,channel,category,orders,revenue_usd,gross_margin_usd,return_rate_pct',
      '2026-06-01,Direct Web,Apparel,412,38400,19200,4.2',
      '2026-06-01,Mobile App,Footwear,285,34200,16416,5.1',
      '2026-06-02,Marketplace,Accessories,519,21800,10464,2.8',
      '2026-06-02,Direct Web,Outerwear,198,31680,17107,3.9',
      '2026-06-03,Mobile App,Apparel,446,41920,21379,4.0',
      '2026-06-03,Retail POS,Footwear,164,22960,11939,1.9',
      '2026-06-04,Direct Web,Accessories,389,18670,9521,2.5',
      '2026-06-04,Marketplace,Apparel,610,49800,21912,6.2',
      '2026-06-05,Mobile App,Outerwear,241,37590,19922,3.4',
      '2026-06-05,Direct Web,Footwear,318,39430,19320,4.4',
      '2026-06-06,Retail POS,Apparel,205,24190,12820,1.6',
      '2026-06-06,Mobile App,Accessories,474,23700,12324,2.7',
    ].join('\n'),
  },
  {
    filename: 'cloud_finops_sample.csv',
    label: 'Cloud FinOps Telemetry',
    badge: '10 rows · CSV',
    csv: [
      'day,provider,service,cost_usd,cpu_utilization_pct,p95_latency_ms,error_rate_pct',
      '2026-06-10,AWS,EKS Prod,4820,74,118,0.12',
      '2026-06-10,GCP,BigQuery,2940,68,245,0.04',
      '2026-06-11,AWS,RDS Postgres,2180,61,42,0.02',
      '2026-06-11,GCP,Vertex Inference,3640,82,310,0.19',
      '2026-06-12,AWS,EKS Prod,4910,77,124,0.11',
      '2026-06-12,Azure,Blob Storage,1120,52,65,0.01',
      '2026-06-13,GCP,BigQuery,3110,71,232,0.03',
      '2026-06-13,AWS,S3 Analytics,980,49,54,0.01',
      '2026-06-14,GCP,Vertex Inference,3890,85,295,0.16',
      '2026-06-14,AWS,EKS Prod,4650,72,112,0.09',
    ].join('\n'),
  },
];

export type LandingScreen = 'home' | 'templates' | 'brief_form' | 'upload';
type EntryMode = 'plan' | 'upload';

interface BriefViewProps {
  initialBrief: DashboardBrief;
  onSubmit: (brief: DashboardBrief) => Promise<void>;
  onRestoreDashboard: (spec: DashboardSpec, filename: string) => void;
  onAnalyzeDataset: (
    profile: DatasetProfile,
    options?: { themeId?: ThemeId; density?: Density }
  ) => Promise<void>;
  onOpenShowcase?: () => void;
  loading: boolean;
  error: string | null;
  mode: 'live' | 'demo';
  initialEntryMode?: EntryMode;
  initialScreen?: LandingScreen;
}

export const BriefView: React.FC<BriefViewProps> = ({
  initialBrief,
  onSubmit,
  onRestoreDashboard,
  onAnalyzeDataset,
  onOpenShowcase,
  loading,
  error,
  mode,
  initialEntryMode = 'plan',
  initialScreen,
}) => {
  const [screen, setScreen] = useState<LandingScreen>(
    initialScreen ?? (initialEntryMode === 'upload' ? 'upload' : 'home')
  );
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [brief, setBrief] = useState<DashboardBrief>(initialBrief);
  const [quickPrompt, setQuickPrompt] = useState('');
  const [uploadTheme, setUploadTheme] = useState<ThemeId>(
    initialBrief.preferredTheme !== 'auto' ? initialBrief.preferredTheme : 'minimal_light'
  );
  const [uploadDensity, setUploadDensity] = useState<Density>(initialBrief.density);
  const [selectedCategory, setSelectedCategory] = useState<'Featured' | 'All' | StarterCategory>('Featured');
  const [demoQuery, setDemoQuery] = useState('');
  const [previewDemo, setPreviewDemo] = useState<StarterDemo | null>(null);
  const [metricInput, setMetricInput] = useState('');
  const [uploadPhase, setUploadPhase] = useState<'idle' | 'parsing' | 'analyzing'>('idle');
  const [uploadErr, setUploadErr] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const uploading = uploadPhase !== 'idle';

  const visibleDemos = useMemo(() => {
    const q = demoQuery.trim().toLowerCase();
    return STARTER_DEMOS.filter((d) => {
      if (q) {
        const hay = `${d.label} ${d.category} ${d.brief.context ?? ''} ${d.brief.intent ?? ''} ${(d.brief.keyMetrics ?? []).join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      if (selectedCategory === 'Featured') return FEATURED_DEMO_IDS.has(d.id);
      if (selectedCategory === 'All') return true;
      return d.category === selectedCategory;
    });
  }, [demoQuery, selectedCategory]);

  const selectedTemplate = useMemo(
    () => (selectedTemplateId ? STARTER_DEMOS.find((d) => d.id === selectedTemplateId) ?? null : null),
    [selectedTemplateId]
  );

  const previewWidgets = useMemo(
    () => (previewDemo ? getWidgetsForDemo(previewDemo.id) : []),
    [previewDemo]
  );

  const applyTemplate = (demo: StarterDemo) => {
    setSelectedTemplateId(demo.id);
    setBrief((prev) => ({ ...prev, ...demo.brief }));
  };

  const handleQuickPromptStart = (customText?: string, matchDemoId?: string) => {
    const text = (customText ?? quickPrompt).trim();
    const matchedDemo = matchDemoId
      ? STARTER_DEMOS.find((d) => d.id === matchDemoId) ?? null
      : null;

    if (matchedDemo) {
      setSelectedTemplateId(matchedDemo.id);
      setBrief((prev) => ({
        ...prev,
        ...matchedDemo.brief,
        intent: text || matchedDemo.brief.intent || prev.intent,
      }));
      setScreen('brief_form');
      return;
    }

    if (text) {
      setBrief((prev) => ({
        ...prev,
        context: prev.context.trim() || text,
        intent: text,
      }));
      setScreen('brief_form');
      return;
    }

    setScreen('templates');
  };

  const addMetric = () => {
    const val = metricInput.trim();
    if (!val || brief.keyMetrics.includes(val) || brief.keyMetrics.length >= 12) return;
    setBrief((prev) => ({ ...prev, keyMetrics: [...prev.keyMetrics, val] }));
    setMetricInput('');
  };

  const removeMetric = (metric: string) => {
    setBrief((prev) => ({ ...prev, keyMetrics: prev.keyMetrics.filter((m) => m !== metric) }));
  };

  const handleFile = async (file: File) => {
    setUploadErr(null);
    setUploadPhase('parsing');
    try {
      if (/\.json$/i.test(file.name)) {
        const text = await file.text();
        const exported = tryParsePrismDashboardJson(text);
        if (exported) {
          onRestoreDashboard(exported, file.name);
          return;
        }
      }

      const profile = await uploadDataset(file);
      setUploadPhase('analyzing');
      await onAnalyzeDataset(profile, {
        themeId: uploadTheme,
        density: uploadDensity,
      });
    } catch (err) {
      setUploadErr(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploadPhase('idle');
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleSampleUpload = async (sample: (typeof SAMPLE_DATASETS)[number]) => {
    const file = new File([sample.csv], sample.filename, { type: 'text/csv' });
    await handleFile(file);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(brief);
  };

  return (
    <div
      className={`mx-auto w-full px-4 py-7 sm:px-6 sm:py-9 ${
        screen === 'home' ? 'max-w-6xl prism-dot-canvas rounded-3xl' : 'max-w-5xl'
      }`}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          SCREEN 1 — SPLIT INTERACTIVE LANDING HERO
      ════════════════════════════════════════════════════════════════════════ */}
      {screen === 'home' && (
        <div className="prism-animate-in space-y-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Positioning, Prompt-first Quick Start & Mode Switcher */}
            <div className="space-y-5 text-left lg:col-span-6">
              <div
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium"
                style={{
                  borderColor: 'var(--d-border)',
                  backgroundColor: 'var(--d-surface)',
                  color: 'var(--d-text-secondary)',
                  boxShadow: 'var(--d-shadow)',
                }}
              >
                <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--d-primary)' }} />
                <span>{mode === 'live' ? 'Gemini 3.6 Flash · Live Architect' : 'Demo Mode · Ready for GEMINI_API_KEY'}</span>
              </div>

              <div>
                <h1
                  className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
                  style={{ color: 'var(--d-text)', letterSpacing: '-0.025em' }}
                >
                  Design crisp dashboards from intent or raw data
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--d-text-secondary)' }}>
                  Describe what you want to measure, drop a spreadsheet or JSON export, refine live on a 12-column Tremor canvas, and ship directly to React &amp; Vercel.
                </p>
              </div>

              {/* Prompt-First Quick Start Bar */}
              <div
                className="rounded-2xl border p-2"
                style={{
                  borderColor: 'var(--d-border)',
                  backgroundColor: 'var(--d-surface)',
                  boxShadow: 'var(--d-shadow)',
                }}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={quickPrompt}
                    onChange={(e) => setQuickPrompt(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleQuickPromptStart();
                      }
                    }}
                    placeholder="e.g., SaaS ARR retention, churn risk & cohort expansion..."
                    aria-label="Quick dashboard intent prompt"
                    className="prism-focus-ring flex-1 rounded-xl px-3 py-2 text-xs sm:text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--d-canvas)',
                      color: 'var(--d-text)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => handleQuickPromptStart()}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--d-primary)',
                      color: 'var(--d-primary-text)',
                    }}
                  >
                    <Wand2 className="h-3.5 w-3.5" />
                    {quickPrompt.trim() ? 'Draft Brief →' : 'Start Plan'}
                  </button>
                </div>

                {/* Industry Quick Chips */}
                <div className="mt-2 flex flex-wrap items-center gap-1.5 px-1 pb-0.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-muted)' }}>
                    Try:
                  </span>
                  {QUICK_PROMPTS.map((qp) => (
                    <button
                      key={qp.demoId}
                      type="button"
                      onClick={() => {
                        setQuickPrompt(qp.prompt);
                        handleQuickPromptStart(qp.prompt, qp.demoId);
                      }}
                      className="cursor-pointer rounded-lg border px-2 py-0.5 text-[11px] font-medium transition hover:opacity-85"
                      style={{
                        borderColor: 'var(--d-border)',
                        backgroundColor: 'var(--d-canvas)',
                        color: 'var(--d-text-secondary)',
                      }}
                    >
                      {qp.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3-Screen Entry Mode Switcher */}
              <div
                className="grid grid-cols-1 gap-2 rounded-2xl border p-1.5 sm:grid-cols-2"
                style={{
                  borderColor: 'var(--d-border)',
                  backgroundColor: 'var(--d-surface)',
                }}
                role="navigation"
                aria-label="Dashboard creation entry options"
              >
                <button
                  type="button"
                  onClick={() => setScreen('templates')}
                  className="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--d-primary)',
                    color: 'var(--d-primary-text)',
                  }}
                >
                  <Sparkles className="h-4 w-4" />
                  Propose Dashboard Plan
                </button>
                <button
                  type="button"
                  onClick={() => setScreen('upload')}
                  className="flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
                  style={{
                    borderColor: 'var(--d-border)',
                    backgroundColor: 'var(--d-canvas)',
                    color: 'var(--d-text)',
                  }}
                >
                  <Upload className="h-4 w-4" style={{ color: 'var(--d-primary)' }} />
                  Upload Data / JSON
                </button>
              </div>

              {onOpenShowcase && (
                <div
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--d-primary) 45%, var(--d-border))',
                    backgroundColor: 'var(--d-surface)',
                    boxShadow: 'var(--d-shadow)',
                  }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold" style={{ color: 'var(--d-text)' }}>
                      <Layers className="h-4 w-4 shrink-0" style={{ color: 'var(--d-primary)' }} />
                      <span>100 Best Industry Dashboards Showcase</span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                        style={{ backgroundColor: 'var(--d-primary-soft)', color: 'var(--d-primary)' }}
                      >
                        React + Vercel Ready
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px]" style={{ color: 'var(--d-text-muted)' }}>
                      Open curated multi-template Tremor dashboards in Studio or export instant Vercel ZIP / TSX bundles.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenShowcase}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--d-primary-soft)',
                      color: 'var(--d-primary)',
                    }}
                  >
                    Browse 100
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Live Interactive Bento Preview */}
            <div className="lg:col-span-6">
              <LandingHeroPreview />
            </div>
          </div>

          {/* Below-the-Fold 4-Step Pipeline Strip */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: '01',
                icon: Sparkles,
                title: 'Intent or Structured Data',
                desc: 'Start from a natural-language brief, 26 starter templates, or CSV/XLSX/JSON upload.',
              },
              {
                num: '02',
                icon: SlidersHorizontal,
                title: 'Editable AI Blueprint',
                desc: 'Inspect dataset schema health, adjust tab sections, and tweak widget types before render.',
              },
              {
                num: '03',
                icon: Layers,
                title: '12-Col Interactive Studio',
                desc: 'Drag, resize, swap Tremor visualizations, filter globally, and refine via AI Copilot.',
              },
              {
                num: '04',
                icon: Code2,
                title: 'React & Vercel Export',
                desc: 'Download standalone TSX components, JSON snapshots, CSV slices, or deploy-ready Vercel ZIPs.',
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-2xl border p-4 text-left transition"
                  style={{
                    borderColor: 'var(--d-border)',
                    backgroundColor: 'var(--d-surface)',
                    boxShadow: 'var(--d-shadow)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-lg"
                      style={{ backgroundColor: 'var(--d-primary-soft)', color: 'var(--d-primary)' }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono-num text-[11px] font-semibold" style={{ color: 'var(--d-text-muted)' }}>
                      {step.num}
                    </span>
                  </div>
                  <div className="mt-3 text-xs font-bold" style={{ color: 'var(--d-text)' }}>
                    {step.title}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed" style={{ color: 'var(--d-text-muted)' }}>
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SCREEN 2 — STARTER TEMPLATES SELECTION SCREEN (STEP 2 -> NEXT TO BRIEF FORM)
      ════════════════════════════════════════════════════════════════════════ */}
      {screen === 'templates' && (
        <div className="prism-animate-in space-y-4">
          <BriefStepper
            currentStep={2}
            mode="plan"
            onStepClick={(step) => {
              if (step === 1) setScreen('home');
            }}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setScreen('home')}
                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
                style={{
                  borderColor: 'var(--d-border)',
                  backgroundColor: 'var(--d-surface)',
                  color: 'var(--d-text-secondary)',
                }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--d-primary)' }}>
                  Step 2 of 3 · Starter Blueprints
                </div>
                <h2 className="text-base font-bold tracking-tight" style={{ color: 'var(--d-text)' }}>
                  Pick an industry blueprint or skip to custom brief
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {onOpenShowcase && (
                <button
                  type="button"
                  onClick={onOpenShowcase}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
                  style={{
                    borderColor: 'var(--d-border)',
                    backgroundColor: 'var(--d-surface)',
                    color: 'var(--d-text-secondary)',
                  }}
                >
                  <Layers className="h-3.5 w-3.5" style={{ color: 'var(--d-primary)' }} />
                  Explore 100 Showcase
                </button>
              )}
              <button
                type="button"
                onClick={() => setScreen('brief_form')}
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
                style={{
                  backgroundColor: 'var(--d-primary)',
                  color: 'var(--d-primary-text)',
                }}
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div
            className="rounded-2xl border p-4 text-left"
            style={{
              borderColor: 'var(--d-border)',
              backgroundColor: 'var(--d-surface)',
              boxShadow: 'var(--d-shadow)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['Featured', ...STARTER_CATEGORIES, 'All'] as const).map((cat) => {
                  const active = !demoQuery.trim() && selectedCategory === cat;
                  const count =
                    cat === 'Featured'
                      ? FEATURED_DEMO_IDS.size
                      : cat === 'All'
                      ? STARTER_DEMOS.length
                      : STARTER_DEMOS.filter((d) => d.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setDemoQuery('');
                        setSelectedCategory(cat);
                      }}
                      className="rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--d-primary)' : 'var(--d-surface-muted)',
                        color: active ? 'var(--d-primary-text)' : 'var(--d-text-secondary)',
                      }}
                    >
                      {cat === 'Business & Finance'
                        ? 'Business'
                        : cat === 'Consumer & Media'
                        ? 'Consumer'
                        : cat === 'Industry & Mobility'
                        ? 'Industry'
                        : cat}{' '}
                      <span className="opacity-70 tabular-nums">({count})</span>
                    </button>
                  );
                })}
              </div>
              <div className="relative w-full sm:w-56">
                <Search
                  className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                  style={{ color: 'var(--d-text-muted)' }}
                />
                <input
                  type="text"
                  value={demoQuery}
                  onChange={(e) => setDemoQuery(e.target.value)}
                  placeholder="Search 26 templates..."
                  className="prism-focus-ring w-full rounded-lg border py-1.5 pl-8 pr-7 text-[11px] outline-none"
                  style={{
                    borderColor: 'var(--d-border)',
                    backgroundColor: 'var(--d-canvas)',
                    color: 'var(--d-text)',
                  }}
                />
                {demoQuery && (
                  <button
                    type="button"
                    onClick={() => setDemoQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                    style={{ color: 'var(--d-text-muted)' }}
                    aria-label="Clear template search"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibleDemos.length === 0 ? (
                <div className="col-span-full py-8 text-center text-xs" style={{ color: 'var(--d-text-muted)' }}>
                  No templates match “{demoQuery}”.
                </div>
              ) : (
                visibleDemos.map((ex) => {
                  const isSelected = selectedTemplateId === ex.id;
                  return (
                    <div
                      key={ex.id}
                      className="group flex flex-col justify-between rounded-xl border p-3.5 transition hover:-translate-y-0.5 hover:shadow-sm"
                      style={{
                        borderColor: isSelected ? 'var(--d-primary)' : 'var(--d-border)',
                        backgroundColor: isSelected ? 'var(--d-primary-soft)' : 'var(--d-canvas)',
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="rounded-md px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide"
                            style={{
                              backgroundColor: 'var(--d-surface)',
                              color: 'var(--d-text-muted)',
                            }}
                          >
                            {ex.category}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-medium tabular-nums" style={{ color: 'var(--d-text-muted)' }}>
                            <Layers className="h-3 w-3" />
                            10
                          </span>
                        </div>
                        <div className="mt-2 text-xs font-bold leading-snug" style={{ color: 'var(--d-text)' }}>
                          {ex.label}
                        </div>
                        <p className="mt-1 text-[11px] line-clamp-2 leading-snug" style={{ color: 'var(--d-text-muted)' }}>
                          {ex.brief.outcome || ex.brief.intent}
                        </p>
                        <TemplateWireframe demoId={ex.id} selected={isSelected} />
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2 border-t pt-2.5" style={{ borderColor: 'var(--d-border)' }}>
                        <button
                          type="button"
                          onClick={() => applyTemplate(ex)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold cursor-pointer hover:opacity-80"
                          style={{ color: isSelected ? 'var(--d-positive)' : 'var(--d-primary)' }}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3 w-3" />
                              Selected
                            </>
                          ) : (
                            'Use template →'
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewDemo(ex)}
                          className="text-[10px] font-medium cursor-pointer hover:underline"
                          style={{ color: 'var(--d-text-muted)' }}
                        >
                          Preview widgets
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div
              className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3.5"
              style={{ borderColor: 'var(--d-border)' }}
            >
              <div className="text-xs" style={{ color: 'var(--d-text-muted)' }}>
                {selectedTemplate ? (
                  <>
                    Selected template: <strong style={{ color: 'var(--d-text)' }}>{selectedTemplate.label}</strong>
                  </>
                ) : (
                  'Optional: select a starter template above or proceed directly with Next.'
                )}
              </div>
              <button
                type="button"
                onClick={() => setScreen('brief_form')}
                className="inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
                style={{
                  backgroundColor: 'var(--d-primary)',
                  color: 'var(--d-primary-text)',
                }}
              >
                Next: Customize Brief
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick-Peek Modal for a Demo's 10 Reusable Widgets */}
      {previewDemo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px]" onClick={() => setPreviewDemo(null)} />
          <div
            className="relative flex max-h-[82vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              backgroundColor: 'var(--d-surface)',
              borderColor: 'var(--d-border)',
              color: 'var(--d-text)',
            }}
          >
            <div className="flex items-start justify-between gap-3 border-b px-5 py-4" style={{ borderColor: 'var(--d-border)' }}>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--d-primary)' }}>
                  {previewDemo.category} · 10 reusable widgets
                </div>
                <h3 className="mt-0.5 text-base font-bold">{previewDemo.label}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDemo(null)}
                className="cursor-pointer rounded-lg p-1.5 hover:opacity-80"
                style={{ color: 'var(--d-text-muted)' }}
                aria-label="Close widget preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid flex-1 gap-2 overflow-y-auto p-4 sm:grid-cols-2">
              {previewWidgets.map((pw) => (
                <div
                  key={pw.id}
                  className="rounded-xl border p-2.5"
                  style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}
                >
                  <div className="flex items-center justify-between text-[10px] font-semibold" style={{ color: 'var(--d-text-muted)' }}>
                    <span style={{ color: 'var(--d-primary)' }}>{pw.kind}</span>
                    <span>{WIDGET_REGISTRY[pw.widget.type].label}</span>
                  </div>
                  <div className="mt-1 text-xs font-semibold leading-snug">{pw.widget.title}</div>
                  {pw.widget.subtitle && (
                    <div className="mt-0.5 line-clamp-1 text-[10px]" style={{ color: 'var(--d-text-muted)' }}>
                      {pw.widget.subtitle}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 border-t px-5 py-3" style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}>
              <button
                type="button"
                onClick={() => setPreviewDemo(null)}
                className="cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium"
                style={{ borderColor: 'var(--d-border)', color: 'var(--d-text-secondary)' }}
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  applyTemplate(previewDemo);
                  setPreviewDemo(null);
                  setScreen('brief_form');
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold"
                style={{ backgroundColor: 'var(--d-primary)', color: 'var(--d-primary-text)' }}
              >
                Use template &amp; Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SCREEN 3 — FINAL BRIEF CONFIGURATION & THEME/DENSITY SCREEN
      ════════════════════════════════════════════════════════════════════════ */}
      {screen === 'brief_form' && (
        <div className="prism-animate-in space-y-4">
          <BriefStepper
            currentStep={3}
            mode="plan"
            onStepClick={(step) => {
              if (step === 1) setScreen('home');
              if (step === 2) setScreen('templates');
            }}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setScreen('templates')}
                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
                style={{
                  borderColor: 'var(--d-border)',
                  backgroundColor: 'var(--d-surface)',
                  color: 'var(--d-text-secondary)',
                }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--d-primary)' }}>
                  Step 3 of 3 · Dashboard Brief &amp; Style
                </div>
                <h2 className="text-base font-bold tracking-tight" style={{ color: 'var(--d-text)' }}>
                  Configure context, metrics, theme &amp; density
                </h2>
              </div>
            </div>

            {selectedTemplate && (
              <span
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold"
                style={{ backgroundColor: 'var(--d-primary-soft)', color: 'var(--d-primary)' }}
              >
                <Check className="h-3 w-3" />
                Blueprint: {selectedTemplate.label}
              </span>
            )}
          </div>

          <form onSubmit={handleFormSubmit} className="grid gap-5 lg:grid-cols-12">
            {/* Left Column: Form Inputs */}
            <div
              className="space-y-6 rounded-2xl border p-5 sm:p-6 lg:col-span-8"
              style={{
                borderColor: 'var(--d-border)',
                backgroundColor: 'var(--d-surface)',
                boxShadow: 'var(--d-shadow)',
              }}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                    Context *
                  </label>
                  <textarea
                    required
                    minLength={3}
                    rows={3}
                    value={brief.context}
                    onChange={(e) => setBrief({ ...brief, context: e.target.value })}
                    placeholder="e.g., B2B SaaS platform selling Enterprise & SMB subscriptions across North America, EMEA, and APAC..."
                    className="prism-focus-ring w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      borderColor: 'var(--d-border)',
                      backgroundColor: 'var(--d-canvas)',
                      color: 'var(--d-text)',
                    }}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                    Intent &amp; Key Questions *
                  </label>
                  <textarea
                    required
                    minLength={3}
                    rows={2}
                    value={brief.intent}
                    onChange={(e) => setBrief({ ...brief, intent: e.target.value })}
                    placeholder="e.g., Track ARR growth, spot churn risk early, and compare regional conversion performance..."
                    className="prism-focus-ring w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      borderColor: 'var(--d-border)',
                      backgroundColor: 'var(--d-canvas)',
                      color: 'var(--d-text)',
                    }}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                    Desired Outcome / Decision
                  </label>
                  <input
                    type="text"
                    value={brief.outcome ?? ''}
                    onChange={(e) => setBrief({ ...brief, outcome: e.target.value })}
                    placeholder="e.g., Rebalance nurse shifts to cut ER wait under 24 min, or decide which city to expand next quarter…"
                    className="prism-focus-ring w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      borderColor: 'var(--d-border)',
                      backgroundColor: 'var(--d-canvas)',
                      color: 'var(--d-text)',
                    }}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                    Purpose
                  </label>
                  <select
                    value={brief.purpose}
                    onChange={(e) => setBrief({ ...brief, purpose: e.target.value as DashboardPurpose })}
                    className="prism-focus-ring w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      borderColor: 'var(--d-border)',
                      backgroundColor: 'var(--d-canvas)',
                      color: 'var(--d-text)',
                    }}
                  >
                    {PURPOSES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                    Target Audience
                  </label>
                  <input
                    type="text"
                    value={brief.audience}
                    onChange={(e) => setBrief({ ...brief, audience: e.target.value })}
                    placeholder="e.g., CEO, Product Team, Board of Directors"
                    className="prism-focus-ring w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      borderColor: 'var(--d-border)',
                      backgroundColor: 'var(--d-canvas)',
                      color: 'var(--d-text)',
                    }}
                  />
                </div>
              </div>

              {/* Key Metrics Tags */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                  Priority Metrics (optional)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={metricInput}
                    onChange={(e) => setMetricInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addMetric();
                      }
                    }}
                    placeholder="Add metric (e.g., Net Revenue Retention) and press Enter"
                    className="prism-focus-ring flex-1 rounded-xl border px-3.5 py-2 text-sm outline-none"
                    style={{
                      borderColor: 'var(--d-border)',
                      backgroundColor: 'var(--d-canvas)',
                      color: 'var(--d-text)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={addMetric}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl border px-3.5 py-2 text-xs font-semibold transition hover:opacity-85"
                    style={{
                      borderColor: 'var(--d-border)',
                      backgroundColor: 'var(--d-surface-muted)',
                      color: 'var(--d-text)',
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </div>
                {brief.keyMetrics.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {brief.keyMetrics.map((m) => (
                      <span
                        key={m}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                        style={{ backgroundColor: 'var(--d-primary-soft)', color: 'var(--d-primary)' }}
                      >
                        {m}
                        <button
                          type="button"
                          onClick={() => removeMetric(m)}
                          className="cursor-pointer hover:opacity-70"
                          aria-label={`Remove ${m}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Theme & Density */}
              <div className="grid gap-5 border-t pt-5 md:grid-cols-3" style={{ borderColor: 'var(--d-border)' }}>
                <div className="md:col-span-2">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                    Visual Theme
                  </label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    <button
                      type="button"
                      onClick={() => setBrief({ ...brief, preferredTheme: 'auto' })}
                      className="cursor-pointer rounded-xl border p-2.5 text-left transition"
                      style={{
                        borderColor: brief.preferredTheme === 'auto' ? 'var(--d-primary)' : 'var(--d-border)',
                        backgroundColor: brief.preferredTheme === 'auto' ? 'var(--d-primary-soft)' : 'var(--d-canvas)',
                      }}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--d-text)' }}>
                        <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--d-primary)' }} />
                        Auto-Select
                      </div>
                      <div className="mt-0.5 text-[10px]" style={{ color: 'var(--d-text-muted)' }}>
                        Matched to intent
                      </div>
                    </button>
                    {THEME_LIST.map((t) => {
                      const active = brief.preferredTheme === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setBrief({ ...brief, preferredTheme: t.id as ThemeId })}
                          className="cursor-pointer rounded-xl border p-2.5 text-left transition"
                          style={{
                            borderColor: active ? 'var(--d-primary)' : 'var(--d-border)',
                            backgroundColor: active ? 'var(--d-primary-soft)' : 'var(--d-canvas)',
                          }}
                        >
                          <div className="flex items-center gap-1">
                            {t.previewSwatches.map((hex, i) => (
                              <span
                                key={i}
                                className="h-3 w-3 rounded-full border border-black/10"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          <div className="mt-1.5 truncate text-xs font-semibold" style={{ color: 'var(--d-text)' }}>
                            {t.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                    Density
                  </label>
                  <div className="flex flex-col gap-2">
                    {(['compact', 'comfortable', 'spacious'] as Density[]).map((d) => {
                      const active = brief.density === d;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setBrief({ ...brief, density: d })}
                          className="cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold capitalize transition"
                          style={{
                            borderColor: active ? 'var(--d-primary)' : 'var(--d-border)',
                            backgroundColor: active ? 'var(--d-primary-soft)' : 'var(--d-canvas)',
                            color: active ? 'var(--d-primary)' : 'var(--d-text-secondary)',
                          }}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {error && (
                <div
                  className="rounded-xl border px-4 py-3 text-xs font-medium"
                  style={{
                    borderColor: 'var(--d-negative)',
                    backgroundColor: 'var(--d-negative-soft)',
                    color: 'var(--d-negative)',
                  }}
                >
                  {error}
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-1 lg:hidden">
                <button
                  type="button"
                  onClick={() => setScreen('templates')}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
                  style={{
                    borderColor: 'var(--d-border)',
                    backgroundColor: 'var(--d-canvas)',
                    color: 'var(--d-text-secondary)',
                  }}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>

                <button
                  type="submit"
                  disabled={loading || !brief.context.trim() || !brief.intent.trim()}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition hover:opacity-90 disabled:opacity-50"
                  style={{ backgroundColor: 'var(--d-primary)', color: 'var(--d-primary-text)' }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Proposing Plan…
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Propose Dashboard Plan
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Live Blueprint Summary Card */}
            <aside className="lg:col-span-4">
              <div
                className="sticky top-20 space-y-4 rounded-2xl border p-5"
                style={{
                  borderColor: 'var(--d-border)',
                  backgroundColor: 'var(--d-surface)',
                  boxShadow: 'var(--d-shadow)',
                }}
              >
                <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--d-border)' }}>
                  <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                    Blueprint Summary
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                    style={{ backgroundColor: 'var(--d-primary-soft)', color: 'var(--d-primary)' }}
                  >
                    {mode === 'live' ? 'Gemini Architect' : 'Demo Architect'}
                  </span>
                </div>

                {selectedTemplate && (
                  <div
                    className="rounded-xl border p-3"
                    style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--d-primary)' }}>
                      Starting Template
                    </div>
                    <div className="mt-0.5 text-xs font-bold" style={{ color: 'var(--d-text)' }}>
                      {selectedTemplate.label}
                    </div>
                    <TemplateWireframe demoId={selectedTemplate.id} selected />
                  </div>
                )}

                <dl className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <dt style={{ color: 'var(--d-text-muted)' }}>Purpose</dt>
                    <dd className="font-semibold text-right" style={{ color: 'var(--d-text)' }}>
                      {brief.purpose}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt style={{ color: 'var(--d-text-muted)' }}>Audience</dt>
                    <dd className="truncate font-semibold text-right max-w-[170px]" style={{ color: 'var(--d-text)' }}>
                      {brief.audience.trim() || 'Cross-functional team'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt style={{ color: 'var(--d-text-muted)' }}>Tracked Metrics</dt>
                    <dd className="tabular-nums font-semibold" style={{ color: 'var(--d-text)' }}>
                      {brief.keyMetrics.length > 0 ? `${brief.keyMetrics.length} pinned` : 'Auto-inferred'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt style={{ color: 'var(--d-text-muted)' }}>Theme &amp; Density</dt>
                    <dd className="font-semibold capitalize" style={{ color: 'var(--d-text)' }}>
                      {brief.preferredTheme === 'auto'
                        ? 'Auto'
                        : THEME_LIST.find((t) => t.id === brief.preferredTheme)?.name ?? brief.preferredTheme}{' '}
                      · {brief.density}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-2 border-t pt-4" style={{ borderColor: 'var(--d-border)' }}>
                  <button
                    type="submit"
                    disabled={loading || !brief.context.trim() || !brief.intent.trim()}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90 disabled:opacity-50"
                    style={{ backgroundColor: 'var(--d-primary)', color: 'var(--d-primary-text)' }}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Proposing Layout Plan…
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Propose Dashboard Plan
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreen('templates')}
                    className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition hover:opacity-85"
                    style={{
                      borderColor: 'var(--d-border)',
                      backgroundColor: 'var(--d-canvas)',
                      color: 'var(--d-text-secondary)',
                    }}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Templates
                  </button>
                </div>
              </div>
            </aside>
          </form>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          CORRESPONDING UPLOAD PAGE (UPLOAD DATA / JSON FROM SCREEN 1)
      ════════════════════════════════════════════════════════════════════════ */}
      {screen === 'upload' && (
        <div className="prism-animate-in space-y-4">
          <BriefStepper
            currentStep={2}
            mode="upload"
            onStepClick={(step) => {
              if (step === 1) setScreen('home');
            }}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setScreen('home')}
                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
                style={{
                  borderColor: 'var(--d-border)',
                  backgroundColor: 'var(--d-surface)',
                  color: 'var(--d-text-secondary)',
                }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--d-primary)' }}>
                  Smart Import · Data &amp; JSON
                </div>
                <h2 className="text-base font-bold tracking-tight" style={{ color: 'var(--d-text)' }}>
                  Restore a Prism dashboard or analyze structured data
                </h2>
              </div>
            </div>
          </div>

          <section
            className="space-y-6 rounded-2xl border p-5 sm:p-8"
            style={{
              borderColor: 'var(--d-border)',
              backgroundColor: 'var(--d-surface)',
              boxShadow: 'var(--d-shadow)',
            }}
            aria-label="Upload data or Prism dashboard JSON"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                  style={{ backgroundColor: 'var(--d-primary-soft)', color: 'var(--d-primary)' }}
                >
                  <FileSpreadsheet className="h-3 w-3" />
                  Smart Import · JSON Restore &amp; AI Analysis
                </div>
                <h3 className="mt-2 text-lg font-bold tracking-tight" style={{ color: 'var(--d-text)' }}>
                  Restore a Prism dashboard or analyze raw data
                </h3>
                <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--d-text-secondary)' }}>
                  Upload an exported <strong>Prism dashboard JSON</strong> to render the exact original dashboard immediately, or upload raw structured data (<strong>XLS, XLSX, ODS, CSV, TSV, JSON, JSONL, XML</strong>) to analyze the dataset and get recommended sections &amp; widgets from Gemini.
                </p>
              </div>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const f = e.dataTransfer.files?.[0];
                if (f) handleFile(f);
              }}
              onClick={() => !uploading && fileRef.current?.click()}
              className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-11 text-center transition"
              style={{
                borderColor: dragActive ? 'var(--d-primary)' : 'var(--d-border-strong)',
                backgroundColor: dragActive ? 'var(--d-primary-soft)' : 'var(--d-canvas)',
              }}
            >
              <input
                ref={fileRef}
                type="file"
                accept={SUPPORTED_UPLOAD_ACCEPT}
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                }}
              />
              {uploading ? (
                <Loader2 className="h-9 w-9 animate-spin" style={{ color: 'var(--d-primary)' }} />
              ) : (
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: 'var(--d-primary-soft)', color: 'var(--d-primary)' }}
                >
                  <Upload className="h-6 w-6" />
                </div>
              )}
              <div className="mt-4 text-sm font-semibold" style={{ color: 'var(--d-text)' }}>
                {uploadPhase === 'parsing'
                  ? 'Inspecting file & profiling dataset…'
                  : uploadPhase === 'analyzing'
                    ? 'Analyzing dataset & recommending sections/widgets with Gemini…'
                    : 'Drop a Prism JSON export or structured data file, or click to browse'}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs" style={{ color: 'var(--d-text-muted)' }}>
                <Database className="h-3.5 w-3.5" />
                JSON (Prism export or data) · XLS / XLSX / ODS · CSV / TSV · JSONL / XML (up to 4 MB on Vercel / 10 MB local)
              </div>
              {!uploading && (
                <div
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: 'var(--d-primary)', color: 'var(--d-primary-text)' }}
                >
                  Choose File
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              )}
            </div>

            {/* 1-Click Sample Datasets */}
            <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                  Or try a 1-click sample dataset
                </span>
                <span className="text-[10px]" style={{ color: 'var(--d-text-muted)' }}>
                  Profiles schema &amp; jumps straight to Plan Review
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {SAMPLE_DATASETS.map((sample) => (
                  <button
                    key={sample.filename}
                    type="button"
                    disabled={uploading}
                    onClick={() => handleSampleUpload(sample)}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition hover:opacity-85 disabled:opacity-50"
                    style={{
                      borderColor: 'var(--d-border)',
                      backgroundColor: 'var(--d-surface)',
                    }}
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold" style={{ color: 'var(--d-text)' }}>
                        {sample.label}
                      </div>
                      <div className="font-mono-num text-[10px]" style={{ color: 'var(--d-text-muted)' }}>
                        {sample.badge}
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--d-primary)' }} />
                  </button>
                ))}
              </div>
            </div>

            {uploadErr && (
              <div
                role="alert"
                className="rounded-xl border px-4 py-3 text-xs font-medium"
                style={{
                  borderColor: 'var(--d-negative)',
                  backgroundColor: 'var(--d-negative-soft)',
                  color: 'var(--d-negative)',
                }}
              >
                {uploadErr}
              </div>
            )}

            {/* Optional initial look before upload (used for raw dataset recommendations) */}
            <div className="grid gap-5 border-t pt-5 md:grid-cols-3" style={{ borderColor: 'var(--d-border)' }}>
              <div className="md:col-span-2">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                  Preferred Theme (for raw data)
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {THEME_LIST.map((t) => {
                    const active = uploadTheme === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setUploadTheme(t.id as ThemeId)}
                        className="cursor-pointer rounded-xl border p-2.5 text-left transition"
                        style={{
                          borderColor: active ? 'var(--d-primary)' : 'var(--d-border)',
                          backgroundColor: active ? 'var(--d-primary-soft)' : 'var(--d-canvas)',
                        }}
                      >
                        <div className="flex items-center gap-1">
                          {t.previewSwatches.map((hex, i) => (
                            <span
                              key={i}
                              className="h-3 w-3 rounded-full border border-black/10"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        <div className="mt-1.5 truncate text-xs font-semibold" style={{ color: 'var(--d-text)' }}>
                          {t.name}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-secondary)' }}>
                  Density (for raw data)
                </label>
                <div className="flex flex-col gap-2">
                  {(['compact', 'comfortable', 'spacious'] as Density[]).map((d) => {
                    const active = uploadDensity === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setUploadDensity(d)}
                        className="cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold capitalize transition"
                        style={{
                          borderColor: active ? 'var(--d-primary)' : 'var(--d-border)',
                          backgroundColor: active ? 'var(--d-primary-soft)' : 'var(--d-canvas)',
                          color: active ? 'var(--d-primary)' : 'var(--d-text-secondary)',
                        }}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid gap-3 border-t pt-4 text-xs sm:grid-cols-2" style={{ borderColor: 'var(--d-border)', color: 'var(--d-text-secondary)' }}>
              <div className="rounded-xl border p-3" style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}>
                <div className="font-semibold" style={{ color: 'var(--d-text)' }}>Prism Dashboard JSON Export</div>
                <div className="mt-0.5 text-[11px]" style={{ color: 'var(--d-text-muted)' }}>
                  Detected automatically and rendered verbatim in Studio with all original tabs, widgets, theme, layout, and data—ready to edit or save to Library.
                </div>
              </div>
              <div className="rounded-xl border p-3" style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}>
                <div className="font-semibold" style={{ color: 'var(--d-text)' }}>Raw Data (XLS, XLSX, CSV, JSON, XML…)</div>
                <div className="mt-0.5 text-[11px]" style={{ color: 'var(--d-text-muted)' }}>
                  Analyzed server-side (columns, types, ranges, nulls, aggregations), then Gemini recommends tailored sections &amp; widgets you can review and edit before generating.
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
