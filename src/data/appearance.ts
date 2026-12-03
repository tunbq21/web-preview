import type { AccentPreset, AppearancePreferences } from '../types/hubs';

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: 'ulis-blue',
    name: 'ULIS Bright',
    primary: '#2563eb',
    accent: '#f97316',
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    primary: '#0284c7',
    accent: '#0ea5e9',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    primary: '#059669',
    accent: '#f59e0b',
  },
  {
    id: 'violet',
    name: 'Violet',
    primary: '#6d28d9',
    accent: '#ec4899',
  },
  {
    id: 'warm-orange',
    name: 'Warm Orange',
    primary: '#ea580c',
    accent: '#1d4ed8',
  },
  {
    id: 'rose',
    name: 'Rose',
    primary: '#e11d48',
    accent: '#0284c7',
  },
];

export const DEFAULT_APPEARANCE: AppearancePreferences = {
  mode: 'light',
  presetId: 'ulis-blue',
  primaryColor: '#2563eb',
  accentColor: '#f97316',
  hapticsEnabled: true,
};
