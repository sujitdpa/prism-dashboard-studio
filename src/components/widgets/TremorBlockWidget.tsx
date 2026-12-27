import React from 'react';
import type { ThemeTokens, WidgetSpec } from '@shared/index.js';
import { TREMOR_BLOCKS } from '@/lib/exporters/tremorJsx.js';
import { TremorBlockPreview } from '../studio/TremorBlockPreview.js';

type TremorBlockSpec = Extract<WidgetSpec, { type: 'tremor_block' }>;

interface TremorBlockWidgetProps {
  widget: TremorBlockSpec;
  theme: ThemeTokens;
}

/**
 * Renders any Tremor block verbatim on the Prism dashboard canvas using the
 * exact same component preview, spacing, and visual format shown in the Tremor Blocks gallery.
 */
export const TremorBlockWidget: React.FC<TremorBlockWidgetProps> = ({ widget, theme }) => {
  const block = TREMOR_BLOCKS.find((b) => b.id === widget.blockId);

  if (!block) {
    return (
      <div
        className="flex h-full items-center justify-center rounded-xl border border-dashed p-4 text-center text-xs"
        style={{
          borderColor: theme.colors.borderStrong,
          color: theme.colors.textMuted,
          backgroundColor: theme.colors.canvas,
        }}
      >
        Tremor block “{widget.blockId}” could not be found.
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-center overflow-auto pt-1">
      <div
        className="rounded-xl border p-4"
        style={{
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.canvas,
        }}
      >
        <TremorBlockPreview block={block} theme={theme} />
      </div>
    </div>
  );
};
