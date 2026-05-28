// Hidden-slides store backed by localStorage.
// Used by SlideCounter to render the eye toggle and auto-skip hidden slides.

const KEY = 'deck-hidden-slides'
const FIRST_LOAD_KEY = 'deck-hidden-init-v1'
const listeners = new Set()
let cache = null

function load() {
  if (cache) return cache
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(KEY) : null
    cache = new Set(raw ? JSON.parse(raw) : [])
    // On first load ever, auto-hide the switchboard slide (index 21)
    // so it doesn't appear during arrow-key presentation. The user can
    // jump to it via the ☰ button and unhide if desired.
    if (typeof window !== 'undefined' && !window.localStorage.getItem(FIRST_LOAD_KEY)) {
      cache.add(21)
      window.localStorage.setItem(FIRST_LOAD_KEY, '1')
      try { window.localStorage.setItem(KEY, JSON.stringify([...cache])) } catch { /* ignore */ }
    }
  } catch {
    cache = new Set()
  }
  return cache
}

function save() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...load()]))
  } catch { /* ignore */ }
  listeners.forEach((fn) => fn())
}

export function isHidden(index) {
  return load().has(index)
}

export function toggleHidden(index) {
  const s = load()
  if (s.has(index)) s.delete(index)
  else s.add(index)
  save()
}

export function clearAllHidden() {
  load().clear()
  save()
}

export function getHiddenIndices() {
  return new Set(load())
}

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

// When navigating intentionally to a hidden slide (e.g., via the "N hidden"
// chip), set this flag so the auto-skip logic lets the user land there.
let intentionalNavPending = false
export function flagIntentionalNav() {
  intentionalNavPending = true
}
export function consumeIntentionalNav() {
  const v = intentionalNavPending
  intentionalNavPending = false
  return v
}

/**
 * Find the next visible slide in `dir` direction (+1 or -1), starting just past `from`.
 * Wraps around the deck. Returns `from` if every other slide is hidden.
 */
export function nextVisibleIndex(from, dir, total) {
  for (let step = 1; step <= total; step++) {
    const candidate = (from + dir * step + total * Math.abs(dir)) % total
    if (!isHidden(candidate)) return candidate
  }
  return from
}
