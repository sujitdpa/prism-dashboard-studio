import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Plus, Search, Sparkles, X } from 'lucide-react';
import type { ThemeTokens, WidgetSpecInput } from '@shared/index.js';
import {
  getTremorBlockGridSize,
  TREMOR_BLOCKS,
  type TremorBlockCategory,
  type TremorBlockTemplate,
} from '@/lib/exporters/tremorJsx.js';
import { TremorBlockPreview } from './TremorBlockPreview.js';
import { CopyButton } from './CopyButton.js';

const CATEGORIES: Array<'All' | TremorBlockCategory> = [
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
  const [category, setCategory] = useState<'All' | TremorBlockCategory>('All');
  const [query, setQuery] = useState('');
  const [expandedCode, setExpandedCode] = useState<Record<string, boolean>>({});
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

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: TREMOR_BLOCKS.length };
    for (const block of TREMOR_BLOCKS) {
      counts[block.category] = (counts[block.category] || 0) + 1;
    }
    return counts;
  }, []);

  const visibleBlocks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TREMOR_BLOCKS.filter((b) => {
      if (q) {
        const hay = `${b.name} ${b.category} ${b.description}`.toLowerCase();
        return hay.includes(q);
      }
      return category === 'All' ? true : b.category === category;
    });
  }, [category, query]);

  const handleAdd = (block: TremorBlockTemplate) => {
    const size = getTremorBlockGridSize(block);
    onAddWidget(
      {
        type: 'tremor_block',
        title: block.name,
        subtitle: block.description,
        blockId: block.id,
        category: block.category,
      },
      size.w,
      size.h
    );
    setAddedIds((prev) => ({ ...prev, [block.id]: true }));
    window.setTimeout(() => {
      setAddedIds((prev) => {
        const next = { ...prev };
        delete next[block.id];
        return next;
      });
    }, 1500);
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="tremor-blocks-title"
      className="no-print m-auto w-[min(95vw,68rem)] max-h-[88vh] overflow-hidden rounded-2xl border p-0 shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-[2px]"
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        color: theme.colors.text,
      }}
    >
      <div className="flex max-h-[88vh] flex-col">
        {/* Header */}
        <div
          className="flex items-start justify-between gap-3 border-b px-6 py-4"
          style={{ borderColor: theme.colors.border }}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="h-4 w-4" style={{ color: theme.colors.primary }} />
              <h2 id="tremor-blocks-title" className="text-base font-bold tracking-tight">
                Tremor Copy-Paste Dashboard Designs
              </h2>
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums"
                style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
              >
                {TREMOR_BLOCKS.length} Blocks
              </span>
            </div>
            <p className="mt-0.5 text-xs" style={{ color: theme.colors.textMuted }}>
              Copy clean React + Tailwind JSX straight to your clipboard, or add widget blocks directly to{' '}
              <strong style={{ color: theme.colors.textSecondary }}>{activeTabLabel}</strong>.
            </p>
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

        {/* Category Filter Strip + Search */}
        <div
          className="flex flex-wrap items-center justify-between gap-2.5 border-b px-6 py-3"
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = !query.trim() && category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory(cat);
                  }}
                  className="rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer"
                  style={{
                    backgroundColor: active ? theme.colors.primary : theme.colors.surfaceMuted,
                    color: active ? theme.colors.primaryText : theme.colors.textSecondary,
                  }}
                >
                  {cat} <span className="opacity-70 tabular-nums">({categoryCounts[cat] ?? 0})</span>
                </button>
              );
            })}
          </div>
          <div className="relative w-full sm:w-52">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: theme.colors.textMuted }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${TREMOR_BLOCKS.length} blocks…`}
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

        {/* Block Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {visibleBlocks.length === 0 ? (
            <div className="py-12 text-center text-xs" style={{ color: theme.colors.textMuted }}>
              No Tremor blocks match “{query}”.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {visibleBlocks.map((block) => {
                const showCode = Boolean(expandedCode[block.id]);
                const isAdded = Boolean(addedIds[block.id]);
                return (
                  <article
                    key={block.id}
                    className="flex flex-col justify-between rounded-xl border overflow-hidden"
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.canvas,
                    }}
                  >
                    <div className="p-4">
                      <div className="mb-3 flex items-start justify-between gap-2">
                        <div>
                          <span
                            className="text-[10px] font-semibold uppercase tracking-wider"
                            style={{ color: theme.colors.primary }}
                          >
                            {block.category}
                          </span>
                          <h3 className="text-sm font-semibold leading-snug">{block.name}</h3>
                          <p className="mt-0.5 text-[11px]" style={{ color: theme.colors.textMuted }}>
                            {block.description}
                          </p>
                        </div>
                      </div>

                      <div
                        className="rounded-xl border p-4"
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
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium hover:opacity-80 cursor-pointer"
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
                          onClick={() => handleAdd(block)}
                          className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer hover:opacity-90"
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
    </dialog>
  );
};
