import { useEffect, useState } from 'react';

/** Current window height in CSS pixels, updated on resize. */
export function useViewportHeight(): number {
  const [h, setH] = useState(() => window.innerHeight);

  useEffect(() => {
    const onResize = () => setH(window.innerHeight);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return h;
}
