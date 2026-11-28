let cached: boolean | null = null;

/** True when the browser can create a WebGL context. Checked once, then cached. */
export function canUseWebGL(): boolean {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    cached = !!gl;
    // Free the probe context straight away
    (gl as WebGLRenderingContext | null)?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}

/** Called when a context is lost at runtime, so every orb falls back to CSS from then on. */
export function markWebGLUnavailable(): void {
  cached = false;
}

/** Phones and tablets get the light version of the scene. */
export function isLowPowerDevice(): boolean {
  return window.matchMedia('(pointer: coarse)').matches || Math.min(window.innerWidth, document.getElementById('root')?.clientWidth ?? Infinity) < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;
}
