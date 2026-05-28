import { useEffect, useRef, useState } from 'react'
import { useSlides } from '@deckio/deck-engine'
import { getChapter, TRACKED_CHAPTERS } from '../lib/chapters.js'
import {
  isHidden,
  isToolSlide,
  toggleHidden,
  clearAllHidden,
  getHiddenIndices,
  getPresentableHiddenCount,
  subscribe as subscribeHidden,
  nextVisibleIndex,
  flagIntentionalNav,
  consumeIntentionalNav,
} from '../lib/hiddenSlides.js'
import PresenterTimer from './PresenterTimer.jsx'
import styles from './SlideCounter.module.css'

export default function SlideCounter() {
  const { current, totalSlides, goTo } = useSlides()
  const ref = useRef(null)

  const myIndex = useMyIndex(ref)

  const [, forceTick] = useState(0)
  useEffect(() => subscribeHidden(() => forceTick((t) => t + 1)), [])

  // Auto-skip hidden slides when the user lands on one. Two cases handled:
  //
  //   1. Real navigation (arrow keys, programmatic goTo): current changed
  //      from prev. If new current is hidden and not intentional, skip.
  //
  //   2. Initial mount on a hidden slide (engine restored current from
  //      sessionStorage, or user opened ?slide=N pointing to a hidden one):
  //      current === prev on the first effect run. Previously we suppressed
  //      this case to allow direct-URL navigation to a hidden slide. Now we
  //      ALSO skip on initial mount unless the URL explicitly opted in via
  //      ?showHidden=1, so a refresh on the hidden switchboard doesn't show
  //      the audience the dashboard at the start of the talk.
  const prevCurrent = useRef(current)
  const isFirstRun = useRef(true)
  useEffect(() => {
    if (myIndex !== current) {
      prevCurrent.current = current
      isFirstRun.current = false
      return
    }
    const prev = prevCurrent.current
    const firstRun = isFirstRun.current
    prevCurrent.current = current
    isFirstRun.current = false

    // Intentional navigation targets this exact index — let it land.
    if (consumeIntentionalNav(current)) return
    if (!isHidden(current)) return

    // Suppress auto-skip only when the URL explicitly opts in to show
    // hidden slides (useful for debugging / authoring directly).
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      if (params.has('showHidden')) return
    }

    // Pick a direction:
    //   - Real nav: based on prev→current delta.
    //   - First run (no prev): default forward, which jumps to the next
    //     visible slide and (with wrap-around) typically the cover.
    let dir = 1
    if (!firstRun && current !== prev) {
      const forwardDelta = (current - prev + totalSlides) % totalSlides
      dir = forwardDelta <= totalSlides / 2 ? 1 : -1
    }
    const next = nextVisibleIndex(current, dir, totalSlides)
    if (next !== current) {
      const id = requestAnimationFrame(() => goTo(next))
      return () => cancelAnimationFrame(id)
    }
  }, [current, myIndex, totalSlides, goTo])

  const currentChapter = getChapter(current)
  const hidden = myIndex != null ? isHidden(myIndex) : false
  const hiddenIndices = [...getHiddenIndices()].sort((a, b) => a - b)
  // Exclude tool slides (switchboard) from the user-visible hidden count
  // so the bar and the switchboard summary stay in sync.
  const hiddenCount = getPresentableHiddenCount()
  const presentableHidden = hiddenIndices.filter((i) => !isToolSlide(i))

  const isSwitchboard = myIndex === totalSlides - 1

  const goToNextHidden = (e) => {
    if (e.shiftKey) {
      clearAllHidden()
      return
    }
    if (presentableHidden.length === 0) return
    const next = presentableHidden.find((i) => i > current) ?? presentableHidden[0]
    flagIntentionalNav(next)
    goTo(next)
  }

  const openSwitchboard = () => {
    const target = totalSlides - 1
    if (current === target) return // already there — don't leak the flag
    flagIntentionalNav(target)
    goTo(target)
  }

  return (
    <>
      <PresenterTimer />
      <div ref={ref} className={styles.metaBar}>
        {isSwitchboard && (
          <button
            type="button"
            className={`${styles.eyeBtn} ${hidden ? styles.eyeBtnHidden : ''}`}
            onClick={() => myIndex != null && toggleHidden(myIndex, totalSlides)}
            title={hidden ? 'Slide is hidden — click to show' : 'Hide this slide from the present flow'}
            aria-label={hidden ? 'Unhide slide' : 'Hide slide'}
          >
            {hidden ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}

        <button
          type="button"
          className={styles.boardBtn}
          onClick={openSwitchboard}
          title="Open switchboard (toggle slides on/off)"
          aria-label="Open switchboard"
        >
          <BoardIcon />
        </button>

        {isSwitchboard && hiddenCount > 0 && (
          <button
            type="button"
            className={styles.hiddenChip}
            onClick={goToNextHidden}
            title={`${hiddenCount} hidden · click to jump to one and unhide · shift+click to unhide all`}
            aria-label={`${hiddenCount} hidden slides; click to navigate to one`}
          >
            <EyeOffIcon />
            <span className={styles.hiddenChipCount}>{hiddenCount}</span>
          </button>
        )}

        <div className={styles.tracker} aria-hidden="true">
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

        <div className={styles.counter} aria-label={`Slide ${current + 1} of ${totalSlides}`}>
          <span className={styles.cur}>{current + 1}</span>
          <span className={styles.sep} aria-hidden="true">/</span>
          <span className={styles.tot}>{totalSlides}</span>
        </div>
      </div>

      {hidden && (
        <div className={styles.hiddenBadge}>
          <span aria-hidden="true"><EyeOffIcon /></span>
          <span>Hidden &middot; skipped during present &middot; visit the switchboard to unhide</span>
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
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}

function BoardIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}
