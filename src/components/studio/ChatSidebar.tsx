import React, { useRef, useState } from 'react';
import {
  Copy,
  Loader2,
  Pencil,
  Send,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';
import {
  WIDGET_REGISTRY,
  type ChatMessage,
  type GridItem,
  type ThemeTokens,
  type WidgetSpec,
  type WidgetType,
} from '@shared/index.js';

interface ChatSidebarProps {
  messages: ChatMessage[];
  suggestions: string[];
  loading: boolean;
  canUndo: boolean;
  theme: ThemeTokens;
  activeTabLabel: string;
  embedded?: boolean;
  activePanel?: 'copilot' | 'inspector';
  onPanelChange?: (panel: 'copilot' | 'inspector') => void;
  selectedWidget?: WidgetSpec | null;
  selectedLayout?: GridItem | null;
  onUpdateWidget?: (updated: WidgetSpec) => void;
  onUpdateWidgetSize?: (widgetId: string, w: number, h: number) => void;
  onOpenFullEditor?: (widget: WidgetSpec) => void;
  onDuplicateWidget?: (widgetId: string) => void;
  onDeleteWidget?: (widgetId: string) => void;
  onSend: (instruction: string) => Promise<void>;
  onUndo: () => void;
  onClose: () => void;
}

export const ChatSidebar: React.FC<ChatSidebarProps> = ({
  messages,
  suggestions,
  loading,
  canUndo,
  theme,
  activeTabLabel,
  embedded = false,
  activePanel = 'copilot',
  onPanelChange,
  selectedWidget = null,
  selectedLayout = null,
  onUpdateWidget,
  onUpdateWidgetSize,
  onOpenFullEditor,
  onDuplicateWidget,
  onDeleteWidget,
  onSend,
  onUndo,
  onClose,
}) => {
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  const submit = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setInput('');
    await onSend(trimmed);
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
  };

  const RootTag = embedded ? 'section' : 'aside';
  const showTabs = Boolean(onPanelChange);
  const swappable = selectedWidget ? WIDGET_REGISTRY[selectedWidget.type].swappableTo : [];

  return (
    <RootTag
      aria-label="Prism Copilot and Widget Inspector"
      className={
        embedded
          ? 'no-print flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl border'
          : 'no-print flex h-full w-full flex-col border-l sm:w-80 lg:w-[356px] shrink-0'
      }
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        color: theme.colors.text,
      }}
    >
      <div
        className={`flex items-center justify-between border-b ${embedded ? 'px-3 py-2.5' : 'px-4 py-3'}`}
        style={{ borderColor: theme.colors.border }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`flex shrink-0 items-center justify-center rounded-lg ${embedded ? 'h-6 w-6' : 'h-7 w-7'}`}
            style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
          >
            {activePanel === 'inspector' ? (
              <SlidersHorizontal className={embedded ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
            ) : (
              <Sparkles className={embedded ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
            )}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold truncate" style={{ color: theme.colors.text }}>
              {activePanel === 'inspector' ? 'Widget Inspector' : 'Prism Copilot'}
            </div>
            <div className="text-[10px] truncate" style={{ color: theme.colors.textMuted }}>
              {activePanel === 'inspector' && selectedWidget
                ? selectedWidget.title
                : `Refining: ${activeTabLabel}`}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-0.5 shrink-0">
          {canUndo && (
            <button
              type="button"
              onClick={onUndo}
              className="rounded-lg p-1.5 hover:opacity-80 cursor-pointer"
              style={{ color: theme.colors.textSecondary }}
              title="Undo last change"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 hover:opacity-80 cursor-pointer"
            style={{ color: theme.colors.textMuted }}
            title="Hide panel"
          >
            <X className={embedded ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
          </button>
        </div>
      </div>

      {showTabs && (
        <div className="grid grid-cols-2 gap-1 border-b p-1.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
          <button
            type="button"
            onClick={() => onPanelChange?.('copilot')}
            className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-semibold transition"
            style={{
              backgroundColor: activePanel === 'copilot' ? theme.colors.surface : 'transparent',
              color: activePanel === 'copilot' ? theme.colors.primary : theme.colors.textMuted,
              boxShadow: activePanel === 'copilot' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
            }}
          >
            <Sparkles className="h-3 w-3" />
            Copilot
          </button>
          <button
            type="button"
            onClick={() => onPanelChange?.('inspector')}
            className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-semibold transition"
            style={{
              backgroundColor: activePanel === 'inspector' ? theme.colors.surface : 'transparent',
              color: activePanel === 'inspector' ? theme.colors.primary : theme.colors.textMuted,
              boxShadow: activePanel === 'inspector' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
            }}
          >
            <SlidersHorizontal className="h-3 w-3" />
            Inspector
          </button>
        </div>
      )}

      {activePanel === 'inspector' ? (
        <div className="min-h-0 flex-1 overflow-y-auto p-4 space-y-4">
          {!selectedWidget ? (
            <div
              className="rounded-xl border border-dashed p-5 text-center"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
            >
              <SlidersHorizontal className="mx-auto h-5 w-5" style={{ color: theme.colors.textMuted }} />
              <div className="mt-2 text-xs font-semibold" style={{ color: theme.colors.text }}>
                No widget selected
              </div>
              <p className="mt-1 text-[11px] leading-relaxed" style={{ color: theme.colors.textMuted }}>
                Click any card on the canvas (in Edit mode) or choose <strong>Inspect Widget</strong> from its menu to tune its title, visualization type, and 12-column span.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
                    Title
                  </label>
                  <input
                    type="text"
                    value={selectedWidget.title}
                    onChange={(e) => onUpdateWidget?.({ ...selectedWidget, title: e.target.value })}
                    className="w-full rounded-lg border px-2.5 py-1.5 text-xs font-semibold outline-none"
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.canvas,
                      color: theme.colors.text,
                    }}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
                    Subtitle
                  </label>
                  <textarea
                    rows={2}
                    value={selectedWidget.subtitle ?? ''}
                    onChange={(e) => onUpdateWidget?.({ ...selectedWidget, subtitle: e.target.value })}
                    className="w-full resize-none rounded-lg border px-2.5 py-1.5 text-xs outline-none"
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.canvas,
                      color: theme.colors.text,
                    }}
                  />
                </div>

                {swappable.length > 0 && (
                  <div>
                    <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
                      Visualization Type
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[selectedWidget.type, ...swappable].map((wt) => {
                        const active = selectedWidget.type === wt;
                        return (
                          <button
                            key={wt}
                            type="button"
                            onClick={() => onUpdateWidget?.({ ...selectedWidget, type: wt } as WidgetSpec)}
                            className="cursor-pointer rounded-lg border px-2 py-1.5 text-left text-[11px] font-medium transition"
                            style={{
                              borderColor: active ? theme.colors.primary : theme.colors.border,
                              backgroundColor: active ? theme.colors.primarySoft : theme.colors.canvas,
                              color: active ? theme.colors.primary : theme.colors.textSecondary,
                            }}
                          >
                            {WIDGET_REGISTRY[wt].label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {selectedLayout && onUpdateWidgetSize && (
                  <>
                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
                        <span>Column Span</span>
                        <span className="font-mono-num">{selectedLayout.w} / 12</span>
                      </div>
                      <div className="grid grid-cols-5 gap-1">
                        {[3, 4, 6, 8, 12].map((wCols) => {
                          const active = selectedLayout.w === wCols;
                          return (
                            <button
                              key={wCols}
                              type="button"
                              onClick={() => onUpdateWidgetSize(selectedWidget.id, wCols, selectedLayout.h)}
                              className="cursor-pointer rounded-lg border py-1.5 text-[11px] font-semibold font-mono-num transition"
                              style={{
                                borderColor: active ? theme.colors.primary : theme.colors.border,
                                backgroundColor: active ? theme.colors.primarySoft : theme.colors.canvas,
                                color: active ? theme.colors.primary : theme.colors.textSecondary,
                              }}
                            >
                              {wCols}c
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
                        <span>Row Height</span>
                        <span className="font-mono-num">{selectedLayout.h}u</span>
                      </div>
                      <div className="grid grid-cols-5 gap-1">
                        {[3, 4, 5, 6, 8].map((hUnits) => {
                          const active = selectedLayout.h === hUnits;
                          return (
                            <button
                              key={hUnits}
                              type="button"
                              onClick={() => onUpdateWidgetSize(selectedWidget.id, selectedLayout.w, hUnits)}
                              className="cursor-pointer rounded-lg border py-1.5 text-[11px] font-semibold font-mono-num transition"
                              style={{
                                borderColor: active ? theme.colors.primary : theme.colors.border,
                                backgroundColor: active ? theme.colors.primarySoft : theme.colors.canvas,
                                color: active ? theme.colors.primary : theme.colors.textSecondary,
                              }}
                            >
                              {hUnits}u
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="space-y-2 border-t pt-4" style={{ borderColor: theme.colors.border }}>
                {onOpenFullEditor && (
                  <button
                    type="button"
                    onClick={() => onOpenFullEditor(selectedWidget)}
                    className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition hover:opacity-90"
                    style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Open Full Widget Editor
                  </button>
                )}
                <div className="grid grid-cols-2 gap-2">
                  {onDuplicateWidget && (
                    <button
                      type="button"
                      onClick={() => onDuplicateWidget(selectedWidget.id)}
                      className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium"
                      style={{
                        borderColor: theme.colors.border,
                        backgroundColor: theme.colors.canvas,
                        color: theme.colors.textSecondary,
                      }}
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Duplicate
                    </button>
                  )}
                  {onDeleteWidget && (
                    <button
                      type="button"
                      onClick={() => onDeleteWidget(selectedWidget.id)}
                      className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium"
                      style={{
                        borderColor: theme.colors.border,
                        backgroundColor: theme.colors.canvas,
                        color: theme.colors.negative,
                      }}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <>
          <div className={`min-h-0 flex-1 overflow-y-auto space-y-2.5 ${embedded ? 'p-2.5' : 'p-4'}`}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className="max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed"
                  style={
                    msg.role === 'user'
                      ? { backgroundColor: theme.colors.primary, color: theme.colors.primaryText }
                      : {
                          backgroundColor: theme.colors.surfaceMuted,
                          color: theme.colors.text,
                        }
                  }
                >
                  <div>{msg.content}</div>
                  {msg.changes && msg.changes.length > 0 && (
                    <div className="mt-2 space-y-1 border-t pt-2" style={{ borderColor: theme.colors.border }}>
                      {msg.changes.map((c, idx) => (
                        <div key={idx} className="text-[11px] font-medium" style={{ color: theme.colors.positive }}>
                          ✓ {c}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs" style={{ color: theme.colors.textMuted }}>
                <Loader2 className="h-3.5 w-3.5 animate-spin" style={{ color: theme.colors.primary }} />
                Updating dashboard…
              </div>
            )}
            <div ref={endRef} />
          </div>

          {suggestions.length > 0 && (
            <div className="border-t px-3 pt-2.5 pb-1.5 flex flex-wrap gap-1.5" style={{ borderColor: theme.colors.border }}>
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={loading}
                  onClick={() => submit(s)}
                  className="rounded-full border px-2.5 py-1 text-[10px] font-medium text-left transition hover:opacity-80 disabled:opacity-40 cursor-pointer"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.canvas,
                    color: theme.colors.textSecondary,
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
            className="border-t p-3"
            style={{ borderColor: theme.colors.border }}
          >
            <div
              className="flex items-center gap-2 rounded-xl border px-3 py-2"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask to refine layout, theme, charts…"
                className="flex-1 bg-transparent text-xs outline-none"
                style={{ color: theme.colors.text }}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flex h-7 w-7 items-center justify-center rounded-lg disabled:opacity-40 cursor-pointer"
                style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}
                aria-label="Send refinement"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        </>
      )}
    </RootTag>
  );
};

