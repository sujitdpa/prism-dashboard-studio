import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  Layers,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  DOMAIN_WIDGET_LIBRARY,
  getWidgetsForDemo,
  matchDemoIdForDashboard,
  searchDomainWidgets,
  STARTER_CATEGORIES,
  STARTER_DEMOS,
  WIDGET_PRESET_KINDS,
  WIDGET_REGISTRY,
  type DomainWidgetPreset,
  type StarterCategory,
  type ThemeTokens,
  type WidgetPresetKind,
} from '@shared/index.js';

type DrawerTab = 'recommended' | 'browse' | 'search';

interface WidgetLibraryDrawerProps {
  dashboardTitle: string;
  dashboardContext: string;
  activeTabLabel: string;
  theme: ThemeTokens;
  onAddWidget: (preset: DomainWidgetPreset) => void;
  onClose: () => void;
}

const KIND_BADGE_STYLE = (kind: WidgetPresetKind, theme: ThemeTokens) => {
  switch (kind) {
    case 'KPI':
      return { bg: theme.colors.positiveSoft, fg: theme.colors.positive };
    case 'Graphic':
      return { bg: theme.colors.primarySoft, fg: theme.colors.primary };
    case 'Insight':
      return { bg: theme.colors.warningSoft, fg: theme.colors.warning };
    case 'Table':
      return { bg: theme.colors.surfaceMuted, fg: theme.colors.textSecondary };
    default:
      return { bg: theme.colors.surfaceMuted, fg: theme.colors.text };
  }
};

export const WidgetLibraryDrawer: React.FC<WidgetLibraryDrawerProps> = ({
  dashboardTitle,
  dashboardContext,
  activeTabLabel,
  theme,
  onAddWidget,
  onClose,
}) => {
  const matchedDemoId = useMemo(
    () => matchDemoIdForDashboard(dashboardTitle, dashboardContext),
    [dashboardTitle, dashboardContext]
  );
  const matchedDemo = useMemo(
    () => STARTER_DEMOS.find((d) => d.id === matchedDemoId) || STARTER_DEMOS[0],
    [matchedDemoId]
  );

  const [tab, setTab] = useState<DrawerTab>('recommended');
  const [selectedCategory, setSelectedCategory] = useState<StarterCategory>(matchedDemo.category);
  const [selectedDemoId, setSelectedDemoId] = useState<string>(matchedDemo.id);
  const [kindFilter, setKindFilter] = useState<'All' | WidgetPresetKind>('All');
  const [query, setQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(20);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const demosInCategory = useMemo(
    () => STARTER_DEMOS.filter((d) => d.category === selectedCategory),
    [selectedCategory]
  );

  const handleSelectCategory = (cat: StarterCategory) => {
    setSelectedCategory(cat);
    const first = STARTER_DEMOS.find((d) => d.category === cat);
    if (first) setSelectedDemoId(first.id);
    setKindFilter('All');
  };

  const activeDemoForBrowse = useMemo(
    () => STARTER_DEMOS.find((d) => d.id === selectedDemoId) || demosInCategory[0],
    [selectedDemoId, demosInCategory]
  );

  const items = useMemo(() => {
    if (tab === 'recommended') {
      const base = getWidgetsForDemo(matchedDemo.id);
      return kindFilter === 'All' ? base : base.filter((w) => w.kind === kindFilter);
    }
    if (tab === 'browse') {
      const base = getWidgetsForDemo(activeDemoForBrowse?.id || matchedDemo.id);
      return kindFilter === 'All' ? base : base.filter((w) => w.kind === kindFilter);
    }
    return searchDomainWidgets(query, {
      kind: kindFilter,
      limit: visibleLimit,
    });
  }, [tab, matchedDemo.id, activeDemoForBrowse?.id, kindFilter, query, visibleLimit]);

  const totalSearchMatches = useMemo(() => {
    if (tab !== 'search') return 0;
    return searchDomainWidgets(query, { kind: kindFilter, limit: 500 }).length;
  }, [tab, query, kindFilter]);

  const handleAdd = (preset: DomainWidgetPreset) => {
    onAddWidget(preset);
    setAddedIds((prev) => ({ ...prev, [preset.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = { ...prev };
        delete next[preset.id];
        return next;
      });
    }, 1500);
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside
        className="relative flex h-full w-full max-w-md flex-col border-l shadow-2xl"
        style={{
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          color: theme.colors.text,
        }}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between gap-3 border-b px-5 py-4"
          style={{ borderColor: theme.colors.border }}
        >
          <div>
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4" style={{ color: theme.colors.primary }} />
              <h2 className="text-sm font-bold tracking-tight">Reusable Widget Library</h2>
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: theme.colors.surfaceMuted,
                  color: theme.colors.textMuted,
                }}
              >
                {DOMAIN_WIDGET_LIBRARY.length}
              </span>
            </div>
            <p className="mt-1 text-[11px]" style={{ color: theme.colors.textMuted }}>
              Add directly to <strong style={{ color: theme.colors.textSecondary }}>{activeTabLabel}</strong> — starting with your 10 matched widgets
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 hover:opacity-80 cursor-pointer"
            style={{ color: theme.colors.textMuted }}
            aria-label="Close widget library"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Progressive Scope Tabs */}
        <div
          className="grid grid-cols-3 gap-1 border-b p-2"
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
        >
          {([
            { id: 'recommended', label: 'For This View (10)', Icon: Sparkles },
            { id: 'browse', label: 'By Industry', Icon: Layers },
            { id: 'search', label: 'Search All', Icon: Search },
          ] as const).map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTab(id);
                  setVisibleLimit(20);
                }}
                className="flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition cursor-pointer"
                style={{
                  backgroundColor: active ? theme.colors.surface : 'transparent',
                  color: active ? theme.colors.primary : theme.colors.textMuted,
                  boxShadow: active ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                }}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Contextual Controls */}
        <div className="space-y-3 border-b px-4 py-3" style={{ borderColor: theme.colors.border }}>
          {tab === 'recommended' && (
            <div
              className="flex items-center justify-between rounded-xl border px-3 py-2 text-xs"
              style={{
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.primarySoft,
              }}
            >
              <div className="min-w-0">
                <div className="text-[10px] font-semibold uppercase tracking-wider opacity-70" style={{ color: theme.colors.primary }}>
                  Auto-matched domain
                </div>
                <div className="font-semibold truncate" style={{ color: theme.colors.text }}>
                  {matchedDemo.label}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(matchedDemo.category);
                  setSelectedDemoId(matchedDemo.id);
                  setTab('browse');
                }}
                className="inline-flex items-center gap-0.5 text-[11px] font-semibold shrink-0 cursor-pointer hover:opacity-80"
                style={{ color: theme.colors.primary }}
              >
                Switch
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {tab === 'browse' && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {STARTER_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleSelectCategory(cat)}
                      className="rounded-lg px-2 py-1 text-[10px] font-semibold transition cursor-pointer"
                      style={{
                        backgroundColor: active ? theme.colors.primary : theme.colors.surfaceMuted,
                        color: active ? theme.colors.primaryText : theme.colors.textSecondary,
                      }}
                    >
                      {cat.split(' ')[0]}
                    </button>
                  );
                })}
              </div>
              <select
                value={activeDemoForBrowse?.id || ''}
                onChange={(e) => setSelectedDemoId(e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-xs font-medium outline-none cursor-pointer"
                style={{
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.canvas,
                  color: theme.colors.text,
                }}
              >
                {demosInCategory.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label} (10 widgets)
                  </option>
                ))}
              </select>
            </div>
          )}

          {tab === 'search' && (
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                style={{ color: theme.colors.textMuted }}
              />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleLimit(20);
                }}
                placeholder="Search e.g. churn, floor plan, gantt, loss ratio..."
                className="w-full rounded-xl border py-2 pl-9 pr-8 text-xs outline-none"
                style={{
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.canvas,
                  color: theme.colors.text,
                }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ color: theme.colors.textMuted }}
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Kind filter chips */}
          <div className="flex flex-wrap gap-1.5">
            {(['All', ...WIDGET_PRESET_KINDS] as const).map((k) => {
              const active = kindFilter === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKindFilter(k)}
                  className="rounded-full border px-2.5 py-0.5 text-[10px] font-semibold transition cursor-pointer"
                  style={{
                    borderColor: active ? theme.colors.primary : theme.colors.border,
                    backgroundColor: active ? theme.colors.primarySoft : 'transparent',
                    color: active ? theme.colors.primary : theme.colors.textMuted,
                  }}
                >
                  {k}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Widget Cards */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {items.length === 0 ? (
            <div className="py-12 text-center text-xs" style={{ color: theme.colors.textMuted }}>
              No matching widgets found. Try another keyword or clear the filter.
            </div>
          ) : (
            items.map((preset) => {
              const badge = KIND_BADGE_STYLE(preset.kind, theme);
              const meta = WIDGET_REGISTRY[preset.widget.type];
              const isAdded = Boolean(addedIds[preset.id]);
              return (
                <div
                  key={preset.id}
                  className="rounded-xl border p-3 transition hover:shadow-sm"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.canvas,
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span
                          className="rounded-md px-1.5 py-0.5 text-[10px] font-bold"
                          style={{ backgroundColor: badge.bg, color: badge.fg }}
                        >
                          {preset.kind}
                        </span>
                        <span
                          className="text-[10px] font-medium"
                          style={{ color: theme.colors.textMuted }}
                        >
                          {meta.label} · {preset.recommendedSize.w}×{preset.recommendedSize.h}
                        </span>
                      </div>
                      <div
                        className="text-xs font-semibold leading-snug"
                        style={{ color: theme.colors.text }}
                      >
                        {preset.widget.title}
                      </div>
                      {preset.widget.subtitle && (
                        <p
                          className="mt-0.5 text-[11px] line-clamp-1"
                          style={{ color: theme.colors.textMuted }}
                        >
                          {preset.widget.subtitle}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAdd(preset)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer hover:opacity-90"
                      style={{
                        backgroundColor: isAdded ? theme.colors.positive : theme.colors.primary,
                        color: theme.colors.primaryText,
                      }}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3 w-3" />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" />
                          Add
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })
          )}

          {tab === 'search' && totalSearchMatches > items.length && (
            <button
              type="button"
              onClick={() => setVisibleLimit((v) => v + 24)}
              className="w-full rounded-xl border py-2 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
              style={{
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.surface,
                color: theme.colors.textSecondary,
              }}
            >
              Show more ({totalSearchMatches - items.length} remaining)
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};
