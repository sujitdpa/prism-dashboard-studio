import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Plus, Sparkles, X } from 'lucide-react';
import type { ThemeTokens, WidgetSpecInput } from '@shared/index.js';
import { TREMOR_BLOCKS, type TremorBlockTemplate } from '@/lib/exporters/tremorJsx.js';
import { TremorBarList } from '../widgets/tremor/TremorBarList.js';
import { TremorTracker } from '../widgets/tremor/TremorTracker.js';
import { TremorCategoryBar } from '../widgets/tremor/TremorCategoryBar.js';
import { TremorCallout, TremorProgressCircle } from '../widgets/tremor/TremorProgressCircle.js';
import { CopyButton } from './CopyButton.js';

const CATEGORIES = ['All', 'KPIs', 'Monitoring', 'Breakdown', 'Narrative', 'Tables'] as const;

const TRACKER_SAMPLE = Array.from({ length: 30 }, (_, i) => ({
  key: `d_${i}`,
  label: `Dec ${i + 1}`,
  status: i === 18 ? ('degraded' as const) : i === 24 ? ('degraded' as const) : ('operational' as const),
}));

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
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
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

  const visibleBlocks = useMemo(
    () => (category === 'All' ? TREMOR_BLOCKS : TREMOR_BLOCKS.filter((b) => b.category === category)),
    [category]
  );

  const renderPreview = (block: TremorBlockTemplate) => {
    switch (block.id) {
      case 'kpi_goal_card':
        return (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium" style={{ color: theme.colors.textMuted }}>
                Quarterly Revenue
              </span>
              <span
                className="rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset tabular-nums"
                style={{
                  backgroundColor: theme.colors.positiveSoft,
                  color: theme.colors.positive,
                  ['--tw-ring-color' as string]: `color-mix(in srgb, ${theme.colors.positive} 28%, transparent)`,
                }}
              >
                +18.4%
              </span>
            </div>
            <div className="text-2xl font-bold tracking-tight tabular-nums" style={{ color: theme.colors.text }}>
              $4.86M
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] tabular-nums" style={{ color: theme.colors.textMuted }}>
                <span>Target $5.0M</span>
                <span className="font-semibold">97%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: theme.colors.surfaceMuted }}>
                <div className="h-full w-[97%] rounded-full" style={{ backgroundColor: theme.colors.primary }} />
              </div>
            </div>
          </div>
        );

      case 'uptime_tracker':
        return (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold" style={{ color: theme.colors.text }}>
                API Availability
              </span>
              <span className="text-xs font-bold tabular-nums" style={{ color: theme.colors.positive }}>
                99.96%
              </span>
            </div>
            <TremorTracker data={TRACKER_SAMPLE} theme={theme} />
          </div>
        );

      case 'category_bar':
        return (
          <TremorCategoryBar
            segments={[
              { label: 'Compute', value: 52 },
              { label: 'Database', value: 25 },
              { label: 'Storage', value: 13 },
              { label: 'Network', value: 10 },
            ]}
            markerPct={75}
            markerLabel="Target: 75%"
            theme={theme}
          />
        );

      case 'ranked_bar_list':
        return (
          <TremorBarList
            data={[
              { name: 'Organic Search', value: 184000, displayValue: '$184K' },
              { name: 'Direct / Brand', value: 142000, displayValue: '$142K' },
              { name: 'Partner Referrals', value: 96000, displayValue: '$96K' },
              { name: 'LinkedIn Ads', value: 68000, displayValue: '$68K' },
            ]}
            theme={theme}
          />
        );

      case 'progress_circle_goal':
        return (
          <div className="flex items-center gap-4">
            <TremorProgressCircle value={84} theme={theme} />
            <div>
              <div className="text-sm font-semibold" style={{ color: theme.colors.text }}>
                Annual Quota
              </div>
              <div className="text-xs mt-0.5" style={{ color: theme.colors.textMuted }}>
                $4.2M closed of $5.0M target
              </div>
            </div>
          </div>
        );

      case 'callout_banner':
        return (
          <TremorCallout
            tone="warning"
            title="Queue latency crossed 180ms in eu-central-1"
            body="Autoscaling added 2 worker replicas. Raise minReplicas to 10 ahead of peak traffic."
            theme={theme}
          />
        );

      case 'revenue_area_card':
        return (
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold tabular-nums tracking-tight" style={{ color: theme.colors.text }}>
                $397K
              </span>
              <span
                className="rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset tabular-nums"
                style={{
                  backgroundColor: theme.colors.positiveSoft,
                  color: theme.colors.positive,
                  ['--tw-ring-color' as string]: `color-mix(in srgb, ${theme.colors.positive} 28%, transparent)`,
                }}
              >
                +14.2%
              </span>
            </div>
            <svg viewBox="0 0 320 68" className="h-16 w-full" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M0,58 L64,46 L128,38 L192,26 L256,16 L320,6 L320,68 L0,68 Z"
                fill={theme.colors.primary}
                fillOpacity={0.14}
              />
              <path
                d="M0,58 L64,46 L128,38 L192,26 L256,16 L320,6"
                fill="none"
                stroke={theme.colors.primary}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        );

      case 'compact_billing_table':
        return (
          <div className="overflow-hidden rounded-lg border text-[11px]" style={{ borderColor: theme.colors.border }}>
            <table className="w-full text-left">
              <thead style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted }}>
                <tr>
                  <th className="px-3 py-2 font-semibold">Workspace</th>
                  <th className="px-3 py-2 text-right font-semibold">Amount</th>
                  <th className="px-3 py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Northstar Logistics', '$18,500', 'Paid'],
                  ['Helios Cloud', '$14,200', 'Paid'],
                  ['Kestrel Robotics', '$6,400', 'Pending'],
                ].map(([ws, amt, st]) => (
                  <tr key={ws} className="border-t" style={{ borderColor: theme.colors.border }}>
                    <td className="px-3 py-2 font-medium" style={{ color: theme.colors.text }}>{ws}</td>
                    <td className="px-3 py-2 text-right tabular-nums" style={{ color: theme.colors.textSecondary }}>{amt}</td>
                    <td className="px-3 py-2">
                      <span
                        className="rounded-full px-1.5 py-0.5 text-[10px] font-semibold"
                        style={{
                          backgroundColor: st === 'Paid' ? theme.colors.positiveSoft : theme.colors.warningSoft,
                          color: st === 'Paid' ? theme.colors.positive : theme.colors.warning,
                        }}
                      >
                        {st}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      default:
        return null;
    }
  };

  const handleAdd = (block: TremorBlockTemplate) => {
    if (!block.addableWidget) return;
    onAddWidget(block.addableWidget.widget, block.addableWidget.w, block.addableWidget.h);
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
      className="no-print m-auto w-[min(94vw,64rem)] max-h-[88vh] overflow-hidden rounded-2xl border p-0 shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-[2px]"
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
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" style={{ color: theme.colors.primary }} />
              <h2 id="tremor-blocks-title" className="text-base font-bold tracking-tight">
                Tremor Copy-Paste Dashboard Designs
              </h2>
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
              >
                {TREMOR_BLOCKS.length} Blocks
              </span>
            </div>
            <p className="mt-0.5 text-xs" style={{ color: theme.colors.textMuted }}>
              Copy clean React + Tailwind JSX straight to your clipboard, or add directly to{' '}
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

        {/* Category Filter Strip */}
        <div
          className="flex flex-wrap items-center gap-1.5 border-b px-6 py-3"
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className="rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer"
                style={{
                  backgroundColor: active ? theme.colors.primary : theme.colors.surfaceMuted,
                  color: active ? theme.colors.primaryText : theme.colors.textSecondary,
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Block Grid */}
        <div className="flex-1 overflow-y-auto p-6">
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
                    <div className="flex items-start justify-between gap-2 mb-3">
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
                        renderPreview(block)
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
                      {block.addableWidget && (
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
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </dialog>
  );
};
