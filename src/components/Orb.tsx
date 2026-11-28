import { Component, lazy, Suspense, useState, type ReactNode } from 'react';
import { canUseWebGL, markWebGLUnavailable } from '../services/webgl';
import { CssOrb, type OrbProps } from './CssOrb';

export type { OrbState, OrbProps } from './CssOrb';

const Orb3D = lazy(() => import('./Orb3D'));

/** Below this size the 3D detail isn't visible, so the light CSS orb is used instead. */
const MIN_3D_SIZE = 100;

/** Any error inside the 3D scene falls back to the CSS orb instead of breaking the page. */
class OrbBoundary extends Component<{ fallback: ReactNode; onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Public orb entry point: the lazy-loaded WebGL orb when available, with the
 * CSS orb shown while it loads and whenever WebGL is missing or fails.
 */
export function Orb(props: OrbProps) {
  const [failed, setFailed] = useState(false);
  const size = props.size ?? 220;
  const css = <CssOrb {...props} />;

  if (failed || size < MIN_3D_SIZE || !canUseWebGL()) return css;

  const fail = () => {
    markWebGLUnavailable();
    setFailed(true);
  };

  return (
    <OrbBoundary fallback={css} onError={fail}>
      <Suspense fallback={css}>
        <Orb3D {...props} onContextLost={fail} />
      </Suspense>
    </OrbBoundary>
  );
}
