// Presenter countdown timer with shared module-level state so all 21 slide
// instances stay in sync. Persists to localStorage so a reload mid-talk
// keeps the timer running.

const KEY = 'deck-presenter-timer'
const DEFAULT_MINUTES = 50

const listeners = new Set()
let state = load()
let intervalId = null

function load() {
  try {
    if (typeof window === 'undefined') throw new Error('no-window')
    const raw = window.localStorage.getItem(KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      const now = Date.now()
      let remaining = Number.isFinite(saved.remaining) ? saved.remaining : DEFAULT_MINUTES * 60
      const running = !!saved.running
      // If the timer was running when we last saved, account for wall-clock drift
      if (running && Number.isFinite(saved.savedAt)) {
        const driftSec = Math.floor((now - saved.savedAt) / 1000)
        remaining = Math.max(0, remaining - driftSec)
      }
      return { remaining, running: running && remaining > 0, savedAt: now }
    }
  } catch { /* ignore */ }
  return { remaining: DEFAULT_MINUTES * 60, running: false, savedAt: Date.now() }
}

function save() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...state, savedAt: Date.now() }))
  } catch { /* ignore */ }
  listeners.forEach((fn) => fn())
}

function ensureTicker() {
  if (intervalId) return
  intervalId = setInterval(() => {
    if (!state.running) return
    state.remaining = Math.max(0, state.remaining - 1)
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
  save()
}

export function subscribe(fn) {
  listeners.add(fn)
  ensureTicker()
  return () => listeners.delete(fn)
}
