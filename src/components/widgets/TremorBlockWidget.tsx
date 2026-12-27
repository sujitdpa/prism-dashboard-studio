import React from 'react';
import { getOfficialTremorBlock, type ThemeTokens, type WidgetSpec } from '@shared/index.js';
import { TREMOR_BLOCKS, type TremorBlockTemplate } from '@/lib/exporters/tremorJsx.js';
import { TremorBlockPreview } from '../studio/TremorBlockPreview.js';

type TremorBlockSpec = Extract<WidgetSpec, { type: 'tremor_block' }>;

interface TremorBlockWidgetProps {
  widget: TremorBlockSpec;
  rows?: Record<string, unknown>[];
  theme: ThemeTokens;
}

/**
 * Renders any of the 32 native Tremor blocks or 323 official Tremor UI block templates
 * on the Prism dashboard canvas, bound to real dataset/widget data when available.
 */
export const TremorBlockWidget: React.FC<TremorBlockWidgetProps> = ({
  widget,
  rows = [],
  theme,
}) => {
  const coreBlock = TREMOR_BLOCKS.find((b) => b.id === widget.blockId);
  const official = coreBlock ? undefined : getOfficialTremorBlock(widget.blockId);

  const previewBlock: TremorBlockTemplate | undefined =
    coreBlock ||
    (official
      ? {
          id: official.previewBlockId,
          name: official.name,
          category: official.prismCategory,
          description: official.description,
          code: '',
        }
      : undefined);

  if (!previewBlock) {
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
    <div className="flex h-full min-h-0 w-full flex-1 flex-col overflow-auto">
      <TremorBlockPreview
        block={previewBlock}
        theme={theme}
        fill
        title={widget.title}
        subtitle={widget.subtitle}
        widget={widget}
        rows={rows}
        officialMeta={official}
      />
    </div>
  );
};
