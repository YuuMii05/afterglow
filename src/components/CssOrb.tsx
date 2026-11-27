import type { CSSProperties } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export type OrbState = 'calm' | 'progress' | 'low' | 'elevated' | 'high';

export interface OrbProps {
  size?: number;
  state?: OrbState;
  /** 0–1, used by the `progress` state to brighten as the check-in advances */
  progress?: number;
  particles?: number;
  className?: string;
}

// Fixed positions so particles don't jump between renders
const PARTICLE_SPOTS = [
  [18, 30, 0], [78, 22, 1.4], [62, 82, 2.6], [12, 70, 3.8],
  [88, 58, 5.0], [40, 8, 6.2], [50, 92, 1.9], [28, 50, 4.4],
];

export function CssOrb({ size = 220, state = 'calm', progress = 0, particles = 6, className = '' }: OrbProps) {
  const reduced = useReducedMotion();
  const style = {
    '--orb-size': `${size}px`,
    ...(state === 'progress' ? { '--orb-intensity': String(0.45 + Math.min(Math.max(progress, 0), 1) * 0.3) } : {}),
  } as CSSProperties;

  return (
    <div className={`orb ${className}`} data-state={state} data-static={reduced} style={style} aria-hidden="true">
      <div className="orb__aura" />
      <div className="orb__float">
        <div className="orb__ring" />
        <div className="orb__sphere" />
        <div className="orb__ring orb__ring--2" />
        {PARTICLE_SPOTS.slice(0, particles).map(([x, y, delay], i) => (
          <span key={i} className="orb__particle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }} />
        ))}
      </div>
    </div>
  );
}
