import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Code2,
  CornerDownLeft,
  Download,
  FolderOpen,
  Layers,
  LayoutGrid,
  Lock,
  Monitor,
  Palette,
  Plus,
  Redo2,
  Save,
  Search,
  Smartphone,
  Sparkles,
  Tablet,
  Undo2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import { THEME_LIST, type Density, type ThemeId, type ThemeTokens } from '@shared/index.js';

export interface CommandItem {
  id: string;
  group: 'Actions' | 'View & Layout' | 'Themes' | 'Tabs';
  label: string;
  hint?: string;
  keywords?: string;
  active?: boolean;
  swatches?: string[];
  icon: React.FC<{ className?: string }>;
  run: () => void;
}

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeTokens;
  inStudio: boolean;
  editing: boolean;
  previewMode: 'desktop' | 'tablet' | 'mobile';
  currentThemeId?: ThemeId;
  currentDensity?: Density;
  tabs?: Array<{ id: string; label: string; active: boolean }>;
  canUndo: boolean;
  canRedo: boolean;
  onToggleEditing: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onSave: () => void;
  onReorganize: () => void;
  onSetPreviewMode: (mode: 'desktop' | 'tablet' | 'mobile') => void;
  onSetTheme: (themeId: ThemeId) => void;
  onSetDensity: (density: Density) => void;
  onSelectTab: (tabId: string) => void;
  onOpenAddWidget: () => void;
  onOpenTremorBlocks: () => void;
  onOpenShowcase: () => void;
  onOpenLibrary: () => void;
  onOpenExport: () => void;
  onOpenCopilot: () => void;
  onTriggerUpload: () => void;
  onGoHome: () => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  open,
  onClose,
  theme,
  inStudio,
  editing,
  previewMode,
  currentThemeId,
  currentDensity,
  tabs = [],
  canUndo,
  canRedo,
  onToggleEditing,
  onUndo,
  onRedo,
  onSave,
  onReorganize,
  onSetPreviewMode,
  onSetTheme,
  onSetDensity,
  onSelectTab,
  onOpenAddWidget,
  onOpenTremorBlocks,
  onOpenShowcase,
  onOpenLibrary,
  onOpenExport,
  onOpenCopilot,
  onTriggerUpload,
  onGoHome,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const list: CommandItem[] = [];

    if (inStudio) {
      list.push(
        {
          id: 'add-widget',
          group: 'Actions',
          label: 'Add Domain Widget',
          hint: 'Widget Library',
          keywords: 'chart kpi table insert',
          icon: Layers,
          run: onOpenAddWidget,
        },
        {
          id: 'add-tremor-block',
          group: 'Actions',
          label: 'Browse Tremor Blocks',
          hint: 'Official components',
          keywords: 'tremor block template component',
          icon: Code2,
          run: onOpenTremorBlocks,
        },
        {
          id: 'reorganise',
          group: 'Actions',
          label: 'Reorganise Grid Layout',
          hint: 'Align 12-col bands',
          keywords: 'tidy sort layout align compact',
          icon: LayoutGrid,
          run: onReorganize,
        },
        {
          id: 'toggle-copilot',
          group: 'Actions',
          label: 'Toggle AI Copilot & Inspector',
          hint: 'Right panel',
          keywords: 'ai chat refine inspector',
          icon: Sparkles,
          run: onOpenCopilot,
        },
        {
          id: 'toggle-editing',
          group: 'Actions',
          label: editing ? 'Lock Canvas (Preview Mode)' : 'Unlock Canvas (Edit Mode)',
          hint: editing ? 'Editing' : 'Locked',
          keywords: 'lock unlock drag resize',
          icon: editing ? Lock : Unlock,
          run: onToggleEditing,
        },
        {
          id: 'save-library',
          group: 'Actions',
          label: 'Save Dashboard to Library',
          keywords: 'store local persist',
          icon: Save,
          run: onSave,
        },
        {
          id: 'export-project',
          group: 'Actions',
          label: 'Export React / TSX / Vercel ZIP',
          keywords: 'download code json csv zip',
          icon: Download,
          run: onOpenExport,
        }
      );

      if (canUndo) {
        list.push({
          id: 'undo',
          group: 'Actions',
          label: 'Undo Last Change',
          icon: Undo2,
          run: onUndo,
        });
      }
      if (canRedo) {
        list.push({
          id: 'redo',
          group: 'Actions',
          label: 'Redo Change',
          icon: Redo2,
          run: onRedo,
        });
      }

      tabs.forEach((t) => {
        list.push({
          id: `tab-${t.id}`,
          group: 'Tabs',
          label: `Switch to tab: ${t.label}`,
          active: t.active,
          icon: Layers,
          run: () => onSelectTab(t.id),
        });
      });

      list.push(
        {
          id: 'view-desktop',
          group: 'View & Layout',
          label: 'Viewport: Desktop (12-col)',
          active: previewMode === 'desktop',
          icon: Monitor,
          run: () => onSetPreviewMode('desktop'),
        },
        {
          id: 'view-tablet',
          group: 'View & Layout',
          label: 'Viewport: Tablet',
          active: previewMode === 'tablet',
          icon: Tablet,
          run: () => onSetPreviewMode('tablet'),
        },
        {
          id: 'view-mobile',
          group: 'View & Layout',
          label: 'Viewport: Mobile',
          active: previewMode === 'mobile',
          icon: Smartphone,
          run: () => onSetPreviewMode('mobile'),
        }
      );

      (['compact', 'comfortable', 'spacious'] as Density[]).forEach((d) => {
        list.push({
          id: `density-${d}`,
          group: 'View & Layout',
          label: `Density: ${d.charAt(0).toUpperCase()}${d.slice(1)}`,
          active: currentDensity === d,
          icon: LayoutGrid,
          run: () => onSetDensity(d),
        });
      });

      THEME_LIST.forEach((t) => {
        list.push({
          id: `theme-${t.id}`,
          group: 'Themes',
          label: `Theme: ${t.name}`,
          active: currentThemeId === t.id,
          swatches: t.previewSwatches,
          icon: Palette,
          run: () => onSetTheme(t.id),
        });
      });
    }

    list.push(
      {
        id: 'open-showcase',
        group: 'Actions',
        label: 'Open 100 Industry Dashboards Showcase',
        hint: 'React + Vercel',
        keywords: 'showcase 100 industry templates',
        icon: Sparkles,
        run: onOpenShowcase,
      },
      {
        id: 'open-library',
        group: 'Actions',
        label: 'Open Saved Library',
        keywords: 'saved dashboards import',
        icon: FolderOpen,
        run: onOpenLibrary,
      },
      {
        id: 'upload-data',
        group: 'Actions',
        label: 'Upload CSV / XLSX / Prism JSON',
        keywords: 'import data upload file',
        icon: Upload,
        run: onTriggerUpload,
      },
      {
        id: 'new-dashboard',
        group: 'Actions',
        label: 'Create New Dashboard (Home)',
        keywords: 'brief new reset home',
        icon: Plus,
        run: onGoHome,
      }
    );

    return list;
  }, [
    inStudio,
    editing,
    previewMode,
    currentThemeId,
    currentDensity,
    tabs,
    canUndo,
    canRedo,
    onOpenAddWidget,
    onOpenTremorBlocks,
    onReorganize,
    onOpenCopilot,
    onToggleEditing,
    onSave,
    onOpenExport,
    onUndo,
    onRedo,
    onSelectTab,
    onSetPreviewMode,
    onSetDensity,
    onSetTheme,
    onOpenShowcase,
    onOpenLibrary,
    onTriggerUpload,
    onGoHome,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const hay = `${item.label} ${item.group} ${item.hint ?? ''} ${item.keywords ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [items, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!open) return null;

  const execute = (item: CommandItem | undefined) => {
    if (!item) return;
    onClose();
    item.run();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="absolute inset-0 bg-slate-950/35 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="prism-animate-in relative w-full max-w-xl overflow-hidden rounded-2xl border"
        style={{
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface,
          boxShadow: 'var(--d-shadow-elevated)',
          color: theme.colors.text,
        }}
      >
        <div className="flex items-center gap-2.5 border-b px-4 py-3" style={{ borderColor: theme.colors.border }}>
          <Search className="h-4 w-4 shrink-0" style={{ color: theme.colors.textMuted }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIdx((i) => (filtered.length > 0 ? (i + 1) % filtered.length : 0));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIdx((i) => (filtered.length > 0 ? (i - 1 + filtered.length) % filtered.length : 0));
              } else if (e.key === 'Enter') {
                e.preventDefault();
                execute(filtered[selectedIdx]);
              }
            }}
            placeholder="Type a command, theme, layout view, or jump to tab..."
            className="flex-1 bg-transparent text-sm outline-none"
            style={{ color: theme.colors.text }}
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1 hover:opacity-75"
            style={{ color: theme.colors.textMuted }}
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs" style={{ color: theme.colors.textMuted }}>
              No matching commands for “{query}”.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => execute(item)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition"
                  style={{
                    backgroundColor: isSelected ? theme.colors.primarySoft : 'transparent',
                    color: isSelected ? theme.colors.primary : theme.colors.text,
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border"
                      style={{
                        borderColor: theme.colors.border,
                        backgroundColor: theme.colors.canvas,
                        color: isSelected ? theme.colors.primary : theme.colors.textSecondary,
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{item.label}</div>
                      <div className="text-[10px]" style={{ color: theme.colors.textMuted }}>
                        {item.group}
                        {item.hint ? ` · ${item.hint}` : ''}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {item.swatches && (
                      <div className="flex items-center gap-0.5">
                        {item.swatches.map((hex, i) => (
                          <span
                            key={i}
                            className="h-2.5 w-2.5 rounded-full border border-black/10"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    )}
                    {item.active && <Check className="h-3.5 w-3.5" style={{ color: theme.colors.positive }} />}
                    {isSelected && <CornerDownLeft className="h-3 w-3 opacity-70" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2 text-[10px]"
          style={{
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.canvas,
            color: theme.colors.textMuted,
          }}
        >
          <span>Navigate with ↑↓ · Enter to run</span>
          <span className="font-mono-num">ESC to close</span>
        </div>
      </div>
    </div>
  );
};
