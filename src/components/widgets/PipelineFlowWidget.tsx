import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { ThemeTokens, WidgetSpec } from '@shared/index.js';

type PipelineSpec = Extract<WidgetSpec, { type: 'pipeline_flow' }>;

interface PipelineFlowWidgetProps {
  widget: PipelineSpec;
  theme: ThemeTokens;
}

function stageTone(status: string, theme: ThemeTokens) {
  switch (status) {
    case 'optimal':
      return { bg: theme.colors.positiveSoft, color: theme.colors.positive, border: theme.colors.positive };
    case 'watch':
      return { bg: theme.colors.warningSoft, color: theme.colors.warning, border: theme.colors.warning };
    case 'critical':
      return { bg: theme.colors.negativeSoft, color: theme.colors.negative, border: theme.colors.negative };
    default:
      return { bg: theme.colors.primarySoft, color: theme.colors.primary, border: theme.colors.borderStrong };
  }
}

export const PipelineFlowWidget: React.FC<PipelineFlowWidgetProps> = ({ widget, theme }) => {
  return (
    <div className="flex h-full min-h-0 w-full items-stretch overflow-x-auto pb-0.5">
      <div className="flex h-full min-w-max flex-1 items-stretch gap-2 w-full">
        {widget.stages.map((stage, idx) => {
          const tone = stageTone(stage.status, theme);
          return (
            <React.Fragment key={stage.id}>
              <div
                className="flex min-w-[140px] flex-1 flex-col justify-between rounded-xl border p-3 transition hover:-translate-y-0.5"
                style={{
                  borderColor: stage.status === 'watch' || stage.status === 'critical' ? tone.border : theme.colors.border,
                  backgroundColor: theme.colors.canvas,
                }}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className="rounded-md px-1.5 py-0.5 font-mono-num text-[10px] font-bold"
                    style={{ backgroundColor: tone.bg, color: tone.color }}
                  >
                    {stage.code || `S${idx + 1}`}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: tone.color }}
                    title={stage.status}
                  />
                </div>

                <div className="my-2">
                  <div className="text-xs font-bold leading-snug" style={{ color: theme.colors.text }}>
                    {stage.label}
                  </div>
                  <div className="mt-1 font-mono-num text-base font-bold" style={{ color: theme.colors.text }}>
                    {stage.metric}
                  </div>
                  {stage.subMetric && (
                    <div className="mt-0.5 text-[10px]" style={{ color: theme.colors.textMuted }}>
                      {stage.subMetric}
                    </div>
                  )}
                </div>

                {stage.owner && (
                  <div className="text-[10px] font-medium truncate" style={{ color: theme.colors.textSecondary }}>
                    {stage.owner}
                  </div>
                )}
              </div>

              {idx < widget.stages.length - 1 && (
                <div className="flex shrink-0 flex-col items-center justify-center gap-0.5 px-0.5">
                  <ArrowRight className="h-4 w-4" style={{ color: theme.colors.textMuted }} />
                  {stage.dropOff && (
                    <span
                      className="rounded-full px-1.5 py-0.5 font-mono-num text-[9px] font-semibold whitespace-nowrap"
                      style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textSecondary }}
                    >
                      {stage.dropOff}
                    </span>
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
