import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';

/*
 * Display & accessibility settings (Facebook style):
 *   mode    'off' | 'on' | 'auto'   dark mode (auto follows the device setting)
 *   compact 'off' | 'on'            compact mode
 * Saved in localStorage. Applied as data-theme / data-compact on <html>, only on the signed-in
 * pages (home, profile, search) so the login, consent and admin screens keep their own look.
 */
const MODE_KEY = 'pb-dark-mode';
const COMPACT_KEY = 'pb-compact-mode';
const Ctx = createContext(null);

const read = (key, fallback, allowed) => {
  try {
    const v = localStorage.getItem(key);
    return allowed.includes(v) ? v : fallback;
  } catch (e) { return fallback; }
};
const save = (key, v) => { try { localStorage.setItem(key, v); } catch (e) { /* ignore */ } };

export function ThemeProvider({ children }) {
  const { pathname } = useLocation();
  const [mode, setModeState] = useState(() => read(MODE_KEY, 'off', ['off', 'on', 'auto']));
  const [compact, setCompactState] = useState(() => read(COMPACT_KEY, 'off', ['off', 'on']));
  const [systemDark, setSystemDark] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => setSystemDark(e.matches);
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  const themedPage = /^\/(home|profile|search)/.test(pathname);
  const dark = mode === 'on' || (mode === 'auto' && systemDark);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', themedPage && dark ? 'dark' : 'light');
    root.setAttribute('data-compact', themedPage && compact === 'on' ? 'on' : 'off');
  }, [themedPage, dark, compact]);

  const value = useMemo(() => ({
    mode,
    compact,
    dark,
    setMode: (m) => { setModeState(m); save(MODE_KEY, m); },
    setCompact: (c) => { setCompactState(c); save(COMPACT_KEY, c); },
  }), [mode, compact, dark]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);