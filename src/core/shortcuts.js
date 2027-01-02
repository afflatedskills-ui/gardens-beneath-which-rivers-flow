export const SHORTCUT_MODES = Object.freeze(['single', 'alt', 'off']);
export const SHORTCUT_STORAGE_KEY = 'gbwrf:shortcut-mode';
export const MOVEMENT_CODES = Object.freeze(new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD']));

const DIGIT_MAP = Object.freeze({
  Digit1: 1,
  Digit2: 2,
  Digit3: 3,
  '1': 1,
  '2': 2,
  '3': 3
});

const MODE_LABELS = Object.freeze({
  single: 'Keys: On',
  alt: 'Keys: Alt',
  off: 'Keys: Off'
});

const MODE_ARIA_LABELS = Object.freeze({
  single: 'Keyboard shortcuts: Single keys. Activate to require Alt + key.',
  alt: 'Keyboard shortcuts: Alt + key. Activate to turn off character shortcuts.',
  off: 'Keyboard shortcuts: Off. Activate to enable single-key shortcuts.'
});

const MODE_TITLES = Object.freeze({
  single: 'Character shortcuts are on (single keys). Click to require Alt + key, or choose Off as a universal fallback.',
  alt: 'Character shortcuts require Alt + key. Some browsers or OSes reserve certain Alt combinations; click to turn shortcuts Off as a universal fallback.',
  off: 'Character shortcuts are off (universal fallback; Arrow keys and HUD buttons stay active). Click to re-enable single-key shortcuts.'
});

function isValidMode(value) {
  return SHORTCUT_MODES.includes(value);
}

function getDefaultStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

function readStoredMode(storage) {
  if (!storage) return 'single';
  try {
    const saved = storage.getItem(SHORTCUT_STORAGE_KEY);
    return isValidMode(saved) ? saved : 'single';
  } catch {
    return 'single';
  }
}

function writeStoredMode(storage, mode) {
  if (!storage) return;
  try {
    storage.setItem(SHORTCUT_STORAGE_KEY, mode);
  } catch {
    // Ignore storage write failures (e.g., private browsing or quota errors).
  }
}

export function createShortcutManager(options = {}) {
  const storage = options.storage !== undefined ? options.storage : getDefaultStorage();
  let mode = isValidMode(options.initialMode) ? options.initialMode : readStoredMode(storage);
  const listeners = new Set();

  function setMode(nextMode) {
    if (!isValidMode(nextMode) || nextMode === mode) return mode;
    mode = nextMode;
    writeStoredMode(storage, mode);
    for (const listener of listeners) {
      listener(mode);
    }
    return mode;
  }

  function cycleMode() {
    const index = SHORTCUT_MODES.indexOf(mode);
    const nextMode = SHORTCUT_MODES[(index + 1) % SHORTCUT_MODES.length];
    return setMode(nextMode);
  }

  function onChange(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function isCharacterKeyActive() {
    return mode !== 'off';
  }

  function matchesModifier(event) {
    if (!event || mode === 'off') return false;
    if (event.ctrlKey || event.metaKey) return false;
    return mode === 'alt' ? Boolean(event.altKey) : !event.altKey;
  }

  function matchesKey(event, code) {
    return Boolean(event) && event.code === code && matchesModifier(event);
  }

  function matchesDigit(event) {
    if (!matchesModifier(event)) return null;
    if (event.code && event.code in DIGIT_MAP) return DIGIT_MAP[event.code];
    if (event.key && event.key in DIGIT_MAP) return DIGIT_MAP[event.key];
    return null;
  }

  function isMovementCode(code) {
    return MOVEMENT_CODES.has(code);
  }

  function matchesMovement(event) {
    return Boolean(event) && MOVEMENT_CODES.has(event.code) && matchesModifier(event);
  }

  function formatKey(key) {
    if (mode === 'off') return null;
    return mode === 'alt' ? `Alt+${key}` : key;
  }

  return {
    getMode: () => mode,
    setMode,
    cycleMode,
    onChange,
    isCharacterKeyActive,
    matchesModifier,
    matchesKey,
    matchesDigit,
    isMovementCode,
    matchesMovement,
    formatKey,
    getButtonLabel: () => MODE_LABELS[mode],
    getAriaLabel: () => MODE_ARIA_LABELS[mode],
    getButtonTitle: () => MODE_TITLES[mode]
  };
}
