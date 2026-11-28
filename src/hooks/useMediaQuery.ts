import { useEffect, useState } from 'react';
import { MOBILE_ONLY } from '../config';

/** In the mobile-only build, width queries ("min-width: …") never match: the phone layout is used everywhere. */
const forcedFalse = (query: string) => MOBILE_ONLY && /min-width/.test(query);

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => !forcedFalse(query) && window.matchMedia(query).matches);

  useEffect(() => {
    if (forcedFalse(query)) return setMatches(false);
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}
