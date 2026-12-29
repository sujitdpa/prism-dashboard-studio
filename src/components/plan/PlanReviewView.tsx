import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Database,
  Hash,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
  Type,
  Zap,
} from 'lucide-react';
import {
  ARCHETYPE_LIST,
  LAYOUT_ARCHETYPES,
  resolveTremorBlockId,
  THEME_LIST,
  TREMOR_BLOCK_CATALOG,
  WIDGET_REGISTRY,
  WIDGET_TYPES,
  type DashboardPlan,
  type DatasetProfile,
  type LayoutArchetype,
  type ThemeId,
  type WidgetType,
} from '@shared/index.js';
import { BriefStepper } from '../brief/BriefStepper.js';

interface PlanReviewViewProps {
  plan: DashboardPlan;
  onChange: (next: DashboardPlan) => void;
  onBack: () => void;
  onGenerate: () => Promise<void>;
  loading: boolean;
  error: string | null;
  source: 'gemini' | 'demo';
  datasetProfile?: DatasetProfile | null;
  onRenderInstant?: () => void;
}

export const PlanReviewView: React.FC<PlanReviewViewProps> = ({
  plan,
  onChange,
  onBack,
  onGenerate,
  loading,
  error,
  source,
  datasetProfile,
  onRenderInstant,
}) => {
  const totalWidgets = plan.tabs.reduce((sum, t) => sum + t.widgets.length, 0);

  const updateTab = (tabId: string, updater: (t: DashboardPlan['tabs'][number]) => DashboardPlan['tabs'][number]) => {
    onChange({
      ...plan,
      tabs: plan.tabs.map((t) => (t.id === tabId ? updater(t) : t)),
    });
  };

  const removeTab = (tabId: string) => {
    if (plan.tabs.length <= 1) return;
    onChange({ ...plan, tabs: plan.tabs.filter((t) => t.id !== tabId) });
  };

  const addWidget = (tabId: string) => {
    const newId = `w_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    updateTab(tabId, (t) => ({
      ...t,
      widgets: [
        ...t.widgets,
        {
          id: newId,
          title: 'New Tremor Block Widget',
          type: 'tremor_block',
          blockId: 'kpi_goal_card',
          selectionMode: 'tremor_default',
          sizeHint: 'md',
          rationale: 'Headline KPI performance tracked against target goal and prior period.',
        },
      ],
    }));
    window.setTimeout(() => {
      const el = document.getElementById(`plan-widget-title-${newId}`) as HTMLInputElement | null;
      el?.focus();
      el?.select();
    }, 0);
  };

  return (
    <div className="prism-animate-in mx-auto max-w-5xl px-4 py-7 sm:px-6">
      <BriefStepper
        currentStep={4}
        mode={datasetProfile ? 'upload' : 'plan'}
        onStepClick={(step) => {
          if (step < 4) onBack();
        }}
      />

      {/* Sticky Top Action Bar */}
      <div
        className="sticky top-[62px] z-20 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 prism-glass-bar"
        style={{
          borderColor: 'var(--d-border)',
          boxShadow: 'var(--d-shadow)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer transition hover:opacity-85"
            style={{
              borderColor: 'var(--d-border)',
              backgroundColor: 'var(--d-surface)',
              color: 'var(--d-text-secondary)',
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {datasetProfile ? 'Back to Upload' : 'Edit Brief'}
          </button>
          <div className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--d-text-muted)' }}>
            <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--d-primary)' }} />
            <span>
              {source === 'gemini' ? 'Gemini Architect' : 'Demo Architect'} ·{' '}
              <strong className="tabular-nums" style={{ color: 'var(--d-text)' }}>
                {totalWidgets} widgets
              </strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onRenderInstant && (
            <button
              type="button"
              onClick={onRenderInstant}
              className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
              style={{
                borderColor: 'var(--d-border)',
                backgroundColor: 'var(--d-surface)',
                color: 'var(--d-text)',
              }}
            >
              <Zap className="h-3.5 w-3.5" style={{ color: 'var(--d-primary)' }} />
              Render Instantly
            </button>
          )}
          <button
            type="button"
            onClick={onGenerate}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-semibold transition hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: 'var(--d-primary)', color: 'var(--d-primary-text)' }}
          >
            {loading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Generating…
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5" />
                Generate Studio
              </>
            )}
          </button>
        </div>
      </div>

      {datasetProfile && (() => {
        const numericCols = datasetProfile.columns.filter((c) => ['number', 'currency', 'percent'].includes(c.inferredType));
        const categoryCols = datasetProfile.columns.filter((c) => c.inferredType === 'category' || c.inferredType === 'geo');
        const dateCols = datasetProfile.columns.filter((c) => c.inferredType === 'date');
        const nullCols = datasetProfile.columns.filter((c) => c.nullRate >= 0.1).sort((a, b) => b.nullRate - a.nullRate);
        return (
          <section
            className="mb-6 rounded-2xl border p-5"
            style={{
              borderColor: 'color-mix(in srgb, var(--d-primary) 45%, var(--d-border))',
              backgroundColor: 'var(--d-surface)',
              boxShadow: 'var(--d-shadow)',
            }}
            aria-label="Analyzed dataset summary"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--d-primary)' }}>
                  <Database className="h-3.5 w-3.5" />
                  Schema Health &amp; Dataset Analyzed
                </div>
                <h2 className="mt-1 text-base font-bold" style={{ color: 'var(--d-text)' }}>
                  {datasetProfile.filename}
                </h2>
                <p className="mt-0.5 text-xs tabular-nums" style={{ color: 'var(--d-text-secondary)' }}>
                  {datasetProfile.rowCount.toLocaleString()} rows · {datasetProfile.columnCount} columns ·{' '}
                  {numericCols.length} numeric, {categoryCols.length} categorical
                  {dateCols.length > 0 ? `, ${dateCols.length} date` : ''}
                  {datasetProfile.dateRange ? ` (${datasetProfile.dateRange.min} – ${datasetProfile.dateRange.max})` : ''}
                </p>
              </div>
              {onRenderInstant && (
                <button
                  type="button"
                  onClick={onRenderInstant}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
                  style={{
                    borderColor: 'var(--d-border)',
                    backgroundColor: 'var(--d-canvas)',
                    color: 'var(--d-text)',
                  }}
                >
                  <Zap className="h-3.5 w-3.5" style={{ color: 'var(--d-primary)' }} />
                  Render Instantly (Skip Plan)
                </button>
              )}
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {datasetProfile.columns.slice(0, 14).map((col) => {
                const isNum = ['number', 'currency', 'percent'].includes(col.inferredType);
                const isDate = col.inferredType === 'date';
                return (
                  <span
                    key={col.name}
                    className="inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-medium"
                    style={{
                      borderColor: 'var(--d-border)',
                      backgroundColor: 'var(--d-canvas)',
                      color: 'var(--d-text)',
                    }}
                  >
                    {isNum ? (
                      <Hash className="h-2.5 w-2.5" style={{ color: 'var(--d-primary)' }} />
                    ) : isDate ? (
                      <Calendar className="h-2.5 w-2.5" style={{ color: 'var(--d-accent)' }} />
                    ) : (
                      <Type className="h-2.5 w-2.5" style={{ color: 'var(--d-text-muted)' }} />
                    )}
                    <span className="font-mono-num">{col.name}</span>
                    <span className="text-[10px] opacity-60">{col.inferredType}</span>
                  </span>
                );
              })}
              {datasetProfile.columns.length > 14 && (
                <span className="self-center px-1 text-[11px] tabular-nums" style={{ color: 'var(--d-text-muted)' }}>
                  +{datasetProfile.columns.length - 14} more
                </span>
              )}
            </div>

            {nullCols.length > 0 && (
              <div
                className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-[11px]"
                style={{
                  backgroundColor: 'var(--d-warning-soft)',
                  color: 'var(--d-warning)',
                }}
              >
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span>
                  Missing data detected in{' '}
                  {nullCols
                    .slice(0, 3)
                    .map((c) => `${c.name} (${Math.round(c.nullRate * 100)}%)`)
                    .join(', ')}
                  {nullCols.length > 3 ? ` +${nullCols.length - 3} more` : ''}.
                </span>
              </div>
            )}
          </section>
        );
      })()}

      {/* Header metadata editor */}
      <div
        className="mb-6 rounded-2xl border p-5 sm:p-6"
        style={{
          borderColor: 'var(--d-border)',
          backgroundColor: 'var(--d-surface)',
          boxShadow: 'var(--d-shadow)',
        }}
      >
        <div className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2 space-y-3">
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-muted)' }}>
                Dashboard Title
              </label>
              <input
                type="text"
                value={plan.title}
                onChange={(e) => onChange({ ...plan, title: e.target.value })}
                className="mt-1 w-full rounded-xl border px-3 py-2 text-lg font-bold tracking-tight outline-none"
                style={{
                  borderColor: 'var(--d-border)',
                  backgroundColor: 'var(--d-canvas)',
                  color: 'var(--d-text)',
                }}
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-muted)' }}>
                Subtitle
              </label>
              <input
                type="text"
                value={plan.subtitle}
                onChange={(e) => onChange({ ...plan, subtitle: e.target.value })}
                className="mt-1 w-full rounded-xl border px-3 py-1.5 text-sm outline-none"
                style={{
                  borderColor: 'var(--d-border)',
                  backgroundColor: 'var(--d-canvas)',
                  color: 'var(--d-text-secondary)',
                }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-muted)' }}>
              Recommended Theme
            </label>
            <select
              value={plan.recommendedTheme}
              onChange={(e) => onChange({ ...plan, recommendedTheme: e.target.value as ThemeId })}
              className="w-full rounded-xl border px-3 py-2 text-sm font-medium outline-none"
              style={{
                borderColor: 'var(--d-border)',
                backgroundColor: 'var(--d-canvas)',
                color: 'var(--d-text)',
              }}
            >
              {THEME_LIST.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--d-text-muted)' }}>
              {plan.themeRationale}
            </p>
            <div className="pt-2">
              <label className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--d-text-muted)' }}>
                Layout Archetype
              </label>
              <select
                value={plan.layoutArchetype || 'executive_briefing'}
                onChange={(e) =>
                  onChange({
                    ...plan,
                    layoutArchetype: e.target.value as LayoutArchetype,
                    archetypeRationale: LAYOUT_ARCHETYPES[e.target.value as LayoutArchetype].tagline,
                  })
                }
                className="mt-1 w-full rounded-xl border px-3 py-2 text-sm font-medium outline-none"
                style={{
                  borderColor: 'var(--d-border)',
                  backgroundColor: 'var(--d-canvas)',
                  color: 'var(--d-text)',
                }}
              >
                {ARCHETYPE_LIST.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--d-text-muted)' }}>
                {plan.archetypeRationale ||
                  LAYOUT_ARCHETYPES[plan.layoutArchetype || 'executive_briefing'].tagline}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs editor */}
      <div className="space-y-4">
        {plan.tabs.map((tab, tabIdx) => (
          <div
            key={tab.id}
            className="rounded-2xl border p-5"
            style={{
              borderColor: 'var(--d-border)',
              backgroundColor: 'var(--d-surface)',
              boxShadow: 'var(--d-shadow)',
            }}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-1 items-start gap-3 min-w-[220px]">
                <span
                  className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                  style={{ backgroundColor: 'var(--d-primary-soft)', color: 'var(--d-primary)' }}
                >
                  {tabIdx + 1}
                </span>
                <div className="flex-1 min-w-0 space-y-1">
                  <input
                    type="text"
                    value={tab.label}
                    aria-label={`Section ${tabIdx + 1} heading`}
                    placeholder="Section heading..."
                    onChange={(e) => updateTab(tab.id, (t) => ({ ...t, label: e.target.value }))}
                    className="w-full max-w-sm rounded-lg border border-transparent bg-transparent px-2 py-0.5 -ml-2 text-base font-semibold outline-none transition hover:border-slate-300/60 focus:border-indigo-500/60 focus:bg-[var(--d-canvas)]"
                    style={{ color: 'var(--d-text)' }}
                  />
                  <input
                    type="text"
                    value={tab.purpose}
                    aria-label={`Section ${tabIdx + 1} description`}
                    placeholder="Describe what this section covers..."
                    onChange={(e) => updateTab(tab.id, (t) => ({ ...t, purpose: e.target.value }))}
                    className="w-full rounded-lg border border-transparent bg-transparent px-2 py-0.5 -ml-2 text-xs outline-none transition hover:border-slate-300/60 focus:border-indigo-500/60 focus:bg-[var(--d-canvas)]"
                    style={{ color: 'var(--d-text-muted)' }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => addWidget(tab.id)}
                  className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer"
                  style={{
                    borderColor: 'var(--d-border)',
                    backgroundColor: 'var(--d-canvas)',
                    color: 'var(--d-text-secondary)',
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Widget
                </button>
                {plan.tabs.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTab(tab.id)}
                    className="rounded-lg border p-1.5 hover:opacity-80 cursor-pointer"
                    style={{ borderColor: 'var(--d-border)', color: 'var(--d-negative)' }}
                    title="Delete section"
                    aria-label={`Delete section ${tab.label}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {tab.widgets.map((w) => (
                <div
                  key={w.id}
                  className="flex flex-col gap-2.5 rounded-xl border p-3.5"
                  style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}
                >
                  <div className="flex items-center gap-2">
                    <input
                      id={`plan-widget-title-${w.id}`}
                      type="text"
                      value={w.title}
                      aria-label="Widget heading"
                      placeholder="Enter widget heading..."
                      onChange={(e) =>
                        updateTab(tab.id, (t) => ({
                          ...t,
                          widgets: t.widgets.map((item) =>
                            item.id === w.id ? { ...item, title: e.target.value } : item
                          ),
                        }))
                      }
                      className="flex-1 min-w-0 rounded-lg border px-2.5 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/30"
                      style={{
                        borderColor: 'var(--d-border)',
                        backgroundColor: 'var(--d-surface)',
                        color: 'var(--d-text)',
                      }}
                    />
                    {tab.widgets.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          updateTab(tab.id, (t) => ({
                            ...t,
                            widgets: t.widgets.filter((item) => item.id !== w.id),
                          }))
                        }
                        className="rounded-md p-1 opacity-60 hover:opacity-100 cursor-pointer"
                        style={{ color: 'var(--d-negative)' }}
                        title="Delete widget"
                        aria-label={`Delete ${w.title}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={2}
                    value={w.rationale}
                    aria-label={`Subtitle and description for ${w.title}`}
                    placeholder="Write a descriptive subtitle (metric, timeframe, comparison, or decision goal)..."
                    onChange={(e) =>
                      updateTab(tab.id, (t) => ({
                        ...t,
                        widgets: t.widgets.map((item) =>
                          item.id === w.id ? { ...item, rationale: e.target.value } : item
                        ),
                      }))
                    }
                    className="w-full resize-none rounded-lg border px-2.5 py-1.5 text-[11px] leading-relaxed outline-none focus:ring-2 focus:ring-indigo-500/30"
                    style={{
                      borderColor: 'var(--d-border)',
                      backgroundColor: 'var(--d-surface)',
                      color: 'var(--d-text-secondary)',
                    }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <select
                        value={w.type}
                        aria-label={`Widget type for ${w.title}`}
                        onChange={(e) => {
                          const nextType = e.target.value as WidgetType;
                          updateTab(tab.id, (t) => ({
                            ...t,
                            widgets: t.widgets.map((item) => {
                              if (item.id !== w.id) return item;
                              if (nextType === 'tremor_block') {
                                return {
                                  ...item,
                                  type: nextType,
                                  blockId:
                                    item.blockId ||
                                    resolveTremorBlockId(undefined, item.title) ||
                                    'kpi_goal_card',
                                  selectionMode: 'tremor_default' as const,
                                };
                              }
                              return {
                                ...item,
                                type: nextType,
                                blockId: undefined,
                                selectionMode: 'prism_fallback' as const,
                              };
                            }),
                          }));
                        }}
                        className="rounded-lg border px-2 py-1 text-[11px] font-medium outline-none cursor-pointer"
                        style={{
                          borderColor: 'var(--d-border)',
                          backgroundColor: 'var(--d-surface)',
                          color: 'var(--d-text)',
                        }}
                      >
                        {WIDGET_TYPES.map((wt) => (
                          <option key={wt} value={wt}>
                            {WIDGET_REGISTRY[wt].label}
                          </option>
                        ))}
                      </select>

                      {w.type === 'tremor_block' && (
                        <select
                          value={w.blockId || 'kpi_goal_card'}
                          aria-label={`Tremor block for ${w.title}`}
                          onChange={(e) =>
                            updateTab(tab.id, (t) => ({
                              ...t,
                              widgets: t.widgets.map((item) =>
                                item.id === w.id
                                  ? {
                                      ...item,
                                      blockId: e.target.value,
                                      selectionMode: 'tremor_default' as const,
                                    }
                                  : item
                              ),
                            }))
                          }
                          className="max-w-[190px] rounded-lg border px-2 py-1 text-[11px] font-medium outline-none cursor-pointer"
                          style={{
                            borderColor: 'var(--d-primary)',
                            backgroundColor: 'var(--d-surface)',
                            color: 'var(--d-text)',
                          }}
                        >
                          {TREMOR_BLOCK_CATALOG.map((b) => (
                            <option key={b.id} value={b.id}>
                              [{b.category}] {b.name}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor:
                          w.type === 'tremor_block'
                            ? 'var(--d-primary-soft)'
                            : 'var(--d-surface-muted)',
                        color:
                          w.type === 'tremor_block'
                            ? 'var(--d-primary)'
                            : 'var(--d-text-muted)',
                      }}
                    >
                      {w.type === 'tremor_block'
                        ? 'Tremor Default'
                        : w.selectionMode === 'prism_fallback'
                          ? 'Prism Fallback'
                          : WIDGET_REGISTRY[w.type].category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {error && (
        <div
          className="mt-4 rounded-xl border px-4 py-3 text-xs font-medium"
          style={{
            borderColor: 'var(--d-negative)',
            backgroundColor: 'var(--d-negative-soft)',
            color: 'var(--d-negative)',
          }}
        >
          {error}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div
          className="text-xs font-medium"
          style={{ color: 'var(--d-text-muted)' }}
        >
          Single-page dashboard ·{' '}
          <strong style={{ color: 'var(--d-text)' }}>
            {plan.tabs.reduce((sum, t) => sum + t.widgets.length, 0)} widgets
          </strong>
        </div>

        <button
          type="button"
          onClick={onGenerate}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition hover:opacity-90 disabled:opacity-50 cursor-pointer"
          style={{ backgroundColor: 'var(--d-primary)', color: 'var(--d-primary-text)' }}
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating Interactive Dashboard…
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Approve Plan & Generate Studio
            </>
          )}
        </button>
      </div>
    </div>
  );
};
