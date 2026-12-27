import React from 'react';
import { AlertTriangle, CheckCircle2, Info, Sparkles } from 'lucide-react';
import type { ThemeTokens, WidgetSpec } from '@shared/index.js';

type InsightSpec = Extract<WidgetSpec, { type: 'insight_card' }>;

interface InsightCardWidgetProps {
  widget: InsightSpec;
  theme: ThemeTokens;
}

export const InsightCardWidget: React.FC<InsightCardWidgetProps> = ({ widget, theme }) => {
  const toneMeta =
    widget.tone === 'positive'
      ? { bg: theme.colors.positiveSoft, color: theme.colors.positive, Icon: CheckCircle2, label: 'Positive Signal' }
      : widget.tone === 'warning'
        ? { bg: theme.colors.warningSoft, color: theme.colors.warning, Icon: AlertTriangle, label: 'Watch Item' }
        : widget.tone === 'critical'
          ? { bg: theme.colors.negativeSoft, color: theme.colors.negative, Icon: AlertTriangle, label: 'Action Required' }
          : { bg: theme.colors.primarySoft, color: theme.colors.primary, Icon: Sparkles, label: 'Executive Insight' };

  const Icon = toneMeta.Icon || Info;

  return (
    <div className="flex h-full flex-col justify-between gap-3 overflow-auto pr-1">
      <div
        className="space-y-1.5 rounded-lg border-l-4 px-3.5 py-2.5"
        style={{ backgroundColor: toneMeta.bg, borderLeftColor: toneMeta.color }}
      >
        <div
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold"
          style={{ color: toneMeta.color }}
        >
          <Icon className="h-3.5 w-3.5" />
          {toneMeta.label}
        </div>
        <h4 className="text-sm font-semibold leading-snug" style={{ color: theme.colors.text }}>
          {widget.headline}
        </h4>
        <p className="text-xs leading-relaxed" style={{ color: theme.colors.textSecondary }}>
          {widget.summary}
        </p>
      </div>

      {widget.highlights.length > 0 && (
        <ul className="space-y-1.5">
          {widget.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-xs leading-relaxed" style={{ color: theme.colors.textSecondary }}>
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: toneMeta.color }}
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}

      {widget.recommendedActions.length > 0 && (
        <div className="space-y-1.5 pt-2" style={{ borderTop: `1px solid ${theme.colors.border}` }}>
          <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
            Recommended Actions
          </div>
          <div className="flex flex-col gap-1">
            {widget.recommendedActions.map((act, i) => (
              <div
                key={i}
                className="rounded-lg px-2.5 py-1.5 text-[11px] font-medium"
                style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.text }}
              >
                → {act}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
