export function isElementFocusable(element) {
  if (!element || typeof element.focus !== 'function') return false;
  if (element.isConnected === false) return false;
  if (element.disabled) return false;
  if (element.hidden) return false;
  if (element.inert) return false;
  let node = element.parentElement || null;
  while (node) {
    if (node.hidden || node.inert) return false;
    node = node.parentElement || null;
  }
  return true;
}

function isContainedIn(container, element) {
  if (!container || !element) return false;
  if (container === element) return true;
  if (typeof container.contains === 'function') return container.contains(element);
  let node = element.parentElement || null;
  while (node) {
    if (node === container) return true;
    node = node.parentElement || null;
  }
  return false;
}

export function createFocusManager({ document: doc = globalThis.document } = {}) {
  let previousFocus = null;

  function applyFocus(element) {
    try {
      element.focus({ preventScroll: true });
    } catch {
      element.focus();
    }
    return element;
  }

  function focusElement(target, fallback = null) {
    const candidates = [target];
    if (Array.isArray(fallback)) candidates.push(...fallback);
    else if (fallback) candidates.push(fallback);

    for (const candidate of candidates) {
      if (isElementFocusable(candidate)) {
        return applyFocus(candidate);
      }
    }
    return null;
  }

  function rememberFocus(container = null, candidate = doc?.activeElement ?? null) {
    if (!candidate || candidate === doc?.body || candidate === doc?.documentElement) {
      previousFocus = null;
      return null;
    }
    if (container && !isContainedIn(container, candidate)) {
      previousFocus = null;
      return null;
    }
    if (typeof candidate.focus !== 'function') {
      previousFocus = null;
      return null;
    }
    previousFocus = candidate;
    return previousFocus;
  }

  function restoreFocus(fallback = null) {
    const target = previousFocus;
    previousFocus = null;
    return focusElement(target, fallback);
  }

  function getPreviousFocus() {
    return previousFocus;
  }

  function clearPreviousFocus() {
    previousFocus = null;
  }

  return {
    focusElement,
    rememberFocus,
    restoreFocus,
    getPreviousFocus,
    clearPreviousFocus
  };
}
