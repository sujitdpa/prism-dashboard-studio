import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Loader2, Plus, Search, Sparkles, X } from 'lucide-react';
import {
  getTremorBlockMeta,
  OFFICIAL_TREMOR_BLOCKS,
  OFFICIAL_TREMOR_CATEGORIES,
  type OfficialTremorBlockMeta,
  type ThemeTokens,
  type WidgetSpecInput,
} from '@shared/index.js';
import {
  getTremorBlockGridSize,
  TREMOR_BLOCKS,
  type TremorBlockCategory,
  type TremorBlockTemplate,
} from '@/lib/exporters/tremorJsx.js';
import { fetchOfficialTremorSource } from '@/lib/tremorOfficialSource.js';
import { TremorBlockPreview } from './TremorBlockPreview.js';
import { CopyButton } from './CopyButton.js';

const CORE_CATEGORIES: Array<'All' | TremorBlockCategory> = [
  'All',
  'KPIs',
  'Charts',
  'Monitoring',
  'Breakdown',
  'Narrative',
  'Tables',
  'Controls',
  'Layout',
];

type LibraryTab = 'official' | 'core';

interface TremorBlocksModalProps {
  theme: ThemeTokens;
  activeTabLabel: string;
  onAddWidget: (widget: WidgetSpecInput, w: number, h: number) => void;
  onClose: () => void;
}

export const TremorBlocksModal: React.FC<TremorBlocksModalProps> = ({
  theme,
  activeTabLabel,
  onAddWidget,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [libraryTab, setLibraryTab] = useState<LibraryTab>('official');
  const [coreCategory, setCoreCategory] = useState<'All' | TremorBlockCategory>('All');
  const [officialCategory, setOfficialCategory] = useState<string>('kpi-cards');
  const [query, setQuery] = useState('');
  const [expandedCode, setExpandedCode] = useState<Record<string, boolean>>({});
  const [loadedSource, setLoadedSource] = useState<Record<string, string>>({});
  const [loadingSource, setLoadingSource] = useState<Record<string, boolean>>({});
  const [sourceError, setSourceError] = useState<Record<string, string>>({});
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

    // Fallback light-dismiss for browsers without `closedby="any"` support (e.g., Safari)
    const handleClick = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    };
    dialog.addEventListener('click', handleClick);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleClick);
    };
  }, [onClose]);

  const coreCategoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: TREMOR_BLOCKS.length };
    for (const block of TREMOR_BLOCKS) {
      counts[block.category] = (counts[block.category] || 0) + 1;
    }
    return counts;
  }, []);

  const visibleCoreBlocks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TREMOR_BLOCKS.filter((b) => {
      if (q) {
        const unitMeta = getTremorBlockMeta(b.id)?.unitSpec;
        const hay = `${b.name} ${b.category} ${b.description} ${unitMeta?.label ?? ''} ${unitMeta?.sampleDisplay ?? ''}`.toLowerCase();
        return hay.includes(q);
      }
      return coreCategory === 'All' ? true : b.category === coreCategory;
    });
  }, [coreCategory, query]);

  const visibleOfficialBlocks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      return OFFICIAL_TREMOR_BLOCKS.filter((b) => {
        const hay = `${b.id} ${b.name} ${b.categoryName} ${b.prismCategory} ${b.description} ${b.unitSpec.label} ${b.unitSpec.sampleDisplay}`.toLowerCase();
        return hay.includes(q);
      });
    }
    if (officialCategory === 'all') return OFFICIAL_TREMOR_BLOCKS;
    return OFFICIAL_TREMOR_BLOCKS.filter((b) => b.categoryId === officialCategory);
  }, [officialCategory, query]);

  const markAdded = (id: string) => {
    setAddedIds((prev) => ({ ...prev, [id]: true }));
    window.setTimeout(() => {
      setAddedIds((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 1500);
  };

  const handleAddCore = (block: TremorBlockTemplate) => {
    const size = getTremorBlockGridSize(block);
    const unitMeta = getTremorBlockMeta(block.id)?.unitSpec;
    onAddWidget(
      {
        type: 'tremor_block',
        title: block.name,
        subtitle: block.description,
        blockId: block.id,
        category: block.category,
        ...(unitMeta ? { format: unitMeta.valueFormat, ...(unitMeta.unit ? { unit: unitMeta.unit } : {}) } : {}),
      },
      size.w,
      size.h
    );
    markAdded(block.id);
  };

  const handleAddOfficial = (block: OfficialTremorBlockMeta) => {
    onAddWidget(
      {
        type: 'tremor_block',
        title: block.name,
        subtitle: block.description,
        blockId: block.id,
        category: block.prismCategory,
        format: block.unitSpec.valueFormat,
        ...(block.unitSpec.unit ? { unit: block.unitSpec.unit } : {}),
      },
      block.defaultW,
      block.defaultH
    );
    markAdded(block.id);
  };

  const toggleOfficialCode = async (block: OfficialTremorBlockMeta) => {
    const nextOpen = !expandedCode[block.id];
    setExpandedCode((prev) => ({ ...prev, [block.id]: nextOpen }));
    if (!nextOpen || loadedSource[block.id] || loadingSource[block.id]) return;

    setLoadingSource((prev) => ({ ...prev, [block.id]: true }));
    setSourceError((prev) => {
      const next = { ...prev };
      delete next[block.id];
      return next;
    });
    try {
      const code = await fetchOfficialTremorSource(block.id);
      setLoadedSource((prev) => ({ ...prev, [block.id]: code }));
    } catch (err) {
      setSourceError((prev) => ({
        ...prev,
        [block.id]: err instanceof Error ? err.message : 'Unable to load template source.',
      }));
    } finally {
      setLoadingSource((prev) => ({ ...prev, [block.id]: false }));
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="tremor-blocks-title"
      className="no-print m-auto w-[min(96vw,74rem)] max-h-[90vh] overflow-hidden rounded-2xl border p-0 shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-[2px]"
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        color: theme.colors.text,
      }}
    >
      <div className="flex max-h-[90vh] flex-col">
        {/* Header */}
        <div
          className="flex flex-wrap items-start justify-between gap-3 border-b px-6 py-4"
          style={{ borderColor: theme.colors.border }}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="h-4 w-4" style={{ color: theme.colors.primary }} />
              <h2 id="tremor-blocks-title" className="text-base font-bold tracking-tight">
                Tremor UI Block Templates
              </h2>
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums"
                style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
              >
                {OFFICIAL_TREMOR_BLOCKS.length} Official · {OFFICIAL_TREMOR_CATEGORIES.length} Categories
              </span>
            </div>
            <p className="mt-0.5 text-xs" style={{ color: theme.colors.textMuted }}>
              Browse, copy verbatim MIT React + Tailwind JSX, or add any block directly to{' '}
              <strong style={{ color: theme.colors.textSecondary }}>{activeTabLabel}</strong>.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="flex items-center rounded-lg border p-0.5 text-[11px] font-semibold"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
              role="tablist"
              aria-label="Tremor library mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={libraryTab === 'official'}
                onClick={() => {
                  setLibraryTab('official');
                  setQuery('');
                }}
                className="rounded-md px-2.5 py-1 transition cursor-pointer"
                style={{
                  backgroundColor: libraryTab === 'official' ? theme.colors.primary : 'transparent',
                  color: libraryTab === 'official' ? theme.colors.primaryText : theme.colors.textSecondary,
                }}
              >
                All Official ({OFFICIAL_TREMOR_BLOCKS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={libraryTab === 'core'}
                onClick={() => {
                  setLibraryTab('core');
                  setQuery('');
                }}
                className="rounded-md px-2.5 py-1 transition cursor-pointer"
                style={{
                  backgroundColor: libraryTab === 'core' ? theme.colors.primary : 'transparent',
                  color: libraryTab === 'core' ? theme.colors.primaryText : theme.colors.textSecondary,
                }}
              >
                Prism Live ({TREMOR_BLOCKS.length})
              </button>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-lg p-1.5 hover:opacity-80 cursor-pointer"
              style={{ color: theme.colors.textMuted }}
              aria-label="Close Tremor Blocks gallery"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Filter Strip + Search */}
        <div
          className="flex flex-wrap items-center justify-between gap-2.5 border-b px-6 py-3"
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
        >
          {libraryTab === 'core' ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {CORE_CATEGORIES.map((cat) => {
                const active = !query.trim() && coreCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setCoreCategory(cat);
                    }}
                    className="rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer"
                    style={{
                      backgroundColor: active ? theme.colors.primary : theme.colors.surfaceMuted,
                      color: active ? theme.colors.primaryText : theme.colors.textSecondary,
                    }}
                  >
                    {cat} <span className="opacity-70 tabular-nums">({coreCategoryCounts[cat] ?? 0})</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="font-medium" style={{ color: theme.colors.textMuted }}>
                {query.trim()
                  ? `${visibleOfficialBlocks.length} matches across all ${OFFICIAL_TREMOR_CATEGORIES.length} categories`
                  : `${visibleOfficialBlocks.length} templates in ${
                      officialCategory === 'all'
                        ? 'all categories'
                        : OFFICIAL_TREMOR_CATEGORIES.find((c) => c.id === officialCategory)?.name || officialCategory
                    }`}
              </span>
            </div>
          )}

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: theme.colors.textMuted }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                libraryTab === 'official'
                  ? `Search ${OFFICIAL_TREMOR_BLOCKS.length} official blocks…`
                  : `Search ${TREMOR_BLOCKS.length} live blocks…`
              }
              aria-label="Search Tremor blocks"
              className="w-full rounded-lg border py-1.5 pl-8 pr-7 text-[11px] outline-none"
              style={{
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.surface,
                color: theme.colors.text,
              }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                style={{ color: theme.colors.textMuted }}
                aria-label="Clear search"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
          {libraryTab === 'official' && (
            <aside
              className="hidden w-60 shrink-0 overflow-y-auto border-r p-3 md:block"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
              aria-label="Official Tremor categories"
            >
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setOfficialCategory('all');
                }}
                className="mb-1 flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[11px] font-semibold transition cursor-pointer"
                style={{
                  backgroundColor:
                    !query.trim() && officialCategory === 'all' ? theme.colors.primarySoft : 'transparent',
                  color:
                    !query.trim() && officialCategory === 'all'
                      ? theme.colors.primary
                      : theme.colors.textSecondary,
                }}
              >
                <span>All Categories</span>
                <span className="tabular-nums opacity-75">{OFFICIAL_TREMOR_BLOCKS.length}</span>
              </button>
              <div className="space-y-0.5">
                {OFFICIAL_TREMOR_CATEGORIES.map((cat) => {
                  const active = !query.trim() && officialCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setOfficialCategory(cat.id);
                      }}
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] font-medium transition cursor-pointer hover:opacity-90"
                      style={{
                        backgroundColor: active ? theme.colors.primarySoft : 'transparent',
                        color: active ? theme.colors.primary : theme.colors.textSecondary,
                      }}
                    >
                      <span className="truncate">{cat.name}</span>
                      <span className="shrink-0 tabular-nums opacity-70">{cat.count}</span>
                    </button>
                  );
                })}
              </div>
            </aside>
          )}

          <div className="flex-1 overflow-y-auto p-5">
            {libraryTab === 'official' && (
              <div className="mb-4 md:hidden">
                <select
                  aria-label="Select official Tremor category"
                  value={officialCategory}
                  onChange={(e) => {
                    setQuery('');
                    setOfficialCategory(e.target.value);
                  }}
                  className="w-full rounded-lg border px-3 py-2 text-xs font-medium outline-none"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.canvas,
                    color: theme.colors.text,
                  }}
                >
                  <option value="all">All Categories ({OFFICIAL_TREMOR_BLOCKS.length})</option>
                  {OFFICIAL_TREMOR_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} ({cat.count})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {libraryTab === 'core' ? (
              visibleCoreBlocks.length === 0 ? (
                <div className="py-12 text-center text-xs" style={{ color: theme.colors.textMuted }}>
                  No live Tremor blocks match “{query}”.
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {visibleCoreBlocks.map((block) => {
                    const showCode = Boolean(expandedCode[block.id]);
                    const isAdded = Boolean(addedIds[block.id]);
                    const unitMeta = getTremorBlockMeta(block.id)?.unitSpec;
                    return (
                      <article
                        key={block.id}
                        className="group flex flex-col justify-between rounded-2xl border overflow-hidden transition-shadow hover:shadow-md"
                        style={{
                          borderColor: theme.colors.border,
                          backgroundColor: theme.colors.canvas,
                          boxShadow: theme.colors.shadow,
                        }}
                      >
                        <div className="p-4">
                          <div className="mb-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className="text-[10px] font-semibold uppercase tracking-wider"
                                style={{ color: theme.colors.primary }}
                              >
                                {block.category}
                              </span>
                              {unitMeta && (
                                <span
                                  className="rounded-full px-2 py-0.5 font-mono-num text-[10px] font-semibold tabular-nums ring-1 ring-inset"
                                  style={{
                                    backgroundColor: theme.colors.primarySoft,
                                    color: theme.colors.primary,
                                    ['--tw-ring-color' as string]: `color-mix(in srgb, ${theme.colors.primary} 25%, transparent)`,
                                  }}
                                >
                                  {unitMeta.label} · {unitMeta.sampleDisplay}
                                </span>
                              )}
                            </div>
                            <h3 className="mt-1 text-sm font-semibold tracking-tight leading-snug">{block.name}</h3>
                            <p className="mt-0.5 text-[11px] leading-relaxed" style={{ color: theme.colors.textMuted }}>
                              {block.description}
                            </p>
                          </div>

                          <div
                            className="rounded-xl border p-4 shadow-2xs"
                            style={{
                              backgroundColor: theme.colors.surface,
                              borderColor: theme.colors.border,
                            }}
                          >
                            {showCode ? (
                              <pre
                                className="max-h-48 overflow-auto text-[10px] leading-relaxed font-mono-num"
                                style={{ color: theme.colors.textSecondary }}
                              >
                                <code>{block.code}</code>
                              </pre>
                            ) : (
                              <TremorBlockPreview block={block} theme={theme} />
                            )}
                          </div>
                        </div>

                        <div
                          className="flex items-center justify-between gap-2 border-t px-4 py-2.5"
                          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface }}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCode((prev) => ({ ...prev, [block.id]: !prev[block.id] }))
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-medium hover:opacity-80 cursor-pointer"
                            style={{ color: theme.colors.textSecondary }}
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            {showCode ? 'Preview' : 'View JSX'}
                          </button>

                          <div className="flex items-center gap-1.5">
                            <CopyButton
                              getText={() => block.code}
                              label="Copy JSX"
                              compact
                              theme={theme}
                            />
                            <button
                              type="button"
                              onClick={() => handleAddCore(block)}
                              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold shadow-2xs transition cursor-pointer hover:opacity-90"
                              style={{
                                backgroundColor: isAdded ? theme.colors.positive : theme.colors.primary,
                                color: theme.colors.primaryText,
                              }}
                            >
                              {isAdded ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                              {isAdded ? 'Added' : 'Add to View'}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )
            ) : visibleOfficialBlocks.length === 0 ? (
              <div className="py-12 text-center text-xs" style={{ color: theme.colors.textMuted }}>
                No official Tremor templates match “{query}”.
              </div>
            ) : (
              <div className="grid gap-4 lg:grid-cols-2">
                {visibleOfficialBlocks.map((block) => {
                  const showCode = Boolean(expandedCode[block.id]);
                  const isAdded = Boolean(addedIds[block.id]);
                  const isLoading = Boolean(loadingSource[block.id]);
                  const err = sourceError[block.id];
                  const code = loadedSource[block.id];
                  const previewTemplate: TremorBlockTemplate = {
                    id: block.previewBlockId,
                    name: block.name,
                    category: block.prismCategory,
                    description: block.description,
                    code: '',
                  };

                  return (
                    <article
                      key={block.id}
                      className="group flex flex-col justify-between rounded-2xl border overflow-hidden transition-shadow hover:shadow-md"
                      style={{
                        borderColor: theme.colors.border,
                        backgroundColor: theme.colors.canvas,
                        boxShadow: theme.colors.shadow,
                      }}
                    >
                      <div className="p-4">
                        <div className="mb-3 flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className="text-[10px] font-semibold uppercase tracking-wider"
                                style={{ color: theme.colors.primary }}
                              >
                                {block.categoryName} · {block.id}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <span
                                  className="rounded-full border px-2 py-0.5 font-mono-num text-[9px] font-semibold tabular-nums"
                                  style={{
                                    borderColor: theme.colors.border,
                                    backgroundColor: theme.colors.surface,
                                    color: theme.colors.textMuted,
                                  }}
                                >
                                  {block.defaultW}×{block.defaultH}
                                </span>
                                <span
                                  className="rounded-full px-2 py-0.5 font-mono-num text-[10px] font-semibold tabular-nums ring-1 ring-inset"
                                  style={{
                                    backgroundColor: theme.colors.primarySoft,
                                    color: theme.colors.primary,
                                    ['--tw-ring-color' as string]: `color-mix(in srgb, ${theme.colors.primary} 25%, transparent)`,
                                  }}
                                >
                                  {block.unitSpec.label}
                                </span>
                              </div>
                            </div>
                            <h3 className="mt-1 text-sm font-semibold tracking-tight leading-snug">{block.name}</h3>
                            <p className="mt-0.5 text-[11px] leading-relaxed" style={{ color: theme.colors.textMuted }}>
                              {block.description}
                            </p>
                          </div>
                        </div>

                        <div
                          className="rounded-xl border p-4 shadow-2xs"
                          style={{
                            backgroundColor: theme.colors.surface,
                            borderColor: theme.colors.border,
                          }}
                        >
                          {showCode ? (
                            isLoading ? (
                              <div className="flex items-center justify-center gap-2 py-8 text-xs" style={{ color: theme.colors.textMuted }}>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Loading verbatim Tremor JSX…
                              </div>
                            ) : err ? (
                              <div className="py-6 text-center text-xs" style={{ color: theme.colors.negative }}>
                                {err}
                              </div>
                            ) : (
                              <pre
                                className="max-h-56 overflow-auto text-[10px] leading-relaxed font-mono-num"
                                style={{ color: theme.colors.textSecondary }}
                              >
                                <code>{code}</code>
                              </pre>
                            )
                          ) : (
                            <TremorBlockPreview block={previewTemplate} officialMeta={block} theme={theme} />
                          )}
                        </div>
                      </div>

                      <div
                        className="flex items-center justify-between gap-2 border-t px-4 py-2.5"
                        style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface }}
                      >
                        <button
                          type="button"
                          onClick={() => void toggleOfficialCode(block)}
                          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-medium hover:opacity-80 cursor-pointer"
                          style={{ color: theme.colors.textSecondary }}
                        >
                          <Code2 className="h-3.5 w-3.5" />
                          {showCode ? 'Preview' : 'View JSX'}
                        </button>

                        <div className="flex items-center gap-1.5">
                          <CopyButton
                            getText={() => fetchOfficialTremorSource(block.id)}
                            label="Copy JSX"
                            compact
                            theme={theme}
                          />
                          <button
                            type="button"
                            onClick={() => handleAddOfficial(block)}
                            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold shadow-2xs transition cursor-pointer hover:opacity-90"
                            style={{
                              backgroundColor: isAdded ? theme.colors.positive : theme.colors.primary,
                              color: theme.colors.primaryText,
                            }}
                          >
                            {isAdded ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                            {isAdded ? 'Added' : 'Add to View'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Attribution Footer */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-t px-6 py-2 text-[10px]"
          style={{
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.canvas,
            color: theme.colors.textMuted,
          }}
        >
          <span>
            Includes all {OFFICIAL_TREMOR_BLOCKS.length} official Tremor UI block templates across{' '}
            {OFFICIAL_TREMOR_CATEGORIES.length} categories (MIT License, Tremor Labs, Inc.).
          </span>
          <a
            href="/tremor-blocks/LICENSE.md"
            target="_blank"
            rel="noreferrer"
            className="underline hover:opacity-80"
          >
            MIT License
          </a>
        </div>
      </div>
    </dialog>
  );
};
