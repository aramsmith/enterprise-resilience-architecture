import { useEffect, useState } from 'react'
import {
  getTimerState,
  toggleTimer,
  resetTimer,
  subscribe,
} from '../lib/presenterTimer.js'
import styles from './PresenterTimer.module.css'

/**
 * PresenterTimer — 50-minute countdown.
 * Click ▶/⏸ to start/pause. Click ⟲ to reset to 50:00.
 * Colors shift as time runs low: amber under 10m, orange under 5m,
 * pink pulse under 1m, solid pink at 00:00.
 */
export default function PresenterTimer() {
  const [snap, setSnap] = useState(getTimerState())
  useEffect(() => subscribe(() => setSnap({ ...getTimerState() })), [])

  const { remaining, running } = snap
  const minutes = Math.floor(remaining / 60)
  const seconds = remaining % 60
  const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  const phase =
    remaining === 0 ? 'over' :
    remaining <= 60 ? 'critical' :
    remaining <= 300 ? 'low' :
    remaining <= 600 ? 'warn' :
    'plenty'

  return (
    <div
      className={`${styles.timer} ${styles[`phase_${phase}`]} ${running ? styles.running : ''}`}
      role="timer"
      aria-live="off"
      aria-label={`Presenter timer ${formatted}, ${running ? 'running' : 'paused'}`}
    >
      <button
        type="button"
        className={styles.toggleBtn}
        onClick={toggleTimer}
        title={running ? 'Pause' : remaining === 0 ? 'Restart (50 min)' : 'Start'}
        aria-label={running ? 'Pause timer' : 'Start timer'}
      >
        {running ? <PauseIcon /> : <PlayIcon />}
      </button>
      <span className={styles.time}>{formatted}</span>
      <button
        type="button"
        className={styles.resetBtn}
        onClick={() => resetTimer()}
        title="Reset to 50:00"
        aria-label="Reset timer"
      >
        <ResetIcon />
      </button>
    </div>
  )
}

function PlayIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
      <path d="M2 1 L9 5 L2 9 Z" />
    </svg>
  )
}
function PauseIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
      <rect x="2" y="1" width="2.4" height="8" rx="0.6" />
      <rect x="5.6" y="1" width="2.4" height="8" rx="0.6" />
    </svg>
  )
}
function ResetIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6 a3 3 0 1 0 1-2.2" />
      <polyline points="2 1.6 2 4 4.4 4" />
    </svg>
  )
}
