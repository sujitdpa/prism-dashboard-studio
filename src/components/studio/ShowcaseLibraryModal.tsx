import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  FileCode2,
  Layers,
  Loader2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  buildShowcaseDashboardSpec,
  getShowcaseTemplateIds,
  SHOWCASE_DASHBOARDS,
  SHOWCASE_SECTORS,
  THEMES,
  type DashboardSpec,
  type ShowcaseDashboardEntry,
  type ShowcaseSector,
  type ThemeTokens,
} from '@shared/index.js';
import { downloadReactZip } from '@/lib/exporters/reactZip.js';
import {
  buildVercelDropInTsx,
  downloadVercelDropInTsx,
} from '@/lib/exporters/vercelBundle.js';

interface ShowcaseLibraryModalProps {
  theme: ThemeTokens;
  onOpenDashboard: (spec: DashboardSpec, meta: ShowcaseDashboardEntry) => void;
  onClose: () => void;
}

const PAGE_SIZE = 24;

export const ShowcaseLibraryModal: React.FC<ShowcaseLibraryModalProps> = ({
  theme,
  onOpenDashboard,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  const [selectedSector, setSelectedSector] = useState<'All' | ShowcaseSector>('All');
  const [flagshipOnly, setFlagshipOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [inspectEntry, setInspectEntry] = useState<ShowcaseDashboardEntry | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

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

  const sectorCounts = useMemo(() => {
    const counts: Record<string, number> = { All: SHOWCASE_DASHBOARDS.length };
    for (const d of SHOWCASE_DASHBOARDS) {
      counts[d.sector] = (counts[d.sector] || 0) + 1;
    }
    return counts;
  }, []);

  const searchIndex = useMemo(() => {
    return SHOWCASE_DASHBOARDS.map((d) => ({
      entry: d,
      hay: `${d.rank} ${d.title} ${d.sector} ${d.useCase} ${d.persona} ${d.summary} ${d.decisionImpact} ${d.unitTags.join(' ')} ${getShowcaseTemplateIds(d).join(' ')}`.toLowerCase(),
    }));
  }, []);

  const visibleDashboards = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out: ShowcaseDashboardEntry[] = [];
    for (let i = 0; i < searchIndex.length; i++) {
      const { entry, hay } = searchIndex[i];
      if (flagshipOnly && entry.rank > 100) continue;
      if (selectedSector !== 'All' && entry.sector !== selectedSector) continue;
      if (q && !hay.includes(q)) continue;
      out.push(entry);
    }
    return out;
  }, [searchIndex, flagshipOnly, selectedSector, query]);

  const totalPages = Math.max(1, Math.ceil(visibleDashboards.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const pagedDashboards = useMemo(
    () => visibleDashboards.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE),
    [visibleDashboards, safePage]
  );

  const changePage = (nextPage: number) => {
    const clamped = Math.max(0, Math.min(totalPages - 1, nextPage));
    setPage(clamped);
    bodyScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadVercelZip = async (entry: ShowcaseDashboardEntry) => {
    const key = `zip_${entry.id}`;
    setBusyKey(key);
    try {
      const spec = buildShowcaseDashboardSpec(entry);
      await downloadReactZip(spec);
    } finally {
      setBusyKey(null);
    }
  };

  const handleDownloadTsx = (entry: ShowcaseDashboardEntry) => {
    const key = `tsx_${entry.id}`;
    setBusyKey(key);
    try {
      const spec = buildShowcaseDashboardSpec(entry);
      downloadVercelDropInTsx(spec);
    } finally {
      setBusyKey(null);
    }
  };

  const handleCopyTsx = async (entry: ShowcaseDashboardEntry) => {
    const spec = buildShowcaseDashboardSpec(entry);
    const tsx = buildVercelDropInTsx(spec);
    await navigator.clipboard.writeText(tsx);
    setCopiedId(entry.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === entry.id ? null : prev));
    }, 1800);
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="showcase-library-title"
      className="no-print m-auto w-[min(96vw,84rem)] max-h-[92vh] overflow-hidden rounded-2xl border p-0 shadow-2xl backdrop:bg-black/45 backdrop:backdrop-blur-[2px]"
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        color: theme.colors.text,
      }}
    >
      <div className="flex max-h-[92vh] flex-col">
        {/* Top Header */}
        <div
          className="flex flex-wrap items-start justify-between gap-3 border-b px-6 py-4"
          style={{ borderColor: theme.colors.border }}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="h-4 w-4" style={{ color: theme.colors.primary }} />
              <h2 id="showcase-library-title" className="text-base font-bold tracking-tight">
                {SHOWCASE_DASHBOARDS.length.toLocaleString()} Industry Dashboards Showcase
              </h2>
              <span
                className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
              >
                {SHOWCASE_DASHBOARDS.length.toLocaleString()} Blueprints · {SHOWCASE_SECTORS.length} Industries
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                style={{ backgroundColor: theme.colors.positiveSoft, color: theme.colors.positive }}
              >
                React 19 + Vercel Ready
              </span>
            </div>
            <p className="mt-1 text-xs" style={{ color: theme.colors.textMuted }}>
              Comprehensive multi-industry catalog combining official Tremor UI templates. Open in Studio to customize or download ready-to-deploy{' '}
              <strong style={{ color: theme.colors.textSecondary }}>Vercel + React ZIP</strong> and{' '}
              <strong style={{ color: theme.colors.textSecondary }}>&apos;use client&apos; Drop-In TSX</strong> bundles.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 hover:opacity-75 cursor-pointer"
            aria-label="Close Showcase Library"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search + Sector Tabs */}
        <div
          className="space-y-2.5 border-b px-6 py-3"
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex flex-1 min-w-[240px] items-center gap-2 rounded-xl border px-3 py-1.5 text-xs"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface }}
            >
              <Search className="h-3.5 w-3.5 shrink-0" style={{ color: theme.colors.textMuted }} />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(0);
                }}
                placeholder={`Search ${SHOWCASE_DASHBOARDS.length.toLocaleString()} dashboards across ${SHOWCASE_SECTORS.length} industries, personas, KPIs, or Tremor IDs...`}
                className="w-full bg-transparent outline-none"
                style={{ color: theme.colors.text }}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setFlagshipOnly((v) => !v);
                setPage(0);
              }}
              className="inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer"
              style={{
                borderColor: flagshipOnly ? theme.colors.primary : theme.colors.border,
                backgroundColor: flagshipOnly ? theme.colors.primarySoft : theme.colors.surface,
                color: flagshipOnly ? theme.colors.primary : theme.colors.textSecondary,
              }}
              title="Toggle curated Top 100 flagship blueprints"
            >
              <Sparkles className="h-3 w-3" />
              Top 100 Flagships
            </button>

            <span className="text-xs font-medium tabular-nums" style={{ color: theme.colors.textMuted }}>
              <strong style={{ color: theme.colors.text }}>{visibleDashboards.length.toLocaleString()}</strong> matches · Page {safePage + 1} / {totalPages}
            </span>
          </div>

          <div className="flex max-h-24 flex-wrap items-center gap-1.5 overflow-y-auto pr-1">
            {(['All', ...SHOWCASE_SECTORS] as const).map((sector) => {
              const active = selectedSector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  onClick={() => {
                    setSelectedSector(sector);
                    setPage(0);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer"
                  style={{
                    borderColor: active ? theme.colors.primary : theme.colors.border,
                    backgroundColor: active ? theme.colors.primary : theme.colors.surface,
                    color: active ? theme.colors.primaryText : theme.colors.textSecondary,
                  }}
                >
                  <span>{sector}</span>
                  <span
                    className="rounded-full px-1.5 py-0.2 text-[9px] tabular-nums"
                    style={{
                      backgroundColor: active ? 'rgba(255,255,255,0.2)' : theme.colors.surfaceMuted,
                      color: active ? theme.colors.primaryText : theme.colors.textMuted,
                    }}
                  >
                    {(sectorCounts[sector] || 0).toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Body Grid / Inspector */}
        <div ref={bodyScrollRef} className="flex-1 overflow-y-auto p-6">
          {inspectEntry ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setInspectEntry(null)}
                  className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
                >
                  ← Back to all {SHOWCASE_DASHBOARDS.length} dashboards
                </button>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadVercelZip(inspectEntry)}
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer"
                    style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Vercel ZIP
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyTsx(inspectEntry)}
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer"
                    style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
                  >
                    {copiedId === inspectEntry.id ? <Check className="h-3.5 w-3.5" style={{ color: theme.colors.positive }} /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedId === inspectEntry.id ? 'Copied Vercel TSX!' : 'Copy Drop-In TSX'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const spec = buildShowcaseDashboardSpec(inspectEntry);
                      onOpenDashboard(spec, inspectEntry);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
                    style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Open in Prism Studio
                  </button>
                </div>
              </div>

              <div
                className="rounded-xl border p-5 space-y-4"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: theme.colors.primary }}>
                      #{String(inspectEntry.rank).padStart(2, '0')} · {inspectEntry.sector} · {inspectEntry.persona}
                    </div>
                    <h3 className="mt-1 text-lg font-bold" style={{ color: theme.colors.text }}>
                      {inspectEntry.title}
                    </h3>
                    <p className="mt-1 text-xs" style={{ color: theme.colors.textSecondary }}>
                      {inspectEntry.summary}
                    </p>
                  </div>
                </div>

                <div
                  className="rounded-lg border p-3 text-xs"
                  style={{ borderColor: theme.colors.primary, backgroundColor: theme.colors.primarySoft, color: theme.colors.text }}
                >
                  <strong>Decision Impact:</strong> {inspectEntry.decisionImpact}
                </div>

                <div>
                  <div className="mb-2 text-xs font-bold" style={{ color: theme.colors.text }}>
                    Vercel / Next.js Integration Architecture ({getShowcaseTemplateIds(inspectEntry).length} Official Tremor Blocks Combined)
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-xs">
                    {[
                      ...inspectEntry.kpis.map((k) => ({ slot: 'KPI Card', title: k.title, blockId: k.blockId })),
                      { slot: 'Hero Trend (8-col)', title: inspectEntry.heroChart.title, blockId: inspectEntry.heroChart.blockId },
                      { slot: 'Breakdown (4-col)', title: inspectEntry.sideBreakdown.title, blockId: inspectEntry.sideBreakdown.blockId },
                      { slot: 'Primary Ledger (8-col)', title: inspectEntry.ledger.title, blockId: inspectEntry.ledger.blockId },
                      { slot: 'Health / Flow (4-col)', title: inspectEntry.workflowPanel.title, blockId: inspectEntry.workflowPanel.blockId },
                      ...inspectEntry.deepDive.map((d, di) => ({ slot: `Tab 2 · Panel ${di + 1}`, title: d.title, blockId: d.blockId })),
                    ].map((slot, si) => (
                      <div
                        key={si}
                        className="rounded-lg border p-2.5"
                        style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface }}
                      >
                        <div className="flex items-center justify-between text-[10px]">
                          <span style={{ color: theme.colors.textMuted }}>{slot.slot}</span>
                          <span className="font-mono font-semibold" style={{ color: theme.colors.primary }}>{slot.blockId}</span>
                        </div>
                        <div className="mt-1 font-semibold truncate" style={{ color: theme.colors.text }}>
                          {slot.title}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="rounded-lg border p-3 text-xs space-y-1"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary }}
                >
                  <div className="font-bold" style={{ color: theme.colors.text }}>Quick Vercel Deploy / App Router Setup:</div>
                  <div>1. <strong>Standalone Vercel Deploy:</strong> Click <em>Download Vercel ZIP</em> → unzip → run <code className="px-1 rounded bg-black/10">npm install &amp;&amp; npx vercel --prod</code> (includes <code className="px-1 rounded bg-black/10">vercel.json</code>).</div>
                  <div>2. <strong>Integrate into Existing Vercel / Next.js App:</strong> Click <em>Copy Drop-In TSX</em> or <em>Vercel TSX</em> → save as <code className="px-1 rounded bg-black/10">app/dashboard/page.tsx</code> (zero extra chart packages required, pre-marked <code className="px-1 rounded bg-black/10">&apos;use client&apos;</code>).</div>
                </div>
              </div>
            </div>
          ) : visibleDashboards.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center rounded-xl border border-dashed py-14 text-center"
              style={{ borderColor: theme.colors.borderStrong, color: theme.colors.textMuted }}
            >
              <Layers className="h-8 w-8 opacity-40" />
              <div className="mt-2 text-sm font-semibold">No showcase dashboards matched &ldquo;{query}&rdquo;</div>
              <div className="mt-0.5 text-xs">Try clearing your search or switching industry sectors above.</div>
            </div>
          ) : (
            <>
            <div className="grid gap-4 md:grid-cols-2">
              {pagedDashboards.map((entry) => {
                const entryTheme = THEMES[entry.themeId];
                const templateIds = getShowcaseTemplateIds(entry);
                const zipBusy = busyKey === `zip_${entry.id}`;
                const tsxBusy = busyKey === `tsx_${entry.id}`;
                const isCopied = copiedId === entry.id;

                return (
                  <div
                    key={entry.id}
                    className="flex flex-col justify-between rounded-xl border p-4 transition hover:shadow-sm"
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.canvas,
                    }}
                  >
                    <div>
                      {/* Card Meta Top */}
                      <div className="flex items-center justify-between gap-2 text-[10px]">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span
                            className="rounded-md px-1.5 py-0.5 font-mono font-bold tabular-nums"
                            style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
                          >
                            #{String(entry.rank).padStart(2, '0')}
                          </span>
                          <span className="font-semibold truncate" style={{ color: theme.colors.textSecondary }}>
                            {entry.sector}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span
                            className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5"
                            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.textMuted }}
                          >
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entryTheme.colors.primary }} />
                            {entryTheme.name}
                          </span>
                        </div>
                      </div>

                      {/* Title & Summary */}
                      <h3 className="mt-2 text-sm font-bold leading-snug" style={{ color: theme.colors.text }}>
                        {entry.title}
                      </h3>
                      <div className="mt-0.5 text-[11px] font-medium" style={{ color: theme.colors.primary }}>
                        {entry.useCase} · {entry.persona}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed" style={{ color: theme.colors.textMuted }}>
                        {entry.summary}
                      </p>

                      {/* Wireframe Combination Preview */}
                      <div
                        className="mt-3 rounded-lg border p-2.5 space-y-1.5"
                        style={{ borderColor: theme.colors.border, backgroundColor: entryTheme.colors.canvas }}
                      >
                        <div className="grid grid-cols-3 gap-1.5">
                          {entry.kpis.map((k, ki) => (
                            <div
                              key={ki}
                              className="rounded border px-2 py-1"
                              style={{ borderColor: entryTheme.colors.border, backgroundColor: entryTheme.colors.surface }}
                            >
                              <div className="text-[8px] font-mono truncate" style={{ color: entryTheme.colors.primary }}>
                                {k.blockId}
                              </div>
                              <div className="text-[9px] font-semibold truncate" style={{ color: entryTheme.colors.text }}>
                                {k.title}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-12 gap-1.5">
                          <div
                            className="col-span-8 rounded border px-2 py-1"
                            style={{ borderColor: entryTheme.colors.border, backgroundColor: entryTheme.colors.surface }}
                          >
                            <div className="text-[8px] font-mono truncate" style={{ color: entryTheme.colors.primary }}>
                              {entry.heroChart.blockId}
                            </div>
                            <div className="text-[9px] font-medium truncate" style={{ color: entryTheme.colors.textSecondary }}>
                              {entry.heroChart.title}
                            </div>
                          </div>
                          <div
                            className="col-span-4 rounded border px-2 py-1"
                            style={{ borderColor: entryTheme.colors.border, backgroundColor: entryTheme.colors.surface }}
                          >
                            <div className="text-[8px] font-mono truncate" style={{ color: entryTheme.colors.primary }}>
                              {entry.sideBreakdown.blockId}
                            </div>
                            <div className="text-[9px] font-medium truncate" style={{ color: entryTheme.colors.textSecondary }}>
                              Breakdown
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-12 gap-1.5">
                          <div
                            className="col-span-8 rounded border px-2 py-1"
                            style={{ borderColor: entryTheme.colors.border, backgroundColor: entryTheme.colors.surface }}
                          >
                            <div className="text-[8px] font-mono truncate" style={{ color: entryTheme.colors.primary }}>
                              {entry.ledger.blockId} · +{entry.deepDive.length} Tab 2 blocks
                            </div>
                          </div>
                          <div
                            className="col-span-4 rounded border px-2 py-1"
                            style={{ borderColor: entryTheme.colors.border, backgroundColor: entryTheme.colors.surface }}
                          >
                            <div className="text-[8px] font-mono truncate" style={{ color: entryTheme.colors.primary }}>
                              {entry.workflowPanel.blockId}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Unit + Template Badges */}
                      <div className="mt-2.5 flex flex-wrap items-center gap-1 text-[10px]">
                        {entry.unitTags.map((u) => (
                          <span
                            key={u}
                            className="rounded px-1.5 py-0.5 font-medium"
                            style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textSecondary }}
                          >
                            {u}
                          </span>
                        ))}
                        <span className="ml-auto text-[10px] font-mono" style={{ color: theme.colors.textMuted }}>
                          {templateIds.length} Tremor blocks
                        </span>
                      </div>
                    </div>

                    {/* Actions Row */}
                    <div
                      className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t pt-3"
                      style={{ borderColor: theme.colors.border }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          const spec = buildShowcaseDashboardSpec(entry);
                          onOpenDashboard(spec, entry);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition hover:opacity-90 cursor-pointer"
                        style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        Open in Studio
                      </button>

                      <button
                        type="button"
                        disabled={Boolean(busyKey)}
                        onClick={() => handleDownloadVercelZip(entry)}
                        className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition hover:opacity-85 disabled:opacity-50 cursor-pointer"
                        style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.text }}
                        title="Download standalone React + Tailwind + vercel.json ZIP project"
                      >
                        {zipBusy ? <Loader2 className="h-3 w-3 animate-spin" /> : <Download className="h-3 w-3" />}
                        Vercel ZIP
                      </button>

                      <button
                        type="button"
                        disabled={Boolean(busyKey)}
                        onClick={() => handleDownloadTsx(entry)}
                        className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition hover:opacity-85 disabled:opacity-50 cursor-pointer"
                        style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.text }}
                        title="Download single-file 'use client' TSX component for Next.js / Vercel"
                      >
                        {tsxBusy ? <Loader2 className="h-3 w-3 animate-spin" /> : <FileCode2 className="h-3 w-3" />}
                        Vercel TSX
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyTsx(entry)}
                        className="inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition hover:opacity-85 cursor-pointer"
                        style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary }}
                        title="Copy drop-in 'use client' TSX code"
                      >
                        {isCopied ? <Check className="h-3 w-3" style={{ color: theme.colors.positive }} /> : <Code2 className="h-3 w-3" />}
                        {isCopied ? 'Copied' : 'Copy'}
                      </button>

                      <button
                        type="button"
                        onClick={() => setInspectEntry(entry)}
                        className="ml-auto text-[11px] font-semibold underline-offset-2 hover:underline cursor-pointer"
                        style={{ color: theme.colors.primary }}
                      >
                        Specs
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            {totalPages > 1 && (
              <div
                className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs"
                style={{ borderColor: theme.colors.border, color: theme.colors.textMuted }}
              >
                <span className="tabular-nums">
                  Showing{' '}
                  <strong style={{ color: theme.colors.text }}>
                    {(safePage * PAGE_SIZE + 1).toLocaleString()}–{Math.min((safePage + 1) * PAGE_SIZE, visibleDashboards.length).toLocaleString()}
                  </strong>{' '}
                  of <strong style={{ color: theme.colors.text }}>{visibleDashboards.length.toLocaleString()}</strong> dashboards
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safePage === 0}
                    onClick={() => changePage(0)}
                    className="rounded-lg border px-2.5 py-1 font-medium disabled:opacity-40 cursor-pointer"
                    style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
                  >
                    « First
                  </button>
                  <button
                    type="button"
                    disabled={safePage === 0}
                    onClick={() => changePage(safePage - 1)}
                    className="rounded-lg border px-2.5 py-1 font-medium disabled:opacity-40 cursor-pointer"
                    style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
                  >
                    ‹ Prev
                  </button>
                  <span
                    className="rounded-lg px-2.5 py-1 font-semibold tabular-nums"
                    style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
                  >
                    Page {safePage + 1} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages - 1}
                    onClick={() => changePage(safePage + 1)}
                    className="rounded-lg border px-2.5 py-1 font-medium disabled:opacity-40 cursor-pointer"
                    style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
                  >
                    Next ›
                  </button>
                  <button
                    type="button"
                    disabled={safePage >= totalPages - 1}
                    onClick={() => changePage(totalPages - 1)}
                    className="rounded-lg border px-2.5 py-1 font-medium disabled:opacity-40 cursor-pointer"
                    style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
                  >
                    Last »
                  </button>
                </div>
              </div>
            )}
            </>
          )}
        </div>
      </div>
    </dialog>
  );
};
