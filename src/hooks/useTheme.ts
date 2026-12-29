import { useCallback, useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'theme';
const THEME_EVENT = 'portfolio:theme-change';
const DEFAULT_THEME: Theme = 'dark';

function readStoredTheme(): Theme {
  if (typeof window === 'undefined') return DEFAULT_THEME;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access failures in restricted browsing contexts
  }
  return DEFAULT_THEME;
}

function applyThemeToDocument(theme: Theme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.style.colorScheme = theme;

  const metaTheme = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]'
  );
  if (metaTheme) {
    metaTheme.content = theme === 'dark' ? '#060608' : '#f5f4ef';
  }
}

export interface UseThemeReturn {
  theme: Theme;
  isDark: boolean;
  setTheme: (nextTheme: Theme) => void;
  toggleTheme: () => void;
}

/**
 * Manages `'dark' | 'light'` theme state, defaulting to `'dark'`,
 * syncing `localStorage`, `document.documentElement.classList`,
 * and keeping multiple hook consumers synchronized across the app.
 */
export function useTheme(): UseThemeReturn {
  const [theme, setThemeState] = useState<Theme>(readStoredTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        const next: Theme = event.newValue === 'light' ? 'light' : 'dark';
        setThemeState(next);
      }
    };

    const handleThemeEvent = (event: Event) => {
      const customEvent = event as CustomEvent<Theme>;
      const next: Theme = customEvent.detail === 'light' ? 'light' : 'dark';
      setThemeState(next);
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(THEME_EVENT, handleThemeEvent);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(THEME_EVENT, handleThemeEvent);
    };
  }, []);

  const setTheme = useCallback((nextTheme: Theme) => {
    const resolved: Theme = nextTheme === 'light' ? 'light' : 'dark';
    setThemeState(resolved);
    applyThemeToDocument(resolved);

    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, resolved);
      } catch {
        // Ignore storage write errors
      }
      window.dispatchEvent(
        new CustomEvent<Theme>(THEME_EVENT, { detail: resolved })
      );
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  return {
    theme,
    isDark: theme === 'dark',
    setTheme,
    toggleTheme,
  };
}

export default useTheme;
