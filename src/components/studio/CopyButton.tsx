import React, { useEffect, useRef, useState } from 'react';
import { Check, Code2, Copy } from 'lucide-react';
import type { ThemeTokens } from '@shared/index.js';

let lastAnnouncement = '';

function legacyCopy(text: string): boolean {
  const prev = document.activeElement as HTMLElement | null;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    prev?.focus?.({ preventScroll: true });
  }
}

interface CopyButtonProps {
  getText: () => string | Promise<string>;
  label: string;
  compact?: boolean;
  iconOnly?: boolean;
  theme?: ThemeTokens;
  className?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  getText,
  label,
  compact = false,
  iconOnly = false,
  theme,
  className = '',
}) => {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [announce, setAnnounce] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const text = await getText();
    if (!text) return;

    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = legacyCopy(text);
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStatus(ok ? 'copied' : 'failed');

    let msg = ok ? 'Copied' : 'Copy failed';
    if (msg === lastAnnouncement) msg += '\u00A0';
    lastAnnouncement = msg;
    setAnnounce('');
    requestAnimationFrame(() => setAnnounce(msg));

    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      setAnnounce('');
    }, 1800);
  };

  const fgColor =
    status === 'copied'
      ? theme?.colors.positive || '#059669'
      : status === 'failed'
        ? theme?.colors.negative || '#dc2626'
        : theme?.colors.textSecondary || 'inherit';

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={iconOnly ? label : undefined}
        title={label}
        data-copied={status === 'copied' ? '' : undefined}
        data-failed={status === 'failed' ? '' : undefined}
        className={`inline-flex min-h-6 min-w-6 items-center justify-center gap-1 rounded-md font-medium transition cursor-pointer hover:opacity-85 ${
          compact ? 'px-1.5 py-1 text-[10px]' : 'px-2.5 py-1.5 text-[11px]'
        } ${className}`}
        style={{
          color: fgColor,
          backgroundColor: theme
            ? status === 'copied'
              ? theme.colors.positiveSoft
              : status === 'failed'
                ? theme.colors.negativeSoft
                : theme.colors.surfaceMuted
            : undefined,
        }}
      >
        {status === 'copied' ? (
          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : iconOnly ? (
          <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
        {!iconOnly && (
          <span>{status === 'copied' ? 'Copied' : status === 'failed' ? 'Failed' : label}</span>
        )}
      </button>
      <span
        role="status"
        className={`pointer-events-none absolute -top-7 right-0 z-20 whitespace-nowrap rounded-md px-1.5 py-0.5 text-[10px] font-semibold shadow-sm transition-opacity duration-150 ${
          announce ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundColor: theme?.colors.text || '#0f172a',
          color: theme?.colors.surface || '#ffffff',
        }}
      >
        {announce}
      </span>
    </span>
  );
};
