import React, { useState } from 'react';
import {
  CheckCircle2,
  Code2,
  FileCode2,
  FileJson,
  FileSpreadsheet,
  Image as ImageIcon,
  Loader2,
  Printer,
  X,
} from 'lucide-react';
import type { DashboardSpec, ThemeTokens } from '@shared/index.js';
import { downloadAllDatasetsCsv, downloadDashboardJson } from '@/lib/exporters/jsonCsv.js';
import { exportElementAsPng, printDashboardAsPdf } from '@/lib/exporters/snapshot.js';
import { downloadOfflineHtml } from '@/lib/exporters/offlineHtml.js';
import { downloadReactZip } from '@/lib/exporters/reactZip.js';
import { downloadVercelDropInTsx } from '@/lib/exporters/vercelBundle.js';

interface ExportModalProps {
  spec: DashboardSpec;
  theme: ThemeTokens;
  canvasRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  spec,
  theme,
  canvasRef,
  onClose,
}) => {
  const [busy, setBusy] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const runExport = async (key: string, fn: () => Promise<void> | void) => {
    setBusy(key);
    setError(null);
    setDone(null);
    try {
      await fn();
      setDone(key);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed');
    } finally {
      setBusy(null);
    }
  };

  const slug = spec.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'dashboard';

  const cards = [
    {
      key: 'react',
      icon: Code2,
      title: 'Vercel + React Project ZIP',
      desc: "Full Vite + React 19 + Tailwind v4 app with vercel.json, 'use client' components & README deploy guide.",
      action: () => downloadReactZip(spec),
    },
    {
      key: 'vercel_tsx',
      icon: FileCode2,
      title: 'Vercel / Next.js Drop-In TSX',
      desc: "Single zero-dependency 'use client' TSX file ready to drop into any Vercel Next.js App Router or React app.",
      action: () => downloadVercelDropInTsx(spec),
    },
    {
      key: 'json',
      icon: FileJson,
      title: 'JSON Blueprint',
      desc: 'Full re-importable DashboardSpec with layout coordinates, theme, filters, and inline data.',
      action: () => downloadDashboardJson(spec),
    },
    {
      key: 'csv',
      icon: FileSpreadsheet,
      title: 'CSV Dataset Export',
      desc: 'Formula-injection-safe RFC-4180 CSV export of the dashboard records table.',
      action: () => downloadAllDatasetsCsv(spec),
    },
    {
      key: 'png',
      icon: ImageIcon,
      title: 'High-DPI PNG Snapshot',
      desc: '2x crisp image of the currently active dashboard tab styled with your active theme.',
      action: async () => {
        if (!canvasRef.current) throw new Error('Dashboard canvas is not ready.');
        await exportElementAsPng(canvasRef.current, `${slug}.png`, theme.colors.canvas);
      },
    },
    {
      key: 'pdf',
      icon: Printer,
      title: 'Print-Friendly PDF',
      desc: 'Opens the browser print dialog with clean vector print rules and hidden studio chrome.',
      action: () => {
        onClose();
        setTimeout(() => printDashboardAsPdf(), 180);
      },
    },
    {
      key: 'html',
      icon: FileCode2,
      title: 'Standalone Offline HTML',
      desc: 'Single self-contained .html with bundled ECharts, TopoJSON maps, tabs, filters & theme switcher.',
      action: () => downloadOfflineHtml(spec),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
      <div
        className="w-full max-w-2xl rounded-2xl border p-6"
        style={{
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          color: theme.colors.text,
          boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
        }}
      >
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold tracking-tight">Export Dashboard</h3>
            <p className="mt-0.5 text-xs" style={{ color: theme.colors.textMuted }}>
              Choose any format — all snapshots, offline HTML, and source code preserve your active theme ({theme.name}).
            </p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 hover:opacity-70 cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {cards.map((c) => {
            const Icon = c.icon;
            const isBusy = busy === c.key;
            const isDone = done === c.key;
            return (
              <button
                key={c.key}
                type="button"
                disabled={Boolean(busy)}
                onClick={() => runExport(c.key, c.action)}
                className="flex flex-col items-start rounded-xl border p-4 text-left transition hover:opacity-90 disabled:opacity-60 cursor-pointer"
                style={{
                  borderColor: isDone ? theme.colors.positive : theme.colors.border,
                  backgroundColor: theme.colors.canvas,
                }}
              >
                <div className="flex w-full items-center justify-between">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-lg"
                    style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
                  >
                    {isBusy ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : isDone ? (
                      <CheckCircle2 className="h-4 w-4" style={{ color: theme.colors.positive }} />
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}
                  </div>
                  {isDone && (
                    <span className="text-[10px] font-semibold" style={{ color: theme.colors.positive }}>
                      Downloaded
                    </span>
                  )}
                </div>
                <div className="mt-3 text-xs font-bold" style={{ color: theme.colors.text }}>
                  {c.title}
                </div>
                <div className="mt-1 text-[11px] leading-relaxed" style={{ color: theme.colors.textMuted }}>
                  {c.desc}
                </div>
              </button>
            );
          })}
        </div>

        {error && (
          <div
            className="mt-4 rounded-xl border px-3 py-2 text-xs font-medium"
            style={{ borderColor: theme.colors.negative, backgroundColor: theme.colors.negativeSoft, color: theme.colors.negative }}
          >
            {error}
          </div>
        )}
      </div>
    </div>
  );
};
