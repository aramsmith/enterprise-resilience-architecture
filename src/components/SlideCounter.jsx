import { useEffect, useRef } from 'react'
import { useSlides } from '@deckio/deck-engine'
import { getChapter, getChapterClass, TRACKED_CHAPTERS } from '../lib/chapters.js'
import styles from './SlideCounter.module.css'

export default function SlideCounter() {
  const { current, totalSlides } = useSlides()
  const ref = useRef(null)

  // Apply chapter class to the parent slide DOM (works for ALL slides since
  // every slide includes <SlideCounter />). Each chapter remaps --accent
  // so existing slide CSS automatically picks up the chapter color.
  useEffect(() => {
    const root = ref.current?.closest('.slide')
    if (!root) return
    const idx = Number(root.getAttribute('data-slide'))
    if (Number.isNaN(idx)) return
    const cls = getChapterClass(idx)
    root.classList.add(cls)
    return () => root.classList.remove(cls)
  }, [])

  const myIdx = getMyIndex(ref)
  const currentChapter = getChapter(current)

  return (
    <div ref={ref} className={styles.metaBar} aria-hidden="true">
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
  )
}

// SSR/initial-render safe accessor; not currently used but kept for future.
function getMyIndex(ref) {
  const root = ref.current?.closest?.('.slide')
  if (!root) return null
  const v = Number(root.getAttribute('data-slide'))
  return Number.isNaN(v) ? null : v
}
