export const MOTION_STORAGE_KEY = 'gardens:reduced-motion';

function getStorage(win, customStorage) {
  if (customStorage !== undefined) return customStorage;
  try {
    return win?.localStorage ?? null;
  } catch {
    return null;
  }
}

function readOverride(storage, key) {
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
  } catch {
    // Ignore storage access errors (e.g. private browsing restrictions).
  }
  return null;
}

function writeOverride(storage, key, value) {
  if (!storage) return;
  try {
    if (value === null) {
      storage.removeItem(key);
    } else {
      storage.setItem(key, String(value));
    }
  } catch {
    // Ignore storage write errors (e.g. quota exceeded or private browsing).
  }
}

export function createMotionPreference(options = {}) {
  const win = options.window ?? (typeof window !== 'undefined' ? window : null);
  const doc = options.document ?? (typeof document !== 'undefined' ? document : null);
  const key = options.storageKey ?? MOTION_STORAGE_KEY;
  const storage = getStorage(win, options.storage);
  const mediaQuery = win?.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null;

  let systemReduced = Boolean(mediaQuery?.matches);
  let override = readOverride(storage, key);
  const listeners = new Set();

  const isReduced = () => (override !== null ? override : systemReduced);

  function syncDocument(active) {
    doc?.documentElement?.setAttribute('data-reduced-motion', String(active));
  }

  function notify() {
    const active = isReduced();
    syncDocument(active);
    for (const listener of listeners) {
      listener(active);
    }
  }

  function onMediaChange(event) {
    const prev = isReduced();
    systemReduced = Boolean(event?.matches ?? mediaQuery?.matches);
    if (isReduced() !== prev) {
      notify();
    }
  }

  if (mediaQuery) {
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', onMediaChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(onMediaChange);
    }
  }

  syncDocument(isReduced());

  return {
    isReduced,
    hasOverride: () => override !== null,
    setReduced(value) {
      const next = Boolean(value);
      const prev = isReduced();
      override = next;
      writeOverride(storage, key, next);
      if (isReduced() !== prev) {
        notify();
      } else {
        syncDocument(isReduced());
      }
      return isReduced();
    },
    toggle() {
      return this.setReduced(!isReduced());
    },
    clearOverride() {
      const prev = isReduced();
      override = null;
      writeOverride(storage, key, null);
      if (isReduced() !== prev) {
        notify();
      } else {
        syncDocument(isReduced());
      }
      return isReduced();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    dispose() {
      listeners.clear();
      if (mediaQuery) {
        if (typeof mediaQuery.removeEventListener === 'function') {
          mediaQuery.removeEventListener('change', onMediaChange);
        } else if (typeof mediaQuery.removeListener === 'function') {
          mediaQuery.removeListener(onMediaChange);
        }
      }
    }
  };
}
