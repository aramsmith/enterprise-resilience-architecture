// Presenter countdown timer with shared module-level state so all slide
// instances stay in sync. Persists to localStorage so a reload mid-talk
// keeps the timer running, and uses wall-clock deltas so the timer stays
// correct after laptop sleep / browser throttling.

const KEY = 'deck-presenter-timer'
const DEFAULT_MINUTES = 50

const listeners = new Set()
let state = load()
let intervalId = null
let lastTickAt = Date.now()

function load() {
  try {
    if (typeof window === 'undefined') throw new Error('no-window')
    const raw = window.localStorage.getItem(KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      const now = Date.now()
      let remaining = Number.isFinite(saved.remaining) ? saved.remaining : DEFAULT_MINUTES * 60
      const running = !!saved.running
      // If running when last saved, account for wall-clock elapsed time.
      // Clamp negative drifts (system clock moved backwards) to 0 so the
      // timer can't *gain* time.
      if (running && Number.isFinite(saved.savedAt)) {
        const driftSec = Math.max(0, Math.floor((now - saved.savedAt) / 1000))
        remaining = Math.max(0, remaining - driftSec)
      }
      return { remaining, running: running && remaining > 0, savedAt: now }
    }
  } catch { /* ignore */ }
  return { remaining: DEFAULT_MINUTES * 60, running: false, savedAt: Date.now() }
}

function reloadFromStorage() {
  state = load()
  lastTickAt = Date.now()
  listeners.forEach((fn) => fn())
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) reloadFromStorage()
  })
}

function save() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...state, savedAt: Date.now() }))
  } catch { /* ignore */ }
  listeners.forEach((fn) => fn())
}

function ensureTicker() {
  if (intervalId) return
  lastTickAt = Date.now()
  intervalId = setInterval(() => {
    if (!state.running) {
      lastTickAt = Date.now()
      return
    }
    const now = Date.now()
    // Wall-clock delta. Clamp to [0, remaining] so a system clock change
    // backwards can't increase remaining, and a sleep longer than the
    // remaining time just brings us to 00:00.
    const elapsed = Math.max(0, Math.floor((now - lastTickAt) / 1000))
    lastTickAt = now
    if (elapsed === 0) return
    state.remaining = Math.max(0, state.remaining - elapsed)
    if (state.remaining === 0) state.running = false
    save()
  }, 1000)
}

export function getTimerState() {
  return state
}

export function startTimer() {
  if (state.remaining === 0) state.remaining = DEFAULT_MINUTES * 60
  state.running = true
  lastTickAt = Date.now()
  save()
  ensureTicker()
}

export function pauseTimer() {
  state.running = false
  save()
}

export function toggleTimer() {
  if (state.running) pauseTimer()
  else startTimer()
}

export function resetTimer(minutes = DEFAULT_MINUTES) {
  state.remaining = minutes * 60
  state.running = false
  lastTickAt = Date.now()
  save()
}

export function subscribe(fn) {
  listeners.add(fn)
  ensureTicker()
  return () => listeners.delete(fn)
}
