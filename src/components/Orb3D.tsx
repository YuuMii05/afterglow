import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { useApp } from '../context/AppContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { isLowPowerDevice } from '../services/webgl';
import type { OrbProps, OrbState } from './CssOrb';

/**
 * The Afterglow orb in 3D: an iridescent glass sphere with a soft inner light,
 * thin orbital rings and drifting particles. Lazy-loaded; Orb.tsx falls back to
 * the CSS orb whenever WebGL is missing or fails.
 */

// Result tones change colour and brightness only — calm and never alarming
const TONES: Record<OrbState, { glow: string; ring: string; light: number }> = {
  calm: { glow: '#F3CBDD', ring: '#A98CC3', light: 1 },
  progress: { glow: '#C8B6E2', ring: '#A98CC3', light: 0.85 },
  low: { glow: '#F8E6EE', ring: '#C8B6E2', light: 1.1 },
  elevated: { glow: '#F3CBDD', ring: '#C8B6E2', light: 0.9 },
  high: { glow: '#C8B6E2', ring: '#A98CC3', light: 0.8 },
};

// Canvas is larger than the orb so the rings and glow have room; the layout footprint stays `size`
const CANVAS_SCALE = 1.6;
// Camera distance chosen so the sphere's diameter equals `size` pixels (fov 35°, canvas = 1.6 × size)
const CAMERA_Z = CANVAS_SCALE / Math.tan(THREE.MathUtils.degToRad(17.5));

function useGlowTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

interface SceneProps {
  state: OrbState;
  night: boolean;
  progress: number;
  light: boolean;
  still: boolean;
  particles: number;
  hover: MutableRefObject<number>;
}

function Scene({ state, night, progress, light, still, particles, hover }: SceneProps) {
  const tone = TONES[state];
  const group = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const core = useRef<THREE.SpriteMaterial>(null);
  const halo = useRef<THREE.SpriteMaterial>(null);
  const lamp = useRef<THREE.PointLight>(null);
  const glowTex = useGlowTexture();
  const glowColor = useMemo(() => new THREE.Color(tone.glow), [tone.glow]);
  // The check-in orb glows a little more as the questions advance
  // …and is dimmed in night mode
  const base = tone.light * (state === 'progress' ? 0.8 + progress * 0.5 : 1) * (night ? 0.65 : 1);

  useFrame((s, delta) => {
    if (!group.current || still) return;
    const t = s.clock.elapsedTime;
    const h = hover.current;
    // Slow float and rotation; a gentle tilt toward the pointer
    group.current.position.y = Math.sin(t * 0.6) * 0.06;
    group.current.rotation.y += delta * (0.12 + h * 0.18);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, s.pointer.y * -0.12 * h, 0.05);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, s.pointer.x * 0.08 * h, 0.05);
    if (rings.current) rings.current.rotation.z += delta * (0.08 + h * 0.25);
    // Slightly brighter when touched or hovered
    const k = base * (1 + h * 0.25);
    if (core.current) core.current.opacity = THREE.MathUtils.lerp(core.current.opacity, 0.55 * k, 0.08);
    if (halo.current) halo.current.opacity = THREE.MathUtils.lerp(halo.current.opacity, 0.38 * k, 0.08);
    if (lamp.current) lamp.current.intensity = THREE.MathUtils.lerp(lamp.current.intensity, 1.6 * k, 0.08);
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[2, 3, 4]} intensity={0.7} color="#ffffff" />
      <pointLight position={[-3, -1, 2]} intensity={1.2} color="#C8B6E2" />
      <pointLight position={[3, 1.5, 2]} intensity={1} color="#F3CBDD" />

      {/* Studio light for reflections, rendered once from lightformers (no downloaded HDR) */}
      <Environment resolution={light ? 32 : 64} frames={1}>
        {/* Pearl base so reflections at the rim stay light instead of black */}
        <color attach="background" args={['#CDB9E0']} />
        <Lightformer form="rect" intensity={1.4} color="#F8F4F0" position={[0, 4, 2]} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1} color="#C8B6E2" position={[-4, 0, 1]} rotation-y={Math.PI / 2} scale={[4, 4, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#F3CBDD" position={[4, 0, 1]} rotation-y={-Math.PI / 2} scale={[4, 4, 1]} />
        <Lightformer form="ring" intensity={0.8} color="#D5E6F5" position={[0, -3, 2]} scale={2} />
      </Environment>

      {/* Soft atmospheric glow behind the orb */}
      <sprite scale={[3.4, 3.4, 1]} position={[0, 0, -0.5]}>
        <spriteMaterial ref={halo} map={glowTex} color={glowColor} transparent opacity={0.38 * base} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>

      <group ref={group}>
        {/* Inner light: a soft glow, not a hard-edged core */}
        <sprite scale={[1.5, 1.5, 1]}>
          <spriteMaterial ref={core} map={glowTex} color={glowColor} transparent opacity={0.55 * base} depthWrite={false} blending={THREE.AdditiveBlending} />
        </sprite>
        <pointLight ref={lamp} color={glowColor} intensity={1.6 * base} distance={4} />

        {/* Pearl glass shell with an iridescent film. Soft translucency instead of
            refraction: transmission needs an extra render pass (too heavy on phones) and
            turns grey over a transparent canvas, so no version uses it. */}
        <mesh>
          <sphereGeometry args={[1, light ? 48 : 96, light ? 48 : 96]} />
          <meshPhysicalMaterial
            color="#E9D8EC"
            emissive="#C8B6E2"
            emissiveIntensity={0.08}
            roughness={0.24}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={1}
            iridescenceIOR={1.35}
            iridescenceThicknessRange={[200, 900]}
            sheen={1}
            sheenColor="#F3CBDD"
            sheenRoughness={0.4}
            transparent
            opacity={0.8}
            envMapIntensity={0.9}
          />
        </mesh>

        {/* Thin orbital rings */}
        <group ref={rings}>
          <mesh rotation={[1.25, 0.15, 0]}>
            <torusGeometry args={[1.45, 0.007, 8, 180]} />
            <meshBasicMaterial color={tone.ring} transparent opacity={0.7} />
          </mesh>
          <mesh rotation={[1.1, -0.45, 0.3]}>
            <torusGeometry args={[1.26, 0.005, 8, 160]} />
            <meshBasicMaterial color="#C8B6E2" transparent opacity={0.55} />
          </mesh>
        </group>
      </group>

      {/* Delicate particles (none with reduced motion) */}
      {!still && particles > 0 && <Sparkles count={particles} scale={[3.1, 3.1, 2]} size={2.4} speed={0.25} noise={0.4} opacity={0.75} color={tone.glow} />}
    </>
  );
}

interface Orb3DProps extends OrbProps {
  onContextLost: () => void;
}

export default function Orb3D({ size = 220, state = 'calm', progress = 0, particles = 6, className = '', onContextLost }: Orb3DProps) {
  const reduced = useReducedMotion();
  const { isNight } = useApp();
  const light = useMemo(isLowPowerDevice, []);
  const wrapper = useRef<HTMLDivElement>(null);
  const hover = useRef(0);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(() => document.visibilityState === 'visible');

  // Pause rendering when the orb is off-screen or the tab is hidden
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    const onVis = () => setTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Hover (mouse) eases to 1; a tap gives a short pulse on touch screens
  const setHover = (v: number) => (hover.current = v);
  const pulse = () => {
    setHover(1);
    window.setTimeout(() => setHover(0), 1200);
  };

  const frameloop = !onScreen || !tabVisible ? 'never' : reduced ? 'demand' : 'always';
  const count = reduced ? 0 : light ? Math.min(particles * 3, 18) : particles * 6;

  return (
    <div ref={wrapper} className={`relative flex-none ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <div
        className="absolute"
        style={{ inset: `${-((CANVAS_SCALE - 1) / 2) * 100}%` }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(1)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(0)}
        onPointerDown={(e) => e.pointerType !== 'mouse' && pulse()}
      >
        <Canvas
          // No tone mapping: the default filmic curve greys out the pastel palette
          flat
          frameloop={frameloop}
          dpr={light ? [1, 1.5] : [1, 2]}
          gl={{ antialias: !light, alpha: true, powerPreference: 'low-power' }}
          camera={{ position: [0, 0, CAMERA_Z], fov: 35 }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            gl.domElement.addEventListener('webglcontextlost', onContextLost, { once: true });
          }}
        >
          <Scene state={state} night={isNight} progress={progress} light={light} still={reduced} particles={count} hover={hover} />
        </Canvas>
      </div>
    </div>
  );
}
