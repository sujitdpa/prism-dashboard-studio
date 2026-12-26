import React from 'react';
import {
  ArrowLeft,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  ARCHETYPE_LIST,
  LAYOUT_ARCHETYPES,
  THEME_LIST,
  WIDGET_REGISTRY,
  WIDGET_TYPES,
  type DashboardPlan,
  type LayoutArchetype,
  type ThemeId,
  type WidgetType,
} from '@shared/index.js';

interface PlanReviewViewProps {
  plan: DashboardPlan;
  onChange: (next: DashboardPlan) => void;
  onBack: () => void;
  onGenerate: () => Promise<void>;
  loading: boolean;
  error: string | null;
  source: 'gemini' | 'demo';
}

export const PlanReviewView: React.FC<PlanReviewViewProps> = ({
  plan,
  onChange,
  onBack,
  onGenerate,
  loading,
  error,
  source,
}) => {
  const updateTab = (tabId: string, updater: (t: DashboardPlan['tabs'][number]) => DashboardPlan['tabs'][number]) => {
    onChange({
      ...plan,
      tabs: plan.tabs.map((t) => (t.id === tabId ? updater(t) : t)),
    });
  };

  const addTab = () => {
    if (plan.tabs.length >= 12) return;
    const id = `tab_custom_${Date.now()}`;
    onChange({
      ...plan,
      tabs: [
        ...plan.tabs,
        {
          id,
          label: `Section ${plan.tabs.length + 1}`,
          icon: 'bar-chart-3',
          purpose: 'Additional analytical breakdown.',
          widgets: [
            {
              id: `w_custom_${Date.now()}`,
              title: 'Key Metric Breakdown',
              type: 'bar',
              sizeHint: 'lg',
              rationale: 'Added manually during plan review.',
            },
          ],
        },
      ],
    });
  };

  const removeTab = (tabId: string) => {
    if (plan.tabs.length <= 1) return;
    onChange({ ...plan, tabs: plan.tabs.filter((t) => t.id !== tabId) });
  };

  const addWidget = (tabId: string) => {
    updateTab(tabId, (t) => ({
      ...t,
      widgets: [
        ...t.widgets,
        {
          id: `w_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          title: 'New Insight Widget',
          type: 'bar',
          sizeHint: 'md',
          rationale: 'Custom widget added in plan review.',
        },
      ],
    }));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer"
          style={{
            borderColor: 'var(--d-border)',
            backgroundColor: 'var(--d-surface)',
            color: 'var(--d-text-secondary)',
          }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Edit Brief
        </button>
        <div className="inline-flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--d-text-muted)' }}>
          <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--d-primary)' }} />
          {source === 'gemini' ? 'Plan proposed by Gemini' : 'Plan proposed by Demo Architect'}
        </div>
      </div>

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
              <div className="flex flex-1 items-center gap-3 min-w-[200px]">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                  style={{ backgroundColor: 'var(--d-primary-soft)', color: 'var(--d-primary)' }}
                >
                  {tabIdx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <input
                    type="text"
                    value={tab.label}
                    onChange={(e) => updateTab(tab.id, (t) => ({ ...t, label: e.target.value }))}
                    className="w-full max-w-xs bg-transparent text-base font-semibold outline-none"
                    style={{ color: 'var(--d-text)' }}
                  />
                  <input
                    type="text"
                    value={tab.purpose}
                    onChange={(e) => updateTab(tab.id, (t) => ({ ...t, purpose: e.target.value }))}
                    className="w-full bg-transparent text-xs outline-none"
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
                    title="Remove tab"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {tab.widgets.map((w) => (
                <div
                  key={w.id}
                  className="flex flex-col gap-2 rounded-xl border p-3"
                  style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={w.title}
                      onChange={(e) =>
                        updateTab(tab.id, (t) => ({
                          ...t,
                          widgets: t.widgets.map((item) =>
                            item.id === w.id ? { ...item, title: e.target.value } : item
                          ),
                        }))
                      }
                      className="flex-1 min-w-0 bg-transparent text-xs font-semibold outline-none"
                      style={{ color: 'var(--d-text)' }}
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
                        className="opacity-50 hover:opacity-100 cursor-pointer"
                        style={{ color: 'var(--d-text-muted)' }}
                        aria-label={`Remove ${w.title}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={w.type}
                      onChange={(e) =>
                        updateTab(tab.id, (t) => ({
                          ...t,
                          widgets: t.widgets.map((item) =>
                            item.id === w.id ? { ...item, type: e.target.value as WidgetType } : item
                          ),
                        }))
                      }
                      className="rounded-lg border px-2 py-1 text-[11px] font-medium outline-none"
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
                    <span className="text-[11px] truncate" style={{ color: 'var(--d-text-muted)' }}>
                      {w.rationale}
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
        <button
          type="button"
          onClick={addTab}
          disabled={plan.tabs.length >= 12}
          className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold disabled:opacity-40 cursor-pointer"
          style={{
            borderColor: 'var(--d-border)',
            backgroundColor: 'var(--d-surface)',
            color: 'var(--d-text)',
          }}
        >
          <Plus className="h-4 w-4" />
          Add View ({plan.tabs.length}/12)
        </button>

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
