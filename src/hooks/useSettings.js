import { useState, useEffect } from 'react';
import { loadSetting, saveSetting } from '../utils/storage';

export const FONT_MIN = 12;
export const FONT_MAX = 24;
export const DEFAULT_FONT = 14;

export const useSettings = () => {
  const [theme, setTheme] = useState('tech-dark');
  const [fontSize, setFontSize] = useState(DEFAULT_FONT);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const t = await loadSetting('theme', 'tech-dark');
      const f = await loadSetting('fontSize', DEFAULT_FONT);
      setTheme(t);
      setFontSize(Number(f));
      setLoaded(true);
    })();
  }, []);

  useEffect(() => { if (loaded) saveSetting('theme', theme); }, [theme, loaded]);
  useEffect(() => { if (loaded) saveSetting('fontSize', fontSize); }, [fontSize, loaded]);

  return { theme, setTheme, fontSize, setFontSize };
};