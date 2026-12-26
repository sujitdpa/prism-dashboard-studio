import React, { useRef, useState } from 'react';
import { Loader2, Send, Sparkles, Undo2, X } from 'lucide-react';
import type { ChatMessage, ThemeTokens } from '@shared/index.js';

interface ChatSidebarProps {
  messages: ChatMessage[];
  suggestions: string[];
  loading: boolean;
  canUndo: boolean;
  theme: ThemeTokens;
  activeTabLabel: string;
  embedded?: boolean;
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

  return (
    <RootTag
      aria-label="Prism Copilot"
      className={
        embedded
          ? 'no-print flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl border'
          : 'no-print flex h-full w-full flex-col border-l sm:w-80 lg:w-[340px] shrink-0'
      }
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        color: theme.colors.text,
      }}
    >
      <div
        className={`flex items-center justify-between border-b ${embedded ? 'px-3 py-2.5' : 'px-4 py-3.5'}`}
        style={{ borderColor: theme.colors.border }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`flex shrink-0 items-center justify-center rounded-lg ${embedded ? 'h-6 w-6' : 'h-7 w-7'}`}
            style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
          >
            <Sparkles className={embedded ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold truncate" style={{ color: theme.colors.text }}>
              Prism Copilot
            </div>
            <div className="text-[10px] truncate" style={{ color: theme.colors.textMuted }}>
              Refining: {activeTabLabel}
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
            title="Hide Prism Copilot"
          >
            <X className={embedded ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
          </button>
        </div>
      </div>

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
    </RootTag>
  );
};
