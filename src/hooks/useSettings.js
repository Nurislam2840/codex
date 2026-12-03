import { useState, useEffect, useCallback } from 'react';
import { loadState, saveState } from '../utils/storage';
import { normalizeTheme } from '../utils/themes';

export const FONT_MIN = 11;
export const FONT_MAX = 24;

export const FONT_FAMILIES = [
  { label: 'JetBrains Mono', value: "'JetBrains Mono', monospace" },
  { label: 'Fira Code', value: "'Fira Code', monospace" },
  { label: 'Cascadia Code', value: "'Cascadia Code', monospace" },
  { label: 'Consolas', value: 'Consolas, monospace' },
  { label: 'Menlo', value: 'Menlo, monospace' },
];

export const DEFAULT_SETTINGS = {
  theme: 'dark',
  fontSize: 14,
  fontFamily: "'JetBrains Mono', monospace",
  wordWrap: false,
  minimap: false,
  lineNumbers: true,
  tabSize: 4,
  showSnippets: true,
  autoSave: true,
  formatOnSave: false,
  syntax: {}, // user colour overrides, see Syntax colours
};

const clampFont = (n) => Math.min(FONT_MAX, Math.max(FONT_MIN, Math.round(Number(n) || 14)));

export const useSettings = () => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const saved = await loadState('settings', null);
      // Versions before 2.0 stored theme and font size under their own keys.
      const legacyTheme = await loadState('theme', null);
      const legacyFont = await loadState('fontSize', null);
      if (cancelled) return;
      const next = {
        ...DEFAULT_SETTINGS,
        ...(saved || {}),
        ...(!saved && legacyTheme ? { theme: legacyTheme } : {}),
        ...(!saved && legacyFont ? { fontSize: legacyFont } : {}),
      };
      next.theme = normalizeTheme(next.theme);
      next.fontSize = clampFont(next.fontSize);
      setSettings(next);
      setLoaded(true);
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (loaded) saveState('settings', settings);
  }, [settings, loaded]);

  const updateSetting = useCallback((key, value) => {
    setSettings(s => ({ ...s, [key]: key === 'fontSize' ? clampFont(value) : value }));
  }, []);

  const resetSettings = useCallback(() => setSettings(DEFAULT_SETTINGS), []);

  return { settings, updateSetting, resetSettings };
};
