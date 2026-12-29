import React, { useState } from 'react';
import { Activity, ArrowUpRight, CheckCircle2, Cloud, DollarSign, Layers, TrendingUp } from 'lucide-react';

type PreviewDomainId = 'saas' | 'finops' | 'clinical';

interface PreviewDomainSpec {
  id: PreviewDomainId;
  label: string;
  title: string;
  badge: string;
  kpis: Array<{ label: string; value: string; delta: string; positive: boolean }>;
  seriesLabel: string;
  points: number[];
  bars: Array<{ label: string; value: string; pct: number }>;
}

const PREVIEW_DOMAINS: PreviewDomainSpec[] = [
  {
    id: 'saas',
    label: 'SaaS Revenue',
    title: 'ARR & Net Retention Cockpit',
    badge: 'Executive',
    kpis: [
      { label: 'Annual Recurring Rev', value: '$4.82M', delta: '+18.4%', positive: true },
      { label: 'Net Dollar Retention', value: '121.6%', delta: '+3.1 pts', positive: true },
      { label: 'Logo Churn (30d)', value: '1.14%', delta: '-0.4%', positive: true },
    ],
    seriesLabel: 'Monthly ARR Trajectory ($K)',
    points: [28, 34, 33, 42, 48, 53, 59, 66, 71, 79, 86, 94],
    bars: [
      { label: 'Enterprise Tier', value: '$2.9M', pct: 84 },
      { label: 'Growth Mid-Market', value: '$1.3M', pct: 56 },
      { label: 'Self-Serve Pro', value: '$620K', pct: 34 },
    ],
  },
  {
    id: 'finops',
    label: 'Cloud FinOps',
    title: 'Multi-Cloud Spend & Unit Cost',
    badge: 'Infra Ops',
    kpis: [
      { label: 'Monthly Cloud Run-Rate', value: '$142.8K', delta: '-9.2%', positive: true },
      { label: 'Committed Coverage', value: '84.5%', delta: '+6.0%', positive: true },
      { label: 'Idle Compute Waste', value: '$3.1K', delta: '-41%', positive: true },
    ],
    seriesLabel: 'Daily Spend vs Budget ($)',
    points: [82, 79, 76, 74, 77, 68, 65, 62, 58, 54, 52, 49],
    bars: [
      { label: 'Kubernetes Prod', value: '$64.2K', pct: 78 },
      { label: 'Data Warehouse', value: '$41.9K', pct: 58 },
      { label: 'AI Inference GPU', value: '$26.4K', pct: 42 },
    ],
  },
  {
    id: 'clinical',
    label: 'Clinical Ops',
    title: 'Outpatient Throughput & SLA',
    badge: 'Healthcare',
    kpis: [
      { label: 'Median Wait Time', value: '14.2m', delta: '-22%', positive: true },
      { label: 'Bed Occupancy Rate', value: '81.4%', delta: '+2.3%', positive: true },
      { label: 'Same-Day Discharge', value: '93.8%', delta: '+4.1%', positive: true },
    ],
    seriesLabel: 'Daily Patient Encounters',
    points: [44, 52, 49, 61, 58, 67, 73, 70, 78, 84, 81, 89],
    bars: [
      { label: 'Cardiology Clinic', value: '412 pts', pct: 82 },
      { label: 'Urgent Care Wing', value: '356 pts', pct: 68 },
      { label: 'Diagnostics Lab', value: '284 pts', pct: 51 },
    ],
  },
];

function buildSvgPolyline(points: number[], width: number, height: number): { line: string; area: string } {
  const min = Math.min(...points) - 8;
  const max = Math.max(...points) + 6;
  const span = Math.max(1, max - min);
  const coords = points.map((p, idx) => {
    const x = (idx / Math.max(1, points.length - 1)) * width;
    const y = height - ((p - min) / span) * (height - 10) - 5;
    return [Number(x.toFixed(1)), Number(y.toFixed(1))] as const;
  });
  const line = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
  const area = `${line} L${width},${height} L0,${height} Z`;
  return { line, area };
}

export const LandingHeroPreview: React.FC = () => {
  const [domainId, setDomainId] = useState<PreviewDomainId>('saas');
  const active = PREVIEW_DOMAINS.find((d) => d.id === domainId) ?? PREVIEW_DOMAINS[0];
  const svgW = 320;
  const svgH = 74;
  const { line, area } = buildSvgPolyline(active.points, svgW, svgH);

  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-3.5 sm:p-4 text-left"
      style={{
        borderColor: 'var(--d-border)',
        backgroundColor: 'var(--d-surface)',
        boxShadow: 'var(--d-shadow-elevated)',
      }}
      aria-label="Interactive dashboard preview"
    >
      {/* Mock browser chrome */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5" style={{ borderColor: 'var(--d-border)' }}>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span
            className="ml-2 rounded-md px-2 py-0.5 text-[10px] font-medium font-mono-num"
            style={{ backgroundColor: 'var(--d-canvas)', color: 'var(--d-text-muted)' }}
          >
            prism.studio/live-preview
          </span>
        </div>

        <div
          className="inline-flex rounded-lg border p-0.5"
          style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}
          role="tablist"
          aria-label="Preview domain"
        >
          {PREVIEW_DOMAINS.map((d) => {
            const isSelected = d.id === active.id;
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setDomainId(d.id)}
                className="cursor-pointer rounded-md px-2 py-1 text-[10px] font-semibold transition"
                style={{
                  backgroundColor: isSelected ? 'var(--d-surface)' : 'transparent',
                  color: isSelected ? 'var(--d-primary)' : 'var(--d-text-muted)',
                  boxShadow: isSelected ? '0 1px 2px rgba(15,23,42,0.06)' : 'none',
                }}
              >
                {d.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dashboard header strip */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            {active.id === 'saas' ? (
              <DollarSign className="h-3.5 w-3.5" style={{ color: 'var(--d-primary)' }} />
            ) : active.id === 'finops' ? (
              <Cloud className="h-3.5 w-3.5" style={{ color: 'var(--d-primary)' }} />
            ) : (
              <Activity className="h-3.5 w-3.5" style={{ color: 'var(--d-primary)' }} />
            )}
            <span className="truncate text-xs font-bold" style={{ color: 'var(--d-text)' }}>
              {active.title}
            </span>
          </div>
        </div>
        <span
          className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
          style={{ backgroundColor: 'var(--d-primary-soft)', color: 'var(--d-primary)' }}
        >
          <Layers className="h-2.5 w-2.5" />
          {active.badge}
        </span>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-2">
        {active.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border p-2.5 transition"
            style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}
          >
            <div className="truncate text-[10px] font-medium" style={{ color: 'var(--d-text-muted)' }}>
              {kpi.label}
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-1">
              <span className="tabular-nums text-sm font-bold tracking-tight" style={{ color: 'var(--d-text)' }}>
                {kpi.value}
              </span>
              <span
                className="inline-flex items-center gap-0.5 rounded px-1 py-0.5 text-[9px] font-semibold tabular-nums"
                style={{
                  backgroundColor: 'var(--d-positive-soft)',
                  color: 'var(--d-positive)',
                }}
              >
                <ArrowUpRight className="h-2.5 w-2.5" />
                {kpi.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Sparkline + BarList bento row */}
      <div className="mt-2.5 grid gap-2.5 sm:grid-cols-12">
        <div
          className="rounded-xl border p-3 sm:col-span-7"
          style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}
        >
          <div className="mb-1.5 flex items-center justify-between text-[10px]">
            <span className="font-semibold" style={{ color: 'var(--d-text-secondary)' }}>
              {active.seriesLabel}
            </span>
            <span className="inline-flex items-center gap-1 font-medium" style={{ color: 'var(--d-positive)' }}>
              <TrendingUp className="h-3 w-3" />
              Live Trend
            </span>
          </div>
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="h-20 w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`prism-area-${active.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--d-primary)" stopOpacity="0.24" />
                <stop offset="100%" stopColor="var(--d-primary)" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            <path d={area} fill={`url(#prism-area-${active.id})`} />
            <path d={line} fill="none" stroke="var(--d-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div
          className="rounded-xl border p-3 sm:col-span-5"
          style={{ borderColor: 'var(--d-border)', backgroundColor: 'var(--d-canvas)' }}
        >
          <div className="mb-2 text-[10px] font-semibold" style={{ color: 'var(--d-text-secondary)' }}>
            Top Breakdown
          </div>
          <div className="space-y-2">
            {active.bars.map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="truncate font-medium" style={{ color: 'var(--d-text)' }}>
                    {bar.label}
                  </span>
                  <span className="tabular-nums font-semibold" style={{ color: 'var(--d-text-secondary)' }}>
                    {bar.value}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--d-surface-muted)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${bar.pct}%`, backgroundColor: 'var(--d-primary)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Provenance footer */}
      <div className="mt-2.5 flex items-center justify-between text-[10px]" style={{ color: 'var(--d-text-muted)' }}>
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 className="h-3 w-3" style={{ color: 'var(--d-positive)' }} />
          Tremor Blocks · Responsive 12-col Grid
        </span>
        <span className="font-mono-num">React + Vercel Export</span>
      </div>
    </div>
  );
};
