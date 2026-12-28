import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Database,
  FileSpreadsheet,
  Layers,
  Loader2,
  Plus,
  Search,
  Sparkles,
  Upload,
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

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(brief);
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      {/* ═══════════════════════════════════════════════════════════════════════
          SCREEN 1 — MAIN LANDING PAGE
      ════════════════════════════════════════════════════════════════════════ */}
      {screen === 'home' && (
        <div className="mx-auto max-w-3xl py-6 text-center sm:py-10">
          <div
            className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium"
            style={{
              borderColor: 'var(--d-border)',
              backgroundColor: 'var(--d-surface)',
              color: 'var(--d-text-secondary)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--d-primary)' }} />
            {mode === 'live' ? 'Powered by Gemini 3.6 Flash' : 'Demo Mode · Ready for GEMINI_API_KEY'}
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--d-text)' }}>
            Design a sleek dashboard from your intent
          </h1>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--d-text-secondary)' }}>
            Describe your intent for an AI plan, restore a Prism dashboard JSON export, or upload XLS / XLSX / CSV / structured data for Gemini analysis &amp; widget recommendations.
          </p>

          {/* Primary Action Switcher */}
          <div
            className="mx-auto mt-7 grid max-w-xl grid-cols-1 gap-2 rounded-2xl border p-1.5 sm:grid-cols-2"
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
              className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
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
              className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
              style={{
                backgroundColor: 'transparent',
                color: 'var(--d-text-secondary)',
              }}
            >
              <Upload className="h-4 w-4" />
              Upload Data / JSON
            </button>
          </div>

          {onOpenShowcase && (
            <div
              className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left"
              style={{
                borderColor: 'var(--d-primary)',
                backgroundColor: 'var(--d-primary-soft)',
              }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold" style={{ color: 'var(--d-text)' }}>
                  <Layers className="h-4 w-4 shrink-0" style={{ color: 'var(--d-primary)' }} />
                  <span>100 Best Industry Dashboards Showcase · React + Vercel Ready</span>
                </div>
                <p className="mt-0.5 text-[11px]" style={{ color: 'var(--d-text-secondary)' }}>
                  Explore 100 deeply researched multi-template Tremor dashboards across 10 industries — open in Studio or download instant Vercel ZIP / Drop-In TSX bundles.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenShowcase}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
                style={{
                  backgroundColor: 'var(--d-primary)',
                  color: 'var(--d-primary-text)',
                }}
              >
                Browse 100 Dashboards
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SCREEN 2 — STARTER TEMPLATES SELECTION SCREEN (STEP 2 -> NEXT TO BRIEF FORM)
      ════════════════════════════════════════════════════════════════════════ */}
      {screen === 'templates' && (
        <div className="space-y-4">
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
                  Step 2 of 3 · Starter Templates
                </div>
                <h2 className="text-base font-bold tracking-tight" style={{ color: 'var(--d-text)' }}>
                  Pick an industry template or skip to custom brief
                </h2>
              </div>
            </div>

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
                      <span className="opacity-70">({count})</span>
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
                  className="w-full rounded-lg border py-1.5 pl-8 pr-7 text-[11px] outline-none"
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

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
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
                      className="group flex flex-col justify-between rounded-xl border p-3 transition hover:shadow-sm"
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
                              backgroundColor: 'var(--d-surface-muted)',
                              color: 'var(--d-text-muted)',
                            }}
                          >
                            {ex.category}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-medium" style={{ color: 'var(--d-text-muted)' }}>
                            <Layers className="h-3 w-3" />
                            10
                          </span>
                        </div>
                        <div className="mt-1.5 text-xs font-semibold leading-snug" style={{ color: 'var(--d-text)' }}>
                          {ex.label}
                        </div>
                        <p className="mt-1 text-[11px] line-clamp-2 leading-snug" style={{ color: 'var(--d-text-muted)' }}>
                          {ex.brief.outcome || ex.brief.intent}
                        </p>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between gap-2 border-t pt-2" style={{ borderColor: 'var(--d-border)' }}>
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
                Next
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
        <div className="space-y-4">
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
                Template: {selectedTemplate.label}
              </span>
            )}
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="space-y-6 rounded-2xl border p-5 sm:p-8"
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
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2"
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
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2"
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
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2"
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
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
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
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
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
                  className="flex-1 rounded-xl border px-3.5 py-2 text-sm outline-none"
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
            <div className="grid gap-5 md:grid-cols-3">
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

            <div className="flex items-center justify-between gap-3 pt-2">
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
                Back to Templates
              </button>

              <button
                type="submit"
                disabled={loading || !brief.context.trim() || !brief.intent.trim()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition hover:opacity-90 disabled:opacity-50"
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
            </div>
          </form>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          CORRESPONDING UPLOAD PAGE (UPLOAD DATA / JSON FROM SCREEN 1)
      ════════════════════════════════════════════════════════════════════════ */}
      {screen === 'upload' && (
        <div className="space-y-4">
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
              className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition"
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
