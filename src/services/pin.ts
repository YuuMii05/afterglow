import * as storage from './storage';

/**
 * PIN protection. Only a salted PBKDF2-SHA-256 hash is stored — never the PIN.
 * This stops someone casually opening the app; it does NOT encrypt stored data.
 */
interface PinRecord {
  salt: string;
  hash: string;
  iterations: number;
}

const KEY = 'pin';
const ITERATIONS = 150_000;

export const PIN_PATTERN = /^\d{4,6}$/;

function toBase64(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  return btoa(String.fromCharCode(...bytes));
}

function fromBase64(s: string): Uint8Array {
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}

async function derive(pin: string, salt: Uint8Array, iterations: number): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256);
  return toBase64(bits);
}

export function hasPin(): boolean {
  return storage.read<PinRecord | null>(KEY, null) !== null;
}

export async function setPin(pin: string): Promise<void> {
  if (!PIN_PATTERN.test(pin)) throw new Error('PIN must be 4–6 digits');
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await derive(pin, salt, ITERATIONS);
  storage.write<PinRecord>(KEY, { salt: toBase64(salt), hash, iterations: ITERATIONS });
}

export async function verifyPin(pin: string): Promise<boolean> {
  const rec = storage.read<PinRecord | null>(KEY, null);
  if (!rec) return true;
  const hash = await derive(pin, fromBase64(rec.salt), rec.iterations);
  // Constant-time-ish comparison
  if (hash.length !== rec.hash.length) return false;
  let diff = 0;
  for (let i = 0; i < hash.length; i++) diff |= hash.charCodeAt(i) ^ rec.hash.charCodeAt(i);
  return diff === 0;
}

export function removePin(): void {
  storage.remove(KEY);
}
