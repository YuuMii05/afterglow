import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import strings from '../data/strings.json';

/**
 * Applies the journey + night theme to <html>, keeps the tab title in sync with
 * discreet mode, and returns a key that changes whenever the theme switches
 * (used to replay the soft glow transition).
 */
export function useTheme(): number {
  const { profile, isNight } = useApp();
  const journey = profile.journey ?? 'birth';
  const [glowKey, setGlowKey] = useState(0);
  // Compare with the previous theme rather than counting effect runs, so
  // StrictMode's double-invoked effects don't trigger a glow on first load.
  const previous = useRef<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.journey = journey;
    root.dataset.mode = isNight ? 'night' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', isNight ? '#221A29' : journey === 'loss' ? '#EFE6F5' : '#F8F4F0');

    const current = `${journey}/${isNight}`;
    if (previous.current === null) {
      requestAnimationFrame(() => root.classList.add('theme-ready'));
    } else if (previous.current !== current) {
      setGlowKey((k) => k + 1);
    }
    previous.current = current;
  }, [journey, isNight]);

  useEffect(() => {
    document.title = profile.discreet ? strings.discreet.name : strings.app.name;
  }, [profile.discreet]);

  return glowKey;
}
