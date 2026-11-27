import { CssOrb, type OrbProps } from './CssOrb';

export type { OrbState, OrbProps } from './CssOrb';

/**
 * Public orb entry point. For now it always renders the CSS orb; Phase 4 adds a
 * lazy-loaded WebGL scene here and keeps CssOrb as the fallback.
 */
export function Orb(props: OrbProps) {
  return <CssOrb {...props} />;
}
