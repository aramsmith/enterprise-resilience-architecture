// Hidden-slides store backed by localStorage.
// Used by SlideCounter to render the eye toggle and auto-skip hidden slides.

import { SLIDE_REGISTRY } from './slideRegistry.js'

const KEY = 'deck-hidden-slides'
// Bump the suffix whenever the slide order changes. Stored state is keyed by
// slide index, so state saved for an older order points at the wrong slides.
// On a version change we reset once to the defaults below; after that the
// presenter's toggles persist as before.
const FIRST_LOAD_KEY = 'deck-hidden-init-v2'
const listeners = new Set()
let cache = null
// Tools-slide indices (e.g. switchboard) are excluded from "presentable"
// counts so the UI doesn't show "1 hidden" for the always-hidden switchboard.
const TOOL_INDICES = new Set(SLIDE_REGISTRY.filter((s) => s.tools).map((s) => s.i))
// Slides hidden on first load: the switchboard and the "(classic)" variants.
const DEFAULT_HIDDEN = SLIDE_REGISTRY.filter((s) => s.hiddenByDefault).map((s) => s.i)

function load() {
  if (cache) return cache
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(KEY) : null
    cache = new Set(raw ? JSON.parse(raw) : [])
    if (typeof window !== 'undefined' && !window.localStorage.getItem(FIRST_LOAD_KEY)) {
      cache = new Set(DEFAULT_HIDDEN)
      window.localStorage.setItem(FIRST_LOAD_KEY, '1')
      try { window.localStorage.setItem(KEY, JSON.stringify([...cache])) } catch { /* ignore */ }
    }
  } catch {
    cache = new Set(DEFAULT_HIDDEN)
  }
  return cache
}

// Reload state from localStorage and notify subscribers. Used by the
// cross-tab storage listener so two open tabs stay in sync.
function reloadFromStorage() {
  try {
    const raw = window.localStorage.getItem(KEY)
    cache = new Set(raw ? JSON.parse(raw) : [])
  } catch {
    cache = new Set()
  }
  listeners.forEach((fn) => fn())
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) reloadFromStorage()
  })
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

export function isToolSlide(index) {
  return TOOL_INDICES.has(index)
}

/**
 * Toggle a slide's hidden state. Refuses to hide the last visible
 * presentable slide to avoid the "all hidden" navigation trap.
 * Returns true on success, false if the toggle was rejected.
 */
export function toggleHidden(index, totalSlides) {
  const s = load()
  if (s.has(index)) {
    s.delete(index)
    save()
    return true
  }
  // Trying to hide. Make sure at least one presentable slide remains visible.
  if (typeof totalSlides === 'number') {
    let visibleRemaining = 0
    for (let i = 0; i < totalSlides; i++) {
      if (TOOL_INDICES.has(i)) continue
      if (i === index) continue
      if (!s.has(i)) visibleRemaining++
    }
    if (visibleRemaining === 0) return false
  }
  s.add(index)
  save()
  return true
}

export function clearAllHidden() {
  load().clear()
  save()
}

/** Restore the default set: classic variants and the switchboard hidden. */
export function resetHiddenToDefaults() {
  const s = load()
  s.clear()
  DEFAULT_HIDDEN.forEach((i) => s.add(i))
  save()
}

export function getHiddenIndices() {
  return new Set(load())
}

/** Hidden count excluding tool slides (switchboard) for UI display. */
export function getPresentableHiddenCount() {
  let n = 0
  for (const i of load()) {
    if (!TOOL_INDICES.has(i)) n++
  }
  return n
}

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

// Intentional-navigation marker. The author may explicitly jump to a
// hidden slide (via switchboard Go button or unhide chip). We store the
// target index so the auto-skip only suppresses when the nav lands on
// exactly that target — preventing the old global-boolean leak where a
// no-op goTo would leave the flag set for the next real navigation.
let intentionalNavTarget = null
export function flagIntentionalNav(targetIndex) {
  intentionalNavTarget = typeof targetIndex === 'number' ? targetIndex : null
}
export function consumeIntentionalNav(currentIndex) {
  if (intentionalNavTarget !== null && intentionalNavTarget === currentIndex) {
    intentionalNavTarget = null
    return true
  }
  return false
}
export function clearIntentionalNav() {
  intentionalNavTarget = null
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
