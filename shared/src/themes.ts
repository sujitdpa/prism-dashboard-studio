import type { ThemeId } from './schema.js';

export interface ThemeTokens {
  id: ThemeId;
  name: string;
  tagline: string;
  isDark: boolean;
  previewSwatches: [string, string, string, string];
  colors: {
    canvas: string;
    surface: string;
    surfaceElevated: string;
    surfaceMuted: string;
    sidebar: string;
    sidebarText: string;
    sidebarMuted: string;
    sidebarActive: string;
    border: string;
    borderStrong: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    primary: string;
    primarySoft: string;
    primaryText: string;
    accent: string;
    positive: string;
    positiveSoft: string;
    warning: string;
    warningSoft: string;
    negative: string;
    negativeSoft: string;
    info: string;
    infoSoft: string;
    gridLine: string;
    tooltipBg: string;
    tooltipBorder: string;
    tooltipText: string;
    mapEmpty: string;
    mapBorder: string;
    shadow: string;
  };
  chartPalette: string[];
  radius: {
    card: string;
    control: string;
  };
}

export const THEMES: Record<ThemeId, ThemeTokens> = {
  minimal_light: {
    id: 'minimal_light',
    name: 'Minimal Light',
    tagline: 'Airy precision for SaaS & product analytics',
    isDark: false,
    previewSwatches: ['#F8FAFC', '#FFFFFF', '#4F46E5', '#0EA5E9'],
    colors: {
      canvas: '#F6F7FB',
      surface: '#FFFFFF',
      surfaceElevated: '#FFFFFF',
      surfaceMuted: '#F1F5F9',
      sidebar: '#FFFFFF',
      sidebarText: '#0F172A',
      sidebarMuted: '#64748B',
      sidebarActive: '#EEF2FF',
      border: '#E2E8F0',
      borderStrong: '#CBD5E1',
      text: '#0F172A',
      textSecondary: '#475569',
      textMuted: '#64748B',
      primary: '#4F46E5',
      primarySoft: '#EEF2FF',
      primaryText: '#FFFFFF',
      accent: '#0EA5E9',
      positive: '#059669',
      positiveSoft: '#ECFDF5',
      warning: '#D97706',
      warningSoft: '#FFFBEB',
      negative: '#DC2626',
      negativeSoft: '#FEF2F2',
      info: '#2563EB',
      infoSoft: '#EFF6FF',
      gridLine: '#E2E8F0',
      tooltipBg: '#0F172A',
      tooltipBorder: '#1E293B',
      tooltipText: '#F8FAFC',
      mapEmpty: '#E2E8F0',
      mapBorder: '#FFFFFF',
      shadow: '0 1px 3px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.03)',
    },
    chartPalette: ['#4F46E5', '#0EA5E9', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6', '#14B8A6', '#F97316'],
    radius: { card: '14px', control: '10px' },
  },
  obsidian_dark: {
    id: 'obsidian_dark',
    name: 'Obsidian Dark',
    tagline: 'High-contrast telemetry & modern dark command centers',
    isDark: true,
    previewSwatches: ['#090D14', '#121826', '#38BDF8', '#A78BFA'],
    colors: {
      canvas: '#090D14',
      surface: '#111827',
      surfaceElevated: '#172033',
      surfaceMuted: '#1E293B',
      sidebar: '#0C121D',
      sidebarText: '#F1F5F9',
      sidebarMuted: '#94A3B8',
      sidebarActive: '#1E293B',
      border: '#1F2A3E',
      borderStrong: '#334155',
      text: '#F8FAFC',
      textSecondary: '#CBD5E1',
      textMuted: '#94A3B8',
      primary: '#38BDF8',
      primarySoft: 'rgba(56, 189, 248, 0.14)',
      primaryText: '#090D14',
      accent: '#A78BFA',
      positive: '#34D399',
      positiveSoft: 'rgba(52, 211, 153, 0.14)',
      warning: '#FBBF24',
      warningSoft: 'rgba(251, 191, 36, 0.14)',
      negative: '#F87171',
      negativeSoft: 'rgba(248, 113, 113, 0.14)',
      info: '#60A5FA',
      infoSoft: 'rgba(96, 165, 250, 0.14)',
      gridLine: '#1E293B',
      tooltipBg: '#0F172A',
      tooltipBorder: '#334155',
      tooltipText: '#F8FAFC',
      mapEmpty: '#1E293B',
      mapBorder: '#0F172A',
      shadow: '0 4px 20px rgba(0, 0, 0, 0.35)',
    },
    chartPalette: ['#38BDF8', '#A78BFA', '#34D399', '#FBBF24', '#FB7185', '#60A5FA', '#2DD4BF', '#FB923C'],
    radius: { card: '14px', control: '10px' },
  },
  executive_slate: {
    id: 'executive_slate',
    name: 'Executive Slate',
    tagline: 'Boardroom polish with architectural navy framing',
    isDark: false,
    previewSwatches: ['#F1F4F8', '#0F1F38', '#1D4ED8', '#0F766E'],
    colors: {
      canvas: '#EEF2F6',
      surface: '#FFFFFF',
      surfaceElevated: '#FFFFFF',
      surfaceMuted: '#E7EDF4',
      sidebar: '#0F1F38',
      sidebarText: '#F8FAFC',
      sidebarMuted: '#94A8C4',
      sidebarActive: 'rgba(255, 255, 255, 0.12)',
      border: '#D6DFEA',
      borderStrong: '#B6C4D6',
      text: '#0F172A',
      textSecondary: '#334155',
      textMuted: '#64748B',
      primary: '#1E40AF',
      primarySoft: '#DBEAFE',
      primaryText: '#FFFFFF',
      accent: '#0F766E',
      positive: '#0F766E',
      positiveSoft: '#CCFBF1',
      warning: '#B45309',
      warningSoft: '#FEF3C7',
      negative: '#B91C1C',
      negativeSoft: '#FEE2E2',
      info: '#1D4ED8',
      infoSoft: '#DBEAFE',
      gridLine: '#E2E8F0',
      tooltipBg: '#0F1F38',
      tooltipBorder: '#1E3A5F',
      tooltipText: '#F8FAFC',
      mapEmpty: '#CBD5E1',
      mapBorder: '#FFFFFF',
      shadow: '0 2px 6px rgba(15, 31, 56, 0.06)',
    },
    chartPalette: ['#1E40AF', '#0F766E', '#B45309', '#475569', '#0284C7', '#6D28D9', '#BE123C', '#047857'],
    radius: { card: '10px', control: '8px' },
  },
  modern_ocean: {
    id: 'modern_ocean',
    name: 'Modern Ocean',
    tagline: 'Fresh coastal palette built for growth & marketing',
    isDark: false,
    previewSwatches: ['#EFF7FA', '#FFFFFF', '#0284C7', '#0D9488'],
    colors: {
      canvas: '#EEF6F9',
      surface: '#FFFFFF',
      surfaceElevated: '#FFFFFF',
      surfaceMuted: '#E0F2F7',
      sidebar: '#FFFFFF',
      sidebarText: '#0C2D48',
      sidebarMuted: '#4A738E',
      sidebarActive: '#E0F2FE',
      border: '#D2E6EE',
      borderStrong: '#B2D4E2',
      text: '#0C2D48',
      textSecondary: '#2C536F',
      textMuted: '#587E98',
      primary: '#0284C7',
      primarySoft: '#E0F2FE',
      primaryText: '#FFFFFF',
      accent: '#0D9488',
      positive: '#0D9488',
      positiveSoft: '#CCFBF1',
      warning: '#EA580C',
      warningSoft: '#FFEDD5',
      negative: '#E11D48',
      negativeSoft: '#FFE4E6',
      info: '#0284C7',
      infoSoft: '#E0F2FE',
      gridLine: '#DCEBF1',
      tooltipBg: '#0C2D48',
      tooltipBorder: '#164E63',
      tooltipText: '#F0F9FF',
      mapEmpty: '#CBE3EC',
      mapBorder: '#FFFFFF',
      shadow: '0 2px 8px rgba(12, 45, 72, 0.06)',
    },
    chartPalette: ['#0284C7', '#0D9488', '#F97316', '#6366F1', '#06B6D4', '#E11D48', '#14B8A6', '#84CC16'],
    radius: { card: '16px', control: '12px' },
  },
  warm_editorial: {
    id: 'warm_editorial',
    name: 'Warm Editorial',
    tagline: 'Calm ivory & terracotta craft for brand and narrative reports',
    isDark: false,
    previewSwatches: ['#FAF7F2', '#FFFDF9', '#C2593F', '#3F6F58'],
    colors: {
      canvas: '#F6F1E9',
      surface: '#FFFDF9',
      surfaceElevated: '#FFFFFF',
      surfaceMuted: '#EDE5D8',
      sidebar: '#FFFDF9',
      sidebarText: '#2D241C',
      sidebarMuted: '#7C6D5E',
      sidebarActive: '#F3E5DE',
      border: '#E5DCCE',
      borderStrong: '#D1C4B2',
      text: '#2D241C',
      textSecondary: '#584B3F',
      textMuted: '#7C6D5E',
      primary: '#C2593F',
      primarySoft: '#F9E8E3',
      primaryText: '#FFFFFF',
      accent: '#3F6F58',
      positive: '#3F6F58',
      positiveSoft: '#E6F1EC',
      warning: '#B57B1C',
      warningSoft: '#FBF1DB',
      negative: '#B43E32',
      negativeSoft: '#FBE8E6',
      info: '#3E6580',
      infoSoft: '#E6EFF5',
      gridLine: '#EAE1D3',
      tooltipBg: '#2D241C',
      tooltipBorder: '#47392E',
      tooltipText: '#FAF7F2',
      mapEmpty: '#E5DCCE',
      mapBorder: '#FFFDF9',
      shadow: '0 2px 8px rgba(45, 36, 28, 0.05)',
    },
    chartPalette: ['#C2593F', '#3F6F58', '#C68B2C', '#3E6580', '#8C5E73', '#6E7F4F', '#B4654A', '#5C6B73'],
    radius: { card: '12px', control: '8px' },
  },
};

export const THEME_LIST: ThemeTokens[] = Object.values(THEMES);

export function themeToCssVars(theme: ThemeTokens): Record<string, string> {
  return {
    '--d-canvas': theme.colors.canvas,
    '--d-surface': theme.colors.surface,
    '--d-surface-elevated': theme.colors.surfaceElevated,
    '--d-surface-muted': theme.colors.surfaceMuted,
    '--d-sidebar': theme.colors.sidebar,
    '--d-sidebar-text': theme.colors.sidebarText,
    '--d-sidebar-muted': theme.colors.sidebarMuted,
    '--d-sidebar-active': theme.colors.sidebarActive,
    '--d-border': theme.colors.border,
    '--d-border-strong': theme.colors.borderStrong,
    '--d-text': theme.colors.text,
    '--d-text-secondary': theme.colors.textSecondary,
    '--d-text-muted': theme.colors.textMuted,
    '--d-primary': theme.colors.primary,
    '--d-primary-soft': theme.colors.primarySoft,
    '--d-primary-text': theme.colors.primaryText,
    '--d-accent': theme.colors.accent,
    '--d-positive': theme.colors.positive,
    '--d-positive-soft': theme.colors.positiveSoft,
    '--d-warning': theme.colors.warning,
    '--d-warning-soft': theme.colors.warningSoft,
    '--d-negative': theme.colors.negative,
    '--d-negative-soft': theme.colors.negativeSoft,
    '--d-info': theme.colors.info,
    '--d-info-soft': theme.colors.infoSoft,
    '--d-grid-line': theme.colors.gridLine,
    '--d-shadow': theme.colors.shadow,
    '--d-radius-card': theme.radius.card,
    '--d-radius-control': theme.radius.control,
  };
}
