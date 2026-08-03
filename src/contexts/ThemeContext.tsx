import React, { useCallback, useEffect, useState } from 'react';
import { storage, STORAGE_KEYS } from '../utils/storage';
import { ThemeContext, type Theme } from './theme';

const getSystemTheme = (): Theme =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const applyThemeClass = (theme: Theme) => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
};

const readInitialTheme = (): Theme => {
  const stored = storage.get<Theme>(STORAGE_KEYS.THEME);
  if (stored === 'light' || stored === 'dark') return stored;
  return getSystemTheme();
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light';
    return readInitialTheme();
  });

  useEffect(() => {
    applyThemeClass(theme);
    storage.set(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      const stored = storage.get<Theme>(STORAGE_KEYS.THEME);
      if (stored !== 'light' && stored !== 'dark') {
        setThemeState(getSystemTheme());
      }
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
