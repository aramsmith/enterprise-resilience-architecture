import { useEffect, useRef, useState } from 'react'
import { useSlides } from '@deckio/deck-engine'
import { getChapter, TRACKED_CHAPTERS } from '../lib/chapters.js'
import {
  isHidden,
  toggleHidden,
  subscribe as subscribeHidden,
  nextVisibleIndex,
} from '../lib/hiddenSlides.js'
import PresenterTimer from './PresenterTimer.jsx'
import styles from './SlideCounter.module.css'

export default function SlideCounter() {
  const { current, totalSlides, goTo } = useSlides()
  const ref = useRef(null)

  // Resolve this slide's index from its parent .slide element (set by engine)
  const myIndex = useMyIndex(ref)

  // Subscribe to hidden-set changes so the eye toggle stays in sync everywhere
  const [, forceTick] = useState(0)
  useEffect(() => subscribeHidden(() => forceTick((t) => t + 1)), [])

  // Auto-skip hidden slides on navigation. Only the SlideCounter on the
  // current/active slide acts, to avoid 21 components racing to call goTo.
  // We only skip when `current` actually changed — not when the user just
  // hid the slide they're on, and not when they directly URL-navigated to it.
  const prevCurrent = useRef(current)
  useEffect(() => {
    if (myIndex !== current) {
      prevCurrent.current = current
      return
    }
    const prev = prevCurrent.current
    prevCurrent.current = current
    // No real nav happened — user just toggled visibility, or this is the
    // initial mount on a directly-visited hidden slide. Don't auto-skip.
    if (current === prev) return
    if (!isHidden(current)) return
    const forwardDelta = (current - prev + totalSlides) % totalSlides
    const dir = forwardDelta <= totalSlides / 2 ? 1 : -1
    const next = nextVisibleIndex(current, dir, totalSlides)
    if (next !== current) {
      const id = requestAnimationFrame(() => goTo(next))
      return () => cancelAnimationFrame(id)
    }
  }, [current, myIndex, totalSlides, goTo])

  const currentChapter = getChapter(current)
  const hidden = myIndex != null ? isHidden(myIndex) : false

  return (
    <>
      <PresenterTimer />
      <div ref={ref} className={styles.metaBar} aria-hidden="true">
        <button
          type="button"
          className={`${styles.eyeBtn} ${hidden ? styles.eyeBtnHidden : ''}`}
          onClick={() => myIndex != null && toggleHidden(myIndex)}
          title={hidden ? 'Slide is hidden — click to show' : 'Hide this slide from the present flow'}
          aria-label={hidden ? 'Unhide slide' : 'Hide slide'}
        >
          {hidden ? <EyeOffIcon /> : <EyeIcon />}
        </button>

        <div className={styles.tracker}>
          {TRACKED_CHAPTERS.map((ch) => {
            const active = ch.id === currentChapter.id
            return (
              <span
                key={ch.id}
                className={`${styles.dot} ${active ? styles.dotActive : ''}`}
                style={active ? { '--dot-color': ch.accent } : undefined}
                title={ch.label}
              >
                <span className={styles.dotMark}>{ch.short}</span>
              </span>
            )
          })}
        </div>

        <div className={styles.counter}>
          <span className={styles.cur}>{current + 1}</span>
          <span className={styles.sep}>/</span>
          <span className={styles.tot}>{totalSlides}</span>
        </div>
      </div>

      {hidden && (
        <div className={styles.hiddenBadge} aria-hidden="true">
          <EyeOffIcon /> Hidden &middot; skipped during present
        </div>
      )}
    </>
  )
}

function useMyIndex(ref) {
  const [idx, setIdx] = useState(null)
  useEffect(() => {
    const root = ref.current?.closest?.('.slide')
    if (!root) return
    const v = Number(root.getAttribute('data-slide'))
    if (!Number.isNaN(v)) setIdx(v)
  }, [])
  return idx
}

function EyeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}
