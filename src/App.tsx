import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Download,
  FolderOpen,
  Layers,
  LayoutGrid,
  Loader2,
  Lock,
  Monitor,
  Palette,
  Plus,
  Redo2,
  Save,
  Search,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Tablet,
  Undo2,
  Unlock,
  Upload,
} from 'lucide-react';
import {
  LAYOUT_ARCHETYPES,
  reorganizeDashboardTab,
  SHOWCASE_DASHBOARDS,
  THEME_LIST,
  THEMES,
  themeToCssVars,
  type ChatMessage,
  type DashboardBrief,
  type DashboardPlan,
  type DashboardSpec,
  type DatasetProfile,
  type Density,
  type DomainWidgetPreset,
  type GridItem,
  type ShowcaseDashboardEntry,
  type ThemeId,
  type WidgetSpec,
  type WidgetType,
} from '@shared/index.js';
import {
  fetchHealth,
  requestDashboardPlan,
  requestGenerateDashboard,
  requestRefineDashboard,
  uploadDataset,
} from '@/lib/api.js';
import {
  buildBriefFromDatasetProfile,
  buildDashboardFromDataset,
  SUPPORTED_UPLOAD_ACCEPT,
} from '@/lib/datasetDashboard.js';
import { tryParsePrismDashboardJson } from '@/lib/exporters/jsonCsv.js';
import { dashboardStore, type SavedDashboardMeta } from '@/lib/store.js';
import type { ActiveFilterValues } from '@/lib/filterEngine.js';
import { reflowLayoutAfterDelete } from '@/lib/layoutReflow.js';
import { BriefView, type LandingScreen } from '@/components/brief/BriefView.js';
import { PlanReviewView } from '@/components/plan/PlanReviewView.js';
import { DashboardCanvas } from '@/components/studio/DashboardCanvas.js';
import { FilterBar } from '@/components/studio/FilterBar.js';
import { ChatSidebar } from '@/components/studio/ChatSidebar.js';
import { CommandPaletteModal } from '@/components/studio/CommandPaletteModal.js';
import { WidgetEditorModal } from '@/components/studio/WidgetEditorModal.js';
import { WidgetLibraryDrawer } from '@/components/studio/WidgetLibraryDrawer.js';
import { TremorBlocksModal } from '@/components/studio/TremorBlocksModal.js';
import { ShowcaseLibraryModal } from '@/components/studio/ShowcaseLibraryModal.js';
import { ExportModal } from '@/components/studio/ExportModal.js';
import { GalleryModal } from '@/components/layout/GalleryModal.js';

type AppStage = 'brief' | 'plan' | 'studio';

const DEFAULT_BRIEF: DashboardBrief = {
  context: '',
  intent: '',
  purpose: 'Executive Monitoring',
  audience: 'Leadership & Product Team',
  keyMetrics: [],
  preferredTheme: 'auto',
  density: 'comfortable',
};

export function App() {
  const [stage, setStage] = useState<AppStage>('brief');
  const [briefScreen, setBriefScreen] = useState<LandingScreen>('home');
  const [briefViewKey, setBriefViewKey] = useState(0);
  const [mode, setMode] = useState<'live' | 'demo'>('demo');
  const [brief, setBrief] = useState<DashboardBrief>(DEFAULT_BRIEF);
  const [plan, setPlan] = useState<DashboardPlan | null>(null);
  const [planSource, setPlanSource] = useState<'gemini' | 'demo'>('demo');

  const [spec, setSpec] = useState<DashboardSpec | null>(null);
  const [undoStack, setUndoStack] = useState<DashboardSpec[]>([]);
  const [redoStack, setRedoStack] = useState<DashboardSpec[]>([]);
  const [activeTabId, setActiveTabId] = useState<string>('');
  const [filterValues, setFilterValues] = useState<ActiveFilterValues>({});

  const [editing, setEditing] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [rightPanelTab, setRightPanelTab] = useState<'copilot' | 'inspector'>('copilot');
  const [selectedWidgetId, setSelectedWidgetId] = useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [viewMenuOpen, setViewMenuOpen] = useState(false);
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [editingWidget, setEditingWidget] = useState<WidgetSpec | null>(null);
  const [showWidgetLibrary, setShowWidgetLibrary] = useState(false);
  const [showTremorBlocks, setShowTremorBlocks] = useState(false);
  const [showShowcase, setShowShowcase] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [savedItems, setSavedItems] = useState<SavedDashboardMeta[]>(() => dashboardStore.list());
  const [savedNotice, setSavedNotice] = useState(false);
  const [reorganisedNotice, setReorganisedNotice] = useState<false | 'executive' | 'compact'>(false);
  const [instantUploadBanner, setInstantUploadBanner] = useState<{
    kind: 'restored' | 'instant';
    filename: string;
    rowCount?: number;
    columnCount?: number;
    saved: boolean;
  } | null>(null);
  const [uploadedDatasetProfile, setUploadedDatasetProfile] = useState<DatasetProfile | null>(null);
  const [headerUploading, setHeaderUploading] = useState(false);
  const [headerUploadErr, setHeaderUploadErr] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [refining, setRefining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([
    'Switch to Obsidian Dark and make it compact',
    'Add a conversion funnel to this tab',
    'Add a US regional geo map',
  ]);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const headerFileRef = useRef<HTMLInputElement | null>(null);
  const headerControlsRef = useRef<HTMLDivElement | null>(null);

  const activeThemeId: ThemeId =
    spec?.themeId || plan?.recommendedTheme || (brief.preferredTheme !== 'auto' ? brief.preferredTheme : 'minimal_light');
  const theme = THEMES[activeThemeId] || THEMES.minimal_light;

  // Apply CSS variables to document root
  useEffect(() => {
    const vars = themeToCssVars(theme);
    const root = document.documentElement;
    for (const [k, v] of Object.entries(vars)) {
      root.style.setProperty(k, v);
    }
  }, [theme]);

  useEffect(() => {
    fetchHealth()
      .then((h) => setMode(h.mode))
      .catch(() => setMode('demo'));
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette + Escape to close header popovers
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setViewMenuOpen(false);
        setAddMenuOpen(false);
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setViewMenuOpen(false);
        setAddMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close View / Add header popovers on outside click
  useEffect(() => {
    if (!viewMenuOpen && !addMenuOpen) return;
    const onDocDown = (e: MouseEvent) => {
      if (headerControlsRef.current && !headerControlsRef.current.contains(e.target as Node)) {
        setViewMenuOpen(false);
        setAddMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocDown);
    return () => document.removeEventListener('mousedown', onDocDown);
  }, [viewMenuOpen, addMenuOpen]);

  const refreshSaved = useCallback(() => {
    setSavedItems(dashboardStore.list());
  }, []);

  const pushSpecChange = useCallback(
    (next: DashboardSpec) => {
      if (spec) {
        setUndoStack((prev) => [...prev.slice(-24), spec]);
        setRedoStack([]);
      }
      setSpec(next);
      dashboardStore.save(next);
      setInstantUploadBanner((prev) => (prev ? { ...prev, saved: true } : prev));
      refreshSaved();
    },
    [spec, refreshSaved]
  );

  const handleUndo = useCallback(() => {
    if (undoStack.length === 0 || !spec) return;
    const prev = undoStack[undoStack.length - 1];
    setUndoStack((s) => s.slice(0, -1));
    setRedoStack((r) => [...r, spec]);
    setSpec(prev);
    dashboardStore.save(prev);
  }, [undoStack, spec]);

  const handleRedo = useCallback(() => {
    if (redoStack.length === 0 || !spec) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((r) => r.slice(0, -1));
    setUndoStack((u) => [...u, spec]);
    setSpec(next);
    dashboardStore.save(next);
  }, [redoStack, spec]);

  const handleRestoreDashboard = useCallback((restored: DashboardSpec, filename: string) => {
    setHeaderUploadErr(null);
    setError(null);
    setUploadedDatasetProfile(null);
    setSpec(restored);
    setBrief(restored.brief);
    setUndoStack([]);
    setRedoStack([]);
    setActiveTabId(restored.tabs[0]?.id || '');
    setFilterValues({});
    setChatOpen(false);
    setEditing(true);
    setInstantUploadBanner({
      kind: 'restored',
      filename,
      saved: false,
    });
    setMessages([
      {
        id: `restore_${Date.now()}`,
        role: 'assistant',
        content: `Restored the exact original Prism dashboard "${restored.title}" from ${filename} (${restored.tabs.length} ${restored.tabs.length === 1 ? 'view' : 'views'}, theme: ${restored.themeId}). Edit any card or click Save to Library to keep a copy!`,
        timestamp: new Date().toISOString(),
      },
    ]);
    setStage('studio');
  }, []);

  const handleOpenShowcaseDashboard = useCallback(
    (showcaseSpec: DashboardSpec, entry: ShowcaseDashboardEntry) => {
      setHeaderUploadErr(null);
      setError(null);
      setUploadedDatasetProfile(null);
      setSpec(showcaseSpec);
      setBrief(showcaseSpec.brief);
      setUndoStack([]);
      setRedoStack([]);
      setActiveTabId(showcaseSpec.tabs[0]?.id || '');
      setFilterValues({});
      setChatOpen(false);
      setEditing(true);
      setInstantUploadBanner(null);
      setMessages([
        {
          id: `showcase_${Date.now()}`,
          role: 'assistant',
          content: `Loaded Showcase #${String(entry.rank).padStart(2, '0')} "${entry.title}" (${entry.sector} · designed for ${entry.persona}). ${entry.decisionImpact} Click Export anytime to download a ready-to-deploy Vercel + React ZIP or single-file 'use client' TSX component.`,
          timestamp: new Date().toISOString(),
        },
      ]);
      setStage('studio');
    },
    []
  );

  const handleInstantUploadDashboard = useCallback(
    (profile: DatasetProfile, options?: { themeId?: ThemeId; density?: Density }) => {
      const generated = buildDashboardFromDataset(profile, {
        themeId: options?.themeId ?? (spec?.themeId || 'minimal_light'),
        density: options?.density ?? (spec?.density || 'comfortable'),
      });
      setHeaderUploadErr(null);
      setError(null);
      setSpec(generated);
      setBrief(generated.brief);
      setUndoStack([]);
      setRedoStack([]);
      setActiveTabId(generated.tabs[0]?.id || '');
      setFilterValues({});
      setChatOpen(false);
      setEditing(true);
      setInstantUploadBanner({
        kind: 'instant',
        filename: profile.filename,
        rowCount: profile.rowCount,
        columnCount: profile.columnCount,
        saved: false,
      });
      setMessages([
        {
          id: `upload_${Date.now()}`,
          role: 'assistant',
          content: `Rendered "${generated.title}" directly from ${profile.filename} (${profile.rowCount.toLocaleString()} rows · ${profile.columnCount} columns) with ${generated.tabs.length} views. Edit any card directly, click Save to Library to keep it, or ask me to refine charts and KPIs!`,
          timestamp: new Date().toISOString(),
        },
      ]);
      setStage('studio');
    },
    [spec?.themeId, spec?.density]
  );

  const handleAnalyzeDataset = useCallback(
    async (profile: DatasetProfile, options?: { themeId?: ThemeId; density?: Density }) => {
      setHeaderUploadErr(null);
      setError(null);
      setUploadedDatasetProfile(profile);
      const autoBrief = buildBriefFromDatasetProfile(profile, options);
      setBrief(autoBrief);
      setLoading(true);
      try {
        const res = await requestDashboardPlan(autoBrief, profile);
        setPlan(res.plan);
        setPlanSource(res.source);
        setStage('plan');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to analyze dataset with Gemini.';
        setError(msg);
        throw err instanceof Error ? err : new Error(msg);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleHeaderFileUpload = async (file: File) => {
    setHeaderUploadErr(null);
    setHeaderUploading(true);
    try {
      if (/\.json$/i.test(file.name)) {
        const text = await file.text();
        const exported = tryParsePrismDashboardJson(text);
        if (exported) {
          handleRestoreDashboard(exported, file.name);
          return;
        }
      }
      const profile = await uploadDataset(file);
      await handleAnalyzeDataset(profile);
    } catch (err) {
      setHeaderUploadErr(err instanceof Error ? err.message : 'Failed to upload file.');
    } finally {
      setHeaderUploading(false);
      if (headerFileRef.current) headerFileRef.current.value = '';
    }
  };

  const handleProposePlan = async (submittedBrief: DashboardBrief) => {
    setBrief(submittedBrief);
    setUploadedDatasetProfile(null);
    setLoading(true);
    setError(null);
    try {
      const res = await requestDashboardPlan(submittedBrief);
      setPlan(res.plan);
      setPlanSource(res.source);
      setStage('plan');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to propose dashboard plan.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!plan) return;
    setLoading(true);
    setError(null);
    try {
      const res = await requestGenerateDashboard(brief, plan, uploadedDatasetProfile);
      let finalDashboard = res.dashboard;
      if (
        uploadedDatasetProfile &&
        uploadedDatasetProfile.sampleRows.length > 0 &&
        (!finalDashboard.datasets.records || finalDashboard.datasets.records.length === 0)
      ) {
        finalDashboard = {
          ...finalDashboard,
          dataSource: {
            type: 'dataset',
            datasetId: uploadedDatasetProfile.id,
            datasetName: uploadedDatasetProfile.filename,
            rowCount: uploadedDatasetProfile.rowCount,
            mode: uploadedDatasetProfile.mode,
          },
          datasets: {
            ...finalDashboard.datasets,
            records: uploadedDatasetProfile.sampleRows.slice(0, 200),
          },
        };
      }
      setSpec(finalDashboard);
      setInstantUploadBanner(null);
      setUndoStack([]);
      setRedoStack([]);
      setActiveTabId(finalDashboard.tabs[0]?.id || '');
      setFilterValues({});
      setChatOpen(false);
      dashboardStore.save(finalDashboard);
      refreshSaved();
      const engineLabel =
        res.model === 'demo-quota-fallback'
          ? 'Demo Architect (Gemini quota limit reached — auto fallback active)'
          : res.source === 'gemini'
            ? `Gemini (${res.model || 'free fallback'})`
            : 'Demo Architect';
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: `Generated "${finalDashboard.title}" (${finalDashboard.tabs.length} ${finalDashboard.tabs.length === 1 ? 'view' : 'views'}) using ${engineLabel}. Drag/resize any card or ask me to refine anything!`,
          timestamp: new Date().toISOString(),
        },
      ]);
      setStage('studio');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate dashboard.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefine = async (instruction: string) => {
    if (!spec) return;
    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: instruction,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setRefining(true);
    try {
      const res = await requestRefineDashboard({
        dashboard: spec,
        instruction,
        activeTabId,
      });
      pushSpecChange(res.dashboard);
      if (res.suggestions.length > 0) setSuggestions(res.suggestions);
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          content: res.summary,
          changes: res.changes,
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e_${Date.now()}`,
          role: 'assistant',
          content: `Could not apply edit: ${err instanceof Error ? err.message : 'Unknown error'}`,
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setRefining(false);
    }
  };

  const activeTab = useMemo(() => {
    if (!spec) return null;
    return spec.tabs.find((t) => t.id === activeTabId) || spec.tabs[0] || null;
  }, [spec, activeTabId]);

  const updateActiveTab = (updater: (tab: NonNullable<typeof activeTab>) => NonNullable<typeof activeTab>) => {
    if (!spec || !activeTab) return;
    pushSpecChange({
      ...spec,
      updatedAt: new Date().toISOString(),
      tabs: spec.tabs.map((t) => (t.id === activeTab.id ? updater(t) : t)),
    });
  };

  const handleLayoutChange = (nextLayout: GridItem[]) => {
    if (!spec || !activeTab) return;
    const unchanged =
      nextLayout.length === activeTab.layout.length &&
      nextLayout.every((n) => {
        const old = activeTab.layout.find((o) => o.i === n.i);
        return old && old.x === n.x && old.y === n.y && old.w === n.w && old.h === n.h;
      });
    if (unchanged) return;
    setSpec({
      ...spec,
      updatedAt: new Date().toISOString(),
      tabs: spec.tabs.map((t) => (t.id === activeTab.id ? { ...t, layout: nextLayout } : t)),
    });
  };

  const handleOpenSaved = (id: string) => {
    const loaded = dashboardStore.get(id);
    if (!loaded) return;
    setSpec(loaded);
    setBrief(loaded.brief);
    setInstantUploadBanner(null);
    setActiveTabId(loaded.tabs[0]?.id || '');
    setFilterValues({});
    setChatOpen(false);
    setUndoStack([]);
    setRedoStack([]);
    setMessages([
      {
        id: `open_${Date.now()}`,
        role: 'assistant',
        content: `Loaded "${loaded.title}". Ready for edits or AI refinements.`,
        timestamp: new Date().toISOString(),
      },
    ]);
    setStage('studio');
  };

  const handleImportSpec = (imported: DashboardSpec) => {
    dashboardStore.save(imported);
    refreshSaved();
    setSpec(imported);
    setBrief(imported.brief);
    setInstantUploadBanner(null);
    setActiveTabId(imported.tabs[0]?.id || '');
    setFilterValues({});
    setChatOpen(false);
    setStage('studio');
  };

  const handleManualSave = () => {
    if (!spec) return;
    dashboardStore.save(spec);
    refreshSaved();
    setInstantUploadBanner((prev) => (prev ? { ...prev, saved: true } : prev));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleReorganizeTab = () => {
    if (!spec || !activeTab || activeTab.widgets.length === 0) return;
    const result = reorganizeDashboardTab(activeTab.widgets, activeTab.layout);
    updateActiveTab((tab) => ({
      ...tab,
      widgets: result.widgets,
      layout: result.layout,
    }));
    setReorganisedNotice(result.mode);
    window.setTimeout(() => setReorganisedNotice(false), 1800);
  };

  const renderGlobalHeader = () => (
    <header
      className="no-print sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b px-4 prism-glass-bar"
      style={{
        borderColor: theme.colors.border,
      }}
    >
      {/* Left: Brand + Active Dashboard Title */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={() => {
            setChatOpen(false);
            setBriefScreen('home');
            setBriefViewKey((k) => k + 1);
            setStage('brief');
          }}
          className="flex items-center gap-2 cursor-pointer shrink-0"
        >
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg font-bold text-xs"
            style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}
          >
            P
          </div>
          <span className="text-sm font-bold tracking-tight hidden sm:inline" style={{ color: theme.colors.text }}>
            Prism Studio
          </span>
        </button>

        {stage === 'studio' && spec && (
          <>
            <span className="hidden sm:inline opacity-30 shrink-0">/</span>
            <span className="hidden sm:inline truncate text-sm font-semibold max-w-[180px] lg:max-w-[260px]" style={{ color: theme.colors.text }}>
              {spec.title}
            </span>
          </>
        )}
      </div>

      {/* Center: Cmd+K Quick Trigger */}
      <button
        type="button"
        onClick={() => {
          setViewMenuOpen(false);
          setAddMenuOpen(false);
          setCmdOpen(true);
        }}
        className="hidden md:inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs transition hover:opacity-85 cursor-pointer"
        style={{
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.canvas,
          color: theme.colors.textMuted,
        }}
        title="Open Command Palette (⌘K)"
      >
        <Search className="h-3.5 w-3.5" />
        <span>{stage === 'studio' ? 'Commands, themes, layout…' : 'Quick jump, showcase, upload…'}</span>
        <kbd
          className="rounded border px-1.5 py-0.5 font-mono-num text-[10px] font-semibold"
          style={{
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface,
            color: theme.colors.textSecondary,
          }}
        >
          ⌘K
        </kbd>
      </button>

      {/* Hidden file input used by Upload actions */}
      <input
        ref={headerFileRef}
        type="file"
        accept={SUPPORTED_UPLOAD_ACCEPT}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleHeaderFileUpload(f);
        }}
      />

      {/* Right: Consolidated Studio / Onboarding Controls */}
      <div ref={headerControlsRef} className="relative flex items-center gap-1.5 sm:gap-2">
        {stage === 'studio' && spec ? (
          <>
            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              className="inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 text-xs font-medium cursor-pointer transition"
              style={{
                borderColor: editing ? theme.colors.primary : theme.colors.border,
                backgroundColor: editing ? theme.colors.primarySoft : theme.colors.surface,
                color: editing ? theme.colors.primary : theme.colors.textSecondary,
              }}
              title="Toggle drag & resize editing"
            >
              {editing ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
              <span className="hidden lg:inline">{editing ? 'Editing' : 'Locked'}</span>
            </button>

            <div className="hidden sm:flex items-center gap-0.5 rounded-xl border p-0.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
              <button
                type="button"
                disabled={undoStack.length === 0}
                onClick={handleUndo}
                className="rounded-lg p-1.5 disabled:opacity-30 cursor-pointer"
                style={{ color: theme.colors.textSecondary }}
                title="Undo"
              >
                <Undo2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={redoStack.length === 0}
                onClick={handleRedo}
                className="rounded-lg p-1.5 disabled:opacity-30 cursor-pointer"
                style={{ color: theme.colors.textSecondary }}
                title="Redo"
              >
                <Redo2 className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Consolidated View Popover (Themes, Viewport, Density, Reorganise) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAddMenuOpen(false);
                  setViewMenuOpen((v) => !v);
                }}
                aria-expanded={viewMenuOpen}
                className="inline-flex h-8 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold cursor-pointer transition"
                style={{
                  borderColor: viewMenuOpen ? theme.colors.primary : theme.colors.border,
                  backgroundColor: viewMenuOpen ? theme.colors.primarySoft : theme.colors.surface,
                  color: viewMenuOpen ? theme.colors.primary : theme.colors.textSecondary,
                }}
                title="Theme, viewport preview, grid density & layout"
              >
                <Palette className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">View</span>
                <ChevronDown className="h-3 w-3 opacity-70" />
              </button>

              {viewMenuOpen && (
                <div
                  className="prism-animate-in absolute right-0 top-10 z-50 w-72 rounded-2xl border p-3 space-y-3"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.surface,
                    boxShadow: 'var(--d-shadow-elevated)',
                  }}
                >
                  <div>
                    <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
                      Color Theme
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {THEME_LIST.map((t) => {
                        const active = spec.themeId === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => pushSpecChange({ ...spec, themeId: t.id })}
                            className="flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-medium transition"
                            style={{
                              backgroundColor: active ? theme.colors.primarySoft : 'transparent',
                              color: active ? theme.colors.primary : theme.colors.text,
                            }}
                          >
                            <span className="flex items-center gap-2">
                              <span className="flex items-center gap-0.5">
                                {t.previewSwatches.slice(0, 3).map((hex, i) => (
                                  <span
                                    key={i}
                                    className="h-2.5 w-2.5 rounded-full border border-black/10"
                                    style={{ backgroundColor: hex }}
                                  />
                                ))}
                              </span>
                              <span>{t.name}</span>
                            </span>
                            {active && <Check className="h-3.5 w-3.5" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-t pt-2.5" style={{ borderColor: theme.colors.border }}>
                    <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
                      Viewport Size
                    </div>
                    <div className="grid grid-cols-3 gap-1 rounded-xl border p-1" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
                      {([
                        { id: 'desktop', label: 'Desktop', Icon: Monitor },
                        { id: 'tablet', label: 'Tablet', Icon: Tablet },
                        { id: 'mobile', label: 'Mobile', Icon: Smartphone },
                      ] as const).map(({ id, label, Icon }) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setPreviewMode(id)}
                          className="flex cursor-pointer items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-medium"
                          style={{
                            backgroundColor: previewMode === id ? theme.colors.surface : 'transparent',
                            color: previewMode === id ? theme.colors.primary : theme.colors.textMuted,
                          }}
                        >
                          <Icon className="h-3 w-3" />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-2.5" style={{ borderColor: theme.colors.border }}>
                    <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
                      Grid Density
                    </div>
                    <div className="grid grid-cols-3 gap-1 rounded-xl border p-1" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
                      {(['compact', 'comfortable', 'spacious'] as Density[]).map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => pushSpecChange({ ...spec, density: d })}
                          className="cursor-pointer rounded-lg py-1 text-[11px] font-medium capitalize"
                          style={{
                            backgroundColor: spec.density === d ? theme.colors.surface : 'transparent',
                            color: spec.density === d ? theme.colors.primary : theme.colors.textMuted,
                          }}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-2.5" style={{ borderColor: theme.colors.border }}>
                    <button
                      type="button"
                      onClick={() => {
                        handleReorganizeTab();
                        setViewMenuOpen(false);
                      }}
                      className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85"
                      style={{
                        borderColor: theme.colors.border,
                        backgroundColor: theme.colors.canvas,
                        color: theme.colors.text,
                      }}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" style={{ color: theme.colors.primary }} />
                      Reorganise 12-Col Grid
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Consolidated Add / Workspace Navigation Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setViewMenuOpen(false);
                  setAddMenuOpen((v) => !v);
                }}
                aria-expanded={addMenuOpen}
                className="inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 text-xs font-semibold cursor-pointer transition"
                style={{
                  borderColor: addMenuOpen ? theme.colors.primary : theme.colors.border,
                  backgroundColor: addMenuOpen ? theme.colors.primarySoft : theme.colors.surface,
                  color: addMenuOpen ? theme.colors.primary : theme.colors.textSecondary,
                }}
                title="Add widgets, browse Showcase 100, upload data, or open Library"
              >
                <Plus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Menu</span>
                <ChevronDown className="h-3 w-3 opacity-70" />
              </button>

              {addMenuOpen && (
                <div
                  className="prism-animate-in absolute right-0 top-10 z-50 w-60 rounded-2xl border p-1.5 space-y-0.5"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.surface,
                    boxShadow: 'var(--d-shadow-elevated)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setAddMenuOpen(false);
                      setShowWidgetLibrary(true);
                    }}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium hover:opacity-85"
                    style={{ color: theme.colors.text }}
                  >
                    <Layers className="h-3.5 w-3.5" style={{ color: theme.colors.primary }} />
                    Add Domain Widget
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAddMenuOpen(false);
                      setShowTremorBlocks(true);
                    }}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium hover:opacity-85"
                    style={{ color: theme.colors.text }}
                  >
                    <Code2 className="h-3.5 w-3.5" style={{ color: theme.colors.primary }} />
                    Add Tremor Block
                  </button>
                  <div className="my-1 border-t" style={{ borderColor: theme.colors.border }} />
                  <button
                    type="button"
                    onClick={() => {
                      setAddMenuOpen(false);
                      setShowShowcase(true);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-semibold hover:opacity-85"
                    style={{ color: theme.colors.primary }}
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5" />
                      Showcase Library
                    </span>
                    <span
                      className="rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums"
                      style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
                    >
                      {SHOWCASE_DASHBOARDS.length}
                    </span>
                  </button>
                  <button
                    type="button"
                    disabled={headerUploading}
                    onClick={() => {
                      setAddMenuOpen(false);
                      headerFileRef.current?.click();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium hover:opacity-85 disabled:opacity-50"
                    style={{ color: theme.colors.text }}
                  >
                    {headerUploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                    {headerUploading ? 'Analyzing Data…' : 'Upload Data / JSON'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAddMenuOpen(false);
                      refreshSaved();
                      setShowGallery(true);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium hover:opacity-85"
                    style={{ color: theme.colors.text }}
                  >
                    <span className="flex items-center gap-2">
                      <FolderOpen className="h-3.5 w-3.5" />
                      Saved Library
                    </span>
                    {savedItems.length > 0 && (
                      <span
                        className="rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums"
                        style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.text }}
                      >
                        {savedItems.length}
                      </span>
                    )}
                  </button>
                  <div className="my-1 border-t" style={{ borderColor: theme.colors.border }} />
                  <button
                    type="button"
                    onClick={() => {
                      setAddMenuOpen(false);
                      setChatOpen(false);
                      setBriefScreen('home');
                      setBriefViewKey((k) => k + 1);
                      setStage('brief');
                    }}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium hover:opacity-85"
                    style={{ color: theme.colors.textSecondary }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    New Dashboard
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleManualSave}
              className="inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 text-xs font-medium cursor-pointer"
              style={{
                borderColor: savedNotice
                  ? theme.colors.positive
                  : instantUploadBanner && !instantUploadBanner.saved
                    ? theme.colors.primary
                    : theme.colors.border,
                backgroundColor:
                  instantUploadBanner && !instantUploadBanner.saved && !savedNotice
                    ? theme.colors.primarySoft
                    : theme.colors.surface,
                color: savedNotice
                  ? theme.colors.positive
                  : instantUploadBanner && !instantUploadBanner.saved
                    ? theme.colors.primary
                    : theme.colors.textSecondary,
              }}
              title="Save dashboard to Library"
            >
              <Save className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">
                {savedNotice
                  ? 'Saved'
                  : instantUploadBanner && !instantUploadBanner.saved
                    ? 'Save'
                    : 'Save'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setChatOpen((v) => !v)}
              aria-expanded={chatOpen}
              className="inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 text-xs font-semibold cursor-pointer transition"
              style={{
                borderColor: chatOpen ? theme.colors.primary : theme.colors.border,
                backgroundColor: chatOpen ? theme.colors.primarySoft : theme.colors.surface,
                color: chatOpen ? theme.colors.primary : theme.colors.textSecondary,
              }}
              title="Open AI Copilot & Widget Inspector"
            >
              {rightPanelTab === 'inspector' ? (
                <SlidersHorizontal className="h-3.5 w-3.5" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {rightPanelTab === 'inspector' ? 'Inspector' : 'Copilot'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowExport(true)}
              className="inline-flex h-8 items-center gap-1 rounded-xl px-3 text-xs font-semibold cursor-pointer transition hover:opacity-90"
              style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              disabled={headerUploading}
              onClick={() => headerFileRef.current?.click()}
              className="inline-flex h-8 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium cursor-pointer disabled:opacity-60"
              style={{
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.surface,
                color: theme.colors.textSecondary,
              }}
              title="Restore a Prism dashboard JSON export, or upload structured data"
            >
              {headerUploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{headerUploading ? 'Analyzing…' : 'Upload Data'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowShowcase(true)}
              className="inline-flex h-8 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold cursor-pointer"
              style={{
                borderColor: theme.colors.primary,
                backgroundColor: theme.colors.primarySoft,
                color: theme.colors.primary,
              }}
              title="100 Best Industry Dashboards Showcase (React + Vercel Ready)"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Showcase</span>
              <span
                className="rounded-full px-1.5 py-0.2 text-[10px] font-bold tabular-nums"
                style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}
              >
                {SHOWCASE_DASHBOARDS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                refreshSaved();
                setShowGallery(true);
              }}
              className="inline-flex h-8 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium cursor-pointer"
              style={{
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.surface,
                color: theme.colors.textSecondary,
              }}
              title="Saved dashboards & import"
            >
              <FolderOpen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Library</span>
              {savedItems.length > 0 && (
                <span
                  className="rounded-full px-1.5 py-0.2 text-[10px] font-bold tabular-nums"
                  style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.text }}
                >
                  {savedItems.length}
                </span>
              )}
            </button>
          </>
        )}
      </div>
    </header>
  );

  return (
    <div className="flex min-h-screen flex-col theme-transition" style={{ backgroundColor: theme.colors.canvas, color: theme.colors.text }}>
      {renderGlobalHeader()}

      {headerUploadErr && (
        <div
          role="alert"
          className="no-print flex items-center justify-between gap-3 border-b px-4 py-2 text-xs font-medium"
          style={{
            borderColor: theme.colors.negative,
            backgroundColor: theme.colors.negativeSoft,
            color: theme.colors.negative,
          }}
        >
          <span>Data upload failed: {headerUploadErr}</span>
          <button
            type="button"
            onClick={() => setHeaderUploadErr(null)}
            className="underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {stage === 'brief' && (
        <BriefView
          key={briefViewKey}
          initialBrief={brief}
          initialScreen={briefScreen}
          onSubmit={handleProposePlan}
          onRestoreDashboard={handleRestoreDashboard}
          onAnalyzeDataset={handleAnalyzeDataset}
          onOpenShowcase={() => setShowShowcase(true)}
          loading={loading}
          error={error}
          mode={mode}
        />
      )}

      {stage === 'plan' && plan && (
        <PlanReviewView
          plan={plan}
          onChange={setPlan}
          onBack={() => {
            setBriefScreen(uploadedDatasetProfile ? 'upload' : 'brief_form');
            setBriefViewKey((k) => k + 1);
            setStage('brief');
          }}
          onGenerate={handleGenerate}
          loading={loading}
          error={error}
          source={planSource}
          datasetProfile={uploadedDatasetProfile}
          onRenderInstant={
            uploadedDatasetProfile
              ? () =>
                  handleInstantUploadDashboard(uploadedDatasetProfile, {
                    themeId: plan.recommendedTheme,
                    density: plan.density,
                  })
              : undefined
          }
        />
      )}

      {stage === 'studio' && spec && activeTab && (
        <div className="relative flex flex-1 min-h-[calc(100vh-3.5rem)] w-full flex-col prism-dot-canvas">
          {/* Full-Width Single-Page Dashboard Workspace */}
          <main className="print-full-width w-full flex-1 px-4 py-5 sm:px-6 lg:px-8">
            {spec.tabs.length > 1 && (
              <div className="no-print mb-4 flex flex-wrap items-center gap-1.5 border-b pb-3" style={{ borderColor: theme.colors.border }}>
                {spec.tabs.map((t) => {
                  const active = t.id === activeTab.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setActiveTabId(t.id);
                        setSelectedWidgetId(null);
                      }}
                      className="rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer"
                      style={{
                        backgroundColor: active ? theme.colors.primary : theme.colors.surface,
                        border: `1px solid ${active ? theme.colors.primary : theme.colors.border}`,
                        color: active ? theme.colors.primaryText : theme.colors.textSecondary,
                      }}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            )}
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-bold tracking-tight sm:text-2xl" style={{ color: theme.colors.text }}>
                    {activeTab.label}
                  </h1>
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                    style={{
                      backgroundColor:
                        spec.generatedBy === 'gemini' || spec.model === 'instant-dataset-profiler'
                          ? theme.colors.primarySoft
                          : theme.colors.surfaceMuted,
                      color:
                        spec.generatedBy === 'gemini' || spec.model === 'instant-dataset-profiler'
                          ? theme.colors.primary
                          : theme.colors.textMuted,
                    }}
                  >
                    {spec.generatedBy === 'gemini'
                      ? 'Gemini Live'
                      : spec.model === 'instant-dataset-profiler'
                        ? 'Instant Data'
                        : 'Demo Mode'}
                  </span>
                  {spec.layoutArchetype && (
                    <span
                      className="rounded-full border px-2 py-0.5 text-[10px] font-medium"
                      style={{
                        borderColor: theme.colors.border,
                        backgroundColor: theme.colors.surface,
                        color: theme.colors.textSecondary,
                      }}
                    >
                      {LAYOUT_ARCHETYPES[spec.layoutArchetype].label}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs sm:text-sm leading-snug" style={{ color: theme.colors.textMuted }}>
                  {spec.tabs.length === 1
                    ? spec.subtitle || activeTab.description
                    : activeTab.description || spec.subtitle}
                </p>
              </div>
              <div className="no-print flex flex-wrap items-center gap-2 text-[11px]" style={{ color: theme.colors.textMuted }}>
                <button
                  type="button"
                  onClick={handleReorganizeTab}
                  disabled={activeTab.widgets.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition hover:opacity-90 disabled:opacity-45 cursor-pointer"
                  style={{
                    borderColor: reorganisedNotice ? theme.colors.positive : theme.colors.border,
                    backgroundColor: reorganisedNotice ? theme.colors.positiveSoft : theme.colors.surface,
                    color: reorganisedNotice ? theme.colors.positive : theme.colors.textSecondary,
                  }}
                  title="Reorganise templates on screen into aligned 12-column bands (click again to toggle balanced compact grid)"
                >
                  {reorganisedNotice ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <LayoutGrid className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {reorganisedNotice === 'compact'
                      ? 'Compact Grid'
                      : reorganisedNotice === 'executive'
                        ? 'Reorganised'
                        : 'Reorganise'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowTremorBlocks(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.surface,
                    color: theme.colors.textSecondary,
                  }}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Tremor Blocks</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowWidgetLibrary(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
                  style={{
                    borderColor: theme.colors.primary,
                    backgroundColor: theme.colors.primarySoft,
                    color: theme.colors.primary,
                  }}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Add Widget
                </button>
              </div>
            </div>

            {instantUploadBanner && (
              <div
                className="no-print mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-2.5"
                style={{
                  borderColor: instantUploadBanner.saved ? theme.colors.positive : theme.colors.primary,
                  backgroundColor: instantUploadBanner.saved ? theme.colors.positiveSoft : theme.colors.primarySoft,
                }}
              >
                <div className="flex items-center gap-2.5 text-xs min-w-0">
                  {instantUploadBanner.saved ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: theme.colors.positive }} />
                  ) : (
                    <Upload className="h-4 w-4 shrink-0" style={{ color: theme.colors.primary }} />
                  )}
                  <span className="truncate" style={{ color: theme.colors.text }}>
                    {instantUploadBanner.saved ? (
                      <>
                        Saved <strong>{spec.title}</strong> to your Library. Keep editing anytime.
                      </>
                    ) : instantUploadBanner.kind === 'restored' ? (
                      <>
                        Restored exact original Prism dashboard from <strong>{instantUploadBanner.filename}</strong>.
                      </>
                    ) : (
                      <>
                        Instant dashboard rendered from <strong>{instantUploadBanner.filename}</strong> (
                        {(instantUploadBanner.rowCount ?? 0).toLocaleString()} rows · {instantUploadBanner.columnCount ?? 0} columns).
                      </>
                    )}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.surface,
                      color: theme.colors.text,
                    }}
                  >
                    <Unlock className="h-3.5 w-3.5" />
                    {editing ? 'Edit Mode On' : 'Edit Layout'}
                  </button>
                  {instantUploadBanner.saved ? (
                    <button
                      type="button"
                      onClick={() => {
                        refreshSaved();
                        setShowGallery(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                      style={{
                        borderColor: theme.colors.positive,
                        backgroundColor: theme.colors.surface,
                        color: theme.colors.positive,
                      }}
                    >
                      <FolderOpen className="h-3.5 w-3.5" />
                      Open Library
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleManualSave}
                      className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer"
                      style={{
                        backgroundColor: theme.colors.primary,
                        color: theme.colors.primaryText,
                      }}
                    >
                      <Save className="h-3.5 w-3.5" />
                      Save to Library
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setInstantUploadBanner(null)}
                    className="rounded-lg px-1.5 py-1 text-[11px] font-medium opacity-70 hover:opacity-100 cursor-pointer"
                    style={{ color: theme.colors.textSecondary }}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            <FilterBar
              filters={spec.globalFilters}
              values={filterValues}
              onChange={setFilterValues}
              theme={theme}
            />

            <DashboardCanvas
              spec={spec}
              tab={activeTab}
              theme={theme}
              editing={editing}
              previewMode={previewMode}
              filterValues={filterValues}
              selectedWidgetId={selectedWidgetId}
              canvasRef={canvasRef}
              onLayoutChange={handleLayoutChange}
              onSelectWidget={(id) => {
                setSelectedWidgetId(id);
                if (chatOpen) setRightPanelTab('inspector');
              }}
              onInspectWidget={(id) => {
                setSelectedWidgetId(id);
                setRightPanelTab('inspector');
                setChatOpen(true);
              }}
              onResetFilters={() => setFilterValues({})}
              onEditWidget={(w) => setEditingWidget(w)}
              onDuplicateWidget={(id) => {
                updateActiveTab((tab) => {
                  const target = tab.widgets.find((w) => w.id === id);
                  const layoutItem = tab.layout.find((l) => l.i === id);
                  if (!target || !layoutItem) return tab;
                  const newId = `w_dup_${Date.now()}`;
                  const maxY = tab.layout.reduce((a, b) => Math.max(a, b.y + b.h), 0);
                  return {
                    ...tab,
                    widgets: [...tab.widgets, { ...structuredClone(target), id: newId, title: `${target.title} (Copy)` }],
                    layout: [...tab.layout, { ...layoutItem, i: newId, x: 0, y: maxY }],
                  };
                });
              }}
              onDeleteWidget={(id) => {
                if (activeTab.widgets.length <= 1) return;
                if (selectedWidgetId === id) setSelectedWidgetId(null);
                updateActiveTab((tab) => {
                  const nextWidgets = tab.widgets.filter((w) => w.id !== id);
                  const nextLayout = tab.layout.filter((l) => l.i !== id);
                  return {
                    ...tab,
                    widgets: nextWidgets,
                    layout: reflowLayoutAfterDelete(nextWidgets, nextLayout),
                  };
                });
              }}
              onSwapWidgetType={(id, nextType: WidgetType) => {
                updateActiveTab((tab) => ({
                  ...tab,
                  widgets: tab.widgets.map((w) =>
                    w.id === id ? ({ ...w, type: nextType } as WidgetSpec) : w
                  ),
                }));
              }}
            />
          </main>

          {/* Unified Copilot + Widget Inspector drawer */}
          {chatOpen && (
            <>
              <div
                className="no-print fixed inset-0 top-14 z-30 bg-black/20 backdrop-blur-[1px]"
                onClick={() => setChatOpen(false)}
                aria-hidden="true"
              />
              <div className="no-print fixed right-0 top-14 bottom-0 z-40 flex w-[min(92vw,360px)] shadow-2xl">
                <ChatSidebar
                  messages={messages}
                  suggestions={suggestions}
                  loading={refining}
                  canUndo={undoStack.length > 0}
                  theme={theme}
                  activeTabLabel={activeTab.label}
                  activePanel={rightPanelTab}
                  onPanelChange={setRightPanelTab}
                  selectedWidget={
                    selectedWidgetId
                      ? activeTab.widgets.find((w) => w.id === selectedWidgetId) ?? null
                      : null
                  }
                  selectedLayout={
                    selectedWidgetId
                      ? activeTab.layout.find((l) => l.i === selectedWidgetId) ?? null
                      : null
                  }
                  onUpdateWidget={(updated) => {
                    updateActiveTab((tab) => ({
                      ...tab,
                      widgets: tab.widgets.map((w) => (w.id === updated.id ? updated : w)),
                    }));
                  }}
                  onUpdateWidgetSize={(widgetId, nextW, nextH) => {
                    updateActiveTab((tab) => ({
                      ...tab,
                      layout: tab.layout.map((l) =>
                        l.i === widgetId ? { ...l, w: nextW, h: nextH } : l
                      ),
                    }));
                  }}
                  onOpenFullEditor={(w) => {
                    setChatOpen(false);
                    setEditingWidget(w);
                  }}
                  onDuplicateWidget={(id) => {
                    updateActiveTab((tab) => {
                      const target = tab.widgets.find((w) => w.id === id);
                      const layoutItem = tab.layout.find((l) => l.i === id);
                      if (!target || !layoutItem) return tab;
                      const newId = `w_dup_${Date.now()}`;
                      const maxY = tab.layout.reduce((a, b) => Math.max(a, b.y + b.h), 0);
                      return {
                        ...tab,
                        widgets: [...tab.widgets, { ...structuredClone(target), id: newId, title: `${target.title} (Copy)` }],
                        layout: [...tab.layout, { ...layoutItem, i: newId, x: 0, y: maxY }],
                      };
                    });
                  }}
                  onDeleteWidget={(id) => {
                    if (activeTab.widgets.length <= 1) return;
                    if (selectedWidgetId === id) setSelectedWidgetId(null);
                    updateActiveTab((tab) => {
                      const nextWidgets = tab.widgets.filter((w) => w.id !== id);
                      const nextLayout = tab.layout.filter((l) => l.i !== id);
                      return {
                        ...tab,
                        widgets: nextWidgets,
                        layout: reflowLayoutAfterDelete(nextWidgets, nextLayout),
                      };
                    });
                  }}
                  onSend={handleRefine}
                  onUndo={handleUndo}
                  onClose={() => setChatOpen(false)}
                />
              </div>
            </>
          )}
        </div>
      )}

      {editingWidget && (
        <WidgetEditorModal
          widget={editingWidget}
          theme={theme}
          onClose={() => setEditingWidget(null)}
          onSave={(updated) => {
            updateActiveTab((tab) => ({
              ...tab,
              widgets: tab.widgets.map((w) => (w.id === updated.id ? updated : w)),
            }));
            setEditingWidget(null);
          }}
        />
      )}

      {showWidgetLibrary && spec && activeTab && (
        <WidgetLibraryDrawer
          dashboardTitle={spec.title}
          dashboardContext={spec.brief.context}
          activeTabLabel={activeTab.label}
          theme={theme}
          onClose={() => setShowWidgetLibrary(false)}
          onAddWidget={(preset: DomainWidgetPreset) => {
            updateActiveTab((tab) => {
              const newId = `w_lib_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
              const maxY = tab.layout.reduce((a, b) => Math.max(a, b.y + b.h), 0);
              const cloned = { ...structuredClone(preset.widget), id: newId } as WidgetSpec;
              return {
                ...tab,
                widgets: [...tab.widgets, cloned],
                layout: [
                  ...tab.layout,
                  {
                    i: newId,
                    x: 0,
                    y: maxY,
                    w: Math.min(12, Math.max(2, preset.recommendedSize.w)),
                    h: Math.max(2, preset.recommendedSize.h),
                  },
                ],
              };
            });
          }}
        />
      )}

      {showTremorBlocks && spec && activeTab && (
        <TremorBlocksModal
          theme={theme}
          activeTabLabel={activeTab.label}
          onClose={() => setShowTremorBlocks(false)}
          onAddWidget={(widgetBody, w, h) => {
            updateActiveTab((tab) => {
              const newId = `w_tr_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
              const maxY = tab.layout.reduce((a, b) => Math.max(a, b.y + b.h), 0);
              const created = { ...structuredClone(widgetBody), id: newId } as WidgetSpec;
              return {
                ...tab,
                widgets: [...tab.widgets, created],
                layout: [
                  ...tab.layout,
                  {
                    i: newId,
                    x: 0,
                    y: maxY,
                    w: Math.min(12, Math.max(2, w)),
                    h: Math.max(2, h),
                  },
                ],
              };
            });
          }}
        />
      )}

      {showExport && spec && (
        <ExportModal
          spec={spec}
          theme={theme}
          canvasRef={canvasRef}
          onClose={() => setShowExport(false)}
        />
      )}

      {showGallery && (
        <GalleryModal
          items={savedItems}
          theme={theme}
          onOpen={handleOpenSaved}
          onDelete={(id) => {
            dashboardStore.remove(id);
            refreshSaved();
          }}
          onImport={handleImportSpec}
          onClose={() => setShowGallery(false)}
        />
      )}

      {showShowcase && (
        <ShowcaseLibraryModal
          theme={theme}
          onOpenDashboard={handleOpenShowcaseDashboard}
          onClose={() => setShowShowcase(false)}
        />
      )}

      <CommandPaletteModal
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        theme={theme}
        inStudio={stage === 'studio' && Boolean(spec && activeTab)}
        editing={editing}
        previewMode={previewMode}
        currentThemeId={spec?.themeId}
        currentDensity={spec?.density}
        tabs={spec?.tabs.map((t) => ({ id: t.id, label: t.label, active: t.id === activeTab?.id }))}
        canUndo={undoStack.length > 0}
        canRedo={redoStack.length > 0}
        onToggleEditing={() => setEditing((v) => !v)}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onSave={handleManualSave}
        onReorganize={handleReorganizeTab}
        onSetPreviewMode={setPreviewMode}
        onSetTheme={(id) => spec && pushSpecChange({ ...spec, themeId: id })}
        onSetDensity={(d) => spec && pushSpecChange({ ...spec, density: d })}
        onSelectTab={(id) => {
          setActiveTabId(id);
          setSelectedWidgetId(null);
        }}
        onOpenAddWidget={() => setShowWidgetLibrary(true)}
        onOpenTremorBlocks={() => setShowTremorBlocks(true)}
        onOpenShowcase={() => setShowShowcase(true)}
        onOpenLibrary={() => {
          refreshSaved();
          setShowGallery(true);
        }}
        onOpenExport={() => setShowExport(true)}
        onOpenCopilot={() => setChatOpen((v) => !v)}
        onTriggerUpload={() => headerFileRef.current?.click()}
        onGoHome={() => {
          setChatOpen(false);
          setBriefScreen('home');
          setBriefViewKey((k) => k + 1);
          setStage('brief');
        }}
      />
    </div>
  );
}
export default App;
