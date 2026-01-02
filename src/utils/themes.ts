export interface Theme {
  id: string;
  name: string;
  type: 'dark' | 'light';
  colors: {
    bgPrimary: string;
    bgSecondary: string;
    bgTertiary: string;
    bgQuaternary: string;
    border: string;
    borderLight: string;
    textPrimary: string;
    textSecondary: string;
    textTertiary: string;
    accent: string;
    accentHover: string;
    accentLight: string;
    success: string;
    warning: string;
    error: string;
  };
}
export const themes: Theme[] = [
// DARK THEMES
{
  id: 'modern-dark',
  name: 'Modern Dark',
  type: 'dark',
  colors: {
    bgPrimary: '#0F172A',
    bgSecondary: '#1E293B',
    bgTertiary: '#334155',
    bgQuaternary: '#475569',
    border: '#475569',
    borderLight: '#64748B',
    textPrimary: '#F1F5F9',
    textSecondary: '#CBD5E1',
    textTertiary: '#94A3B8',
    accent: '#3B82F6',
    accentHover: '#2563EB',
    accentLight: '#60A5FA',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444'
  }
}, {
  id: 'charcoal-pro',
  name: 'Charcoal Pro',
  type: 'dark',
  colors: {
    bgPrimary: '#18181B',
    bgSecondary: '#27272A',
    bgTertiary: '#3F3F46',
    bgQuaternary: '#52525B',
    border: '#52525B',
    borderLight: '#71717A',
    textPrimary: '#FAFAFA',
    textSecondary: '#E4E4E7',
    textTertiary: '#A1A1AA',
    accent: '#3B82F6',
    accentHover: '#2563EB',
    accentLight: '#60A5FA',
    success: '#22C55E',
    warning: '#EAB308',
    error: '#EF4444'
  }
}, {
  id: 'midnight-navy',
  name: 'Midnight Navy',
  type: 'dark',
  colors: {
    bgPrimary: '#0C1821',
    bgSecondary: '#1B2838',
    bgTertiary: '#2C3E50',
    bgQuaternary: '#34495E',
    border: '#4A5F7F',
    borderLight: '#5D7A9E',
    textPrimary: '#ECF0F1',
    textSecondary: '#BDC3C7',
    textTertiary: '#95A5A6',
    accent: '#3498DB',
    accentHover: '#2980B9',
    accentLight: '#5DADE2',
    success: '#1ABC9C',
    warning: '#F39C12',
    error: '#E74C3C'
  }
}, {
  id: 'graphite',
  name: 'Graphite',
  type: 'dark',
  colors: {
    bgPrimary: '#1C1C1E',
    bgSecondary: '#2C2C2E',
    bgTertiary: '#3A3A3C',
    bgQuaternary: '#48484A',
    border: '#545456',
    borderLight: '#636366',
    textPrimary: '#F5F5F7',
    textSecondary: '#D1D1D6',
    textTertiary: '#AEAEB2',
    accent: '#34C759',
    accentHover: '#30B350',
    accentLight: '#5DD97C',
    success: '#34C759',
    warning: '#FF9F0A',
    error: '#FF3B30'
  }
},
// LIGHT THEMES
{
  id: 'clean-light',
  name: 'Clean Light',
  type: 'light',
  colors: {
    bgPrimary: '#FFFFFF',
    bgSecondary: '#F8FAFC',
    bgTertiary: '#F1F5F9',
    bgQuaternary: '#E2E8F0',
    border: '#CBD5E1',
    borderLight: '#E2E8F0',
    textPrimary: '#0F172A',
    textSecondary: '#334155',
    textTertiary: '#64748B',
    accent: '#3B82F6',
    accentHover: '#2563EB',
    accentLight: '#60A5FA',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444'
  }
}, {
  id: 'arctic-white',
  name: 'Arctic White',
  type: 'light',
  colors: {
    bgPrimary: '#F8FAFC',
    bgSecondary: '#F1F5F9',
    bgTertiary: '#E2E8F0',
    bgQuaternary: '#CBD5E1',
    border: '#94A3B8',
    borderLight: '#CBD5E1',
    textPrimary: '#0F172A',
    textSecondary: '#1E293B',
    textTertiary: '#475569',
    accent: '#0EA5E9',
    accentHover: '#0284C7',
    accentLight: '#38BDF8',
    success: '#14B8A6',
    warning: '#F59E0B',
    error: '#EF4444'
  }
}, {
  id: 'ivory',
  name: 'Ivory',
  type: 'light',
  colors: {
    bgPrimary: '#FFFBF5',
    bgSecondary: '#FFF8F0',
    bgTertiary: '#FFF0E0',
    bgQuaternary: '#FFE4CC',
    border: '#D4C5B0',
    borderLight: '#E8DCC8',
    textPrimary: '#2C1810',
    textSecondary: '#5C3D2E',
    textTertiary: '#8B6F47',
    accent: '#D97706',
    accentHover: '#B45309',
    accentLight: '#F59E0B',
    success: '#059669',
    warning: '#F59E0B',
    error: '#DC2626'
  }
}, {
  id: 'pearl',
  name: 'Pearl',
  type: 'light',
  colors: {
    bgPrimary: '#FEFEFE',
    bgSecondary: '#F9FAFB',
    bgTertiary: '#F3F4F6',
    bgQuaternary: '#E5E7EB',
    border: '#D1D5DB',
    borderLight: '#E5E7EB',
    textPrimary: '#111827',
    textSecondary: '#374151',
    textTertiary: '#6B7280',
    accent: '#14B8A6',
    accentHover: '#0D9488',
    accentLight: '#2DD4BF',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444'
  }
}];
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.style.setProperty('--bg-primary', theme.colors.bgPrimary);
  root.style.setProperty('--bg-secondary', theme.colors.bgSecondary);
  root.style.setProperty('--bg-tertiary', theme.colors.bgTertiary);
  root.style.setProperty('--bg-quaternary', theme.colors.bgQuaternary);
  root.style.setProperty('--border', theme.colors.border);
  root.style.setProperty('--border-light', theme.colors.borderLight);
  root.style.setProperty('--text-primary', theme.colors.textPrimary);
  root.style.setProperty('--text-secondary', theme.colors.textSecondary);
  root.style.setProperty('--text-tertiary', theme.colors.textTertiary);
  root.style.setProperty('--accent', theme.colors.accent);
  root.style.setProperty('--accent-hover', theme.colors.accentHover);
  root.style.setProperty('--accent-light', theme.colors.accentLight);
  root.style.setProperty('--success', theme.colors.success);
  root.style.setProperty('--warning', theme.colors.warning);
  root.style.setProperty('--error', theme.colors.error);

  // Set theme type for conditional styling
  root.setAttribute('data-theme', theme.type);
}