import { useCallback, useEffect, useState } from 'react';
import { ACCENT_PRESETS, DEFAULT_APPEARANCE } from '../data/appearance';
import type { AppearancePreferences, ThemeMode } from '../types/hubs';
import { getContrastTextColor, isValidHexColor } from '../utils/color';
import { readStorage, writeStorage } from '../utils/storage';

const STORAGE_KEY = 'hubs_appearance_v1';

function resolveDarkMode(mode: ThemeMode): boolean {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

function applyAppearanceToDom(prefs: AppearancePreferences): boolean {
  const isDark = resolveDarkMode(prefs.mode);
  if (typeof document === 'undefined') return isDark;

  const root = document.documentElement;
  if (isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  const primary = isValidHexColor(prefs.primaryColor)
    ? prefs.primaryColor
    : DEFAULT_APPEARANCE.primaryColor;
  const accent = isValidHexColor(prefs.accentColor)
    ? prefs.accentColor
    : DEFAULT_APPEARANCE.accentColor;

  root.style.setProperty('--hubs-primary', primary);
  root.style.setProperty('--hubs-primary-contrast', getContrastTextColor(primary));
  root.style.setProperty('--hubs-accent', accent);
  root.style.setProperty('--hubs-accent-contrast', getContrastTextColor(accent));

  return isDark;
}

export function useAppearance() {
  const [preferences, setPreferences] = useState<AppearancePreferences>(() => {
    const saved = readStorage<Partial<AppearancePreferences>>(STORAGE_KEY, {});
    return {
      mode: saved.mode === 'light' || saved.mode === 'dark' || saved.mode === 'system' ? saved.mode : DEFAULT_APPEARANCE.mode,
      presetId: typeof saved.presetId === 'string' ? saved.presetId : DEFAULT_APPEARANCE.presetId,
      primaryColor: typeof saved.primaryColor === 'string' && isValidHexColor(saved.primaryColor)
        ? saved.primaryColor
        : DEFAULT_APPEARANCE.primaryColor,
      accentColor: typeof saved.accentColor === 'string' && isValidHexColor(saved.accentColor)
        ? saved.accentColor
        : DEFAULT_APPEARANCE.accentColor,
      hapticsEnabled: typeof saved.hapticsEnabled === 'boolean' ? saved.hapticsEnabled : DEFAULT_APPEARANCE.hapticsEnabled,
    };
  });

  const [isDarkResolved, setIsDarkResolved] = useState<boolean>(() =>
    resolveDarkMode(preferences.mode)
  );

  useEffect(() => {
    const darkNow = applyAppearanceToDom(preferences);
    setIsDarkResolved(darkNow);
    writeStorage(STORAGE_KEY, preferences);
  }, [preferences]);

  useEffect(() => {
    if (preferences.mode !== 'system' || typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      setIsDarkResolved(applyAppearanceToDom(preferences));
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [preferences]);

  const setMode = useCallback((mode: ThemeMode) => {
    setPreferences((prev) => ({ ...prev, mode }));
  }, []);

  const toggleLightDark = useCallback(() => {
    setPreferences((prev) => {
      const currentDark = resolveDarkMode(prev.mode);
      return { ...prev, mode: currentDark ? 'light' : 'dark' };
    });
  }, []);

  const selectPreset = useCallback((presetId: string) => {
    const preset = ACCENT_PRESETS.find((item) => item.id === presetId);
    if (!preset) return;
    setPreferences((prev) => ({
      ...prev,
      presetId: preset.id,
      primaryColor: preset.primary,
      accentColor: preset.accent,
    }));
  }, []);

  const setCustomColors = useCallback((primaryColor: string, accentColor: string) => {
    setPreferences((prev) => ({
      ...prev,
      presetId: 'custom',
      primaryColor: isValidHexColor(primaryColor) ? primaryColor : prev.primaryColor,
      accentColor: isValidHexColor(accentColor) ? accentColor : prev.accentColor,
    }));
  }, []);

  const setHapticsEnabled = useCallback((hapticsEnabled: boolean) => {
    setPreferences((prev) => ({ ...prev, hapticsEnabled }));
  }, []);

  const resetAppearance = useCallback(() => {
    setPreferences(DEFAULT_APPEARANCE);
  }, []);

  return {
    preferences,
    isDarkResolved,
    setMode,
    toggleLightDark,
    selectPreset,
    setCustomColors,
    setHapticsEnabled,
    resetAppearance,
  };
}
