import { BottomBar, Slide, useSlides } from '@deckio/deck-engine'
import { useEffect, useState } from 'react'
import SlideCounter from '../components/SlideCounter.jsx'
import { SLIDE_REGISTRY } from '../lib/slideRegistry.js'
import { CHAPTERS } from '../lib/chapters.js'
import {
  isHidden,
  toggleHidden,
  clearAllHidden,
  subscribe as subscribeHidden,
  flagIntentionalNav,
} from '../lib/hiddenSlides.js'
import styles from './SwitchboardSlide.module.css'

const CHAPTER_ORDER = ['intro', 'protect', 'recover', 'improve', 'outro']

export default function SwitchboardSlide({ index }) {
  const { goTo } = useSlides()
  const [, force] = useState(0)
  useEffect(() => subscribeHidden(() => force((t) => t + 1)), [])

  // Group slides by chapter, but skip the switchboard itself
  const grouped = CHAPTER_ORDER.map((chId) => ({
    chapter: CHAPTERS[chId],
    slides: SLIDE_REGISTRY.filter((s) => s.chapter === chId && !s.tools),
  })).filter((g) => g.slides.length > 0)

  const presentableSlides = SLIDE_REGISTRY.filter((s) => !s.tools)
  const visibleSlides = presentableSlides.filter((s) => !isHidden(s.i))
  const hiddenCount = presentableSlides.length - visibleSlides.length
  const totalMin = visibleSlides.reduce((sum, s) => sum + (s.budgetMin || 0), 0)
  const budgetMin = 50
  const status = totalMin <= budgetMin ? 'ok' : totalMin <= budgetMin + 5 ? 'warn' : 'over'

  const jumpTo = (i) => {
    if (isHidden(i)) flagIntentionalNav()
    goTo(i)
  }

  return (
    <Slide index={index} className={styles.switchboard}>
      <div className="accent-bar" />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headLeft}>
            <p className={styles.eyebrow}>Presenter switchboard</p>
            <h2 className={styles.title}>
              Build today&rsquo;s deck
            </h2>
            <p className={styles.lead}>
              Toggle slides on or off for this session. Hidden slides are skipped during arrow-key navigation.
              Click <strong>Go</strong> to jump to any slide; use the chip in the bottom bar to come back here.
            </p>
          </div>

          <div className={styles.summary}>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Visible</span>
              <span className={styles.summaryValueAccent}>{visibleSlides.length}</span>
              <span className={styles.summarySep}>/</span>
              <span className={styles.summaryValueMuted}>{presentableSlides.length}</span>
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>Hidden</span>
              <span className={`${styles.summaryValuePink} ${hiddenCount > 0 ? styles.pulseDot : ''}`}>{hiddenCount}</span>
            </div>
            <div className={`${styles.summaryItem} ${styles[`time_${status}`]}`}>
              <span className={styles.summaryLabel}>Estimated</span>
              <span className={styles.summaryTime}>{formatMin(totalMin)}</span>
              <span className={styles.summarySep}>/</span>
              <span className={styles.summaryValueMuted}>{formatMin(budgetMin)}</span>
            </div>
            <div className={styles.actions}>
              <button type="button" className={styles.actionBtn} onClick={() => clearAllHidden()}>
                Show all
              </button>
            </div>
          </div>
        </header>

        <div className={styles.chapterGroups}>
          {grouped.map(({ chapter, slides }) => (
            <section key={chapter.id} className={`${styles.chapterGroup} ${styles[`group_${chapter.id}`]}`}>
              <header className={styles.groupHeader}>
                <span className={styles.groupBadge} style={chapter.accent ? { '--ch': chapter.accent } : undefined}>
                  {chapter.short}
                </span>
                <span className={styles.groupLabel}>{chapter.label}</span>
                <span className={styles.groupCount}>
                  {slides.filter((s) => !isHidden(s.i)).length}/{slides.length}
                </span>
              </header>
              <ul className={styles.tileList}>
                {slides.map((s) => {
                  const hidden = isHidden(s.i)
                  return (
                    <li key={s.i} className={`${styles.tile} ${hidden ? styles.tileHidden : ''}`}>
                      <span className={styles.tileNumber}>{String(s.i + 1).padStart(2, '0')}</span>
                      <div className={styles.tileMain}>
                        <span className={styles.tileTitle}>{s.title}</span>
                        <span className={styles.tileMeta}>
                          {s.divider ? 'divider · ' : ''}{formatMin(s.budgetMin || 0)}
                        </span>
                      </div>
                      <button
                        type="button"
                        className={`${styles.toggle} ${hidden ? styles.toggleOff : styles.toggleOn}`}
                        onClick={() => toggleHidden(s.i)}
                        title={hidden ? 'Include in deck' : 'Skip in deck'}
                        aria-label={hidden ? 'Include slide' : 'Skip slide'}
                      >
                        <span className={styles.toggleTrack}>
                          <span className={styles.toggleKnob} />
                        </span>
                      </button>
                      <button
                        type="button"
                        className={styles.goBtn}
                        onClick={() => jumpTo(s.i)}
                        title={`Jump to slide ${s.i + 1}`}
                        aria-label={`Go to slide ${s.i + 1}`}
                      >
                        Go →
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <SlideCounter />
      <BottomBar text="Enterprise Resilience · Switchboard" />
    </Slide>
  )
}

function formatMin(m) {
  if (m === 0) return '—'
  if (m < 1) return `${Math.round(m * 60)}s`
  if (Number.isInteger(m)) return `${m} min`
  return `${m.toFixed(1)} min`
}
