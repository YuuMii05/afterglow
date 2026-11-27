/**
 * Thin wrapper over localStorage. Everything the app persists goes through here,
 * so it can later be swapped for IndexedDB without touching components.
 *
 * Two namespaces keep real data and demo data strictly apart.
 */
export type Namespace = 'real' | 'demo';

const PREFIX: Record<Namespace, string> = {
  real: 'afterglow:',
  demo: 'afterglow-demo:',
};

let active: Namespace = 'real';

export function setNamespace(ns: Namespace) {
  active = ns;
}

export function getNamespace(): Namespace {
  return active;
}

function safeStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null; // private mode / blocked storage: app still works, nothing persists
  }
}

export function read<T>(key: string, fallback: T): T {
  const raw = safeStorage()?.getItem(PREFIX[active] + key);
  if (raw == null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function write<T>(key: string, value: T): void {
  try {
    safeStorage()?.setItem(PREFIX[active] + key, JSON.stringify(value));
  } catch {
    // Quota or blocked storage — fail quietly rather than break the flow
  }
}

export function remove(key: string): void {
  safeStorage()?.removeItem(PREFIX[active] + key);
}

/** Removes every key belonging to a namespace (defaults to the active one). */
export function clearNamespace(ns: Namespace = active): void {
  const store = safeStorage();
  if (!store) return;
  const prefix = PREFIX[ns];
  const doomed: string[] = [];
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i);
    if (k?.startsWith(prefix)) doomed.push(k);
  }
  doomed.forEach((k) => store.removeItem(k));
}
