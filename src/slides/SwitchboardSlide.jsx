import { BottomBar, Slide, useSlides } from '@deckio/deck-engine'
import { useEffect, useState } from 'react'
import SlideCounter from '../components/SlideCounter.jsx'
import { SLIDE_REGISTRY } from '../lib/slideRegistry.js'
import { CHAPTERS, CHAPTER_ORDER } from '../lib/chapters.js'
import {
  isHidden,
  toggleHidden,
  clearAllHidden,
  resetHiddenToDefaults,
  subscribe as subscribeHidden,
  flagIntentionalNav,
} from '../lib/hiddenSlides.js'
import styles from './SwitchboardSlide.module.css'

const SWITCHBOARD_COLUMNS = [['intro', 'improve'], ['protect'], ['respond', 'outro'], ['recover']]

export default function SwitchboardSlide({ index }) {
  const { goTo, totalSlides } = useSlides()
  const [, force] = useState(0)
  useEffect(() => subscribeHidden(() => force((t) => t + 1)), [])

  const grouped = CHAPTER_ORDER.map((chId) => ({
    chapter: CHAPTERS[chId],
    slides: SLIDE_REGISTRY.filter((s) => s.chapter === chId && !s.tools),
  })).filter((g) => g.slides.length > 0)
  // Four fixed columns keep all chapters on one screen: the short chapters
  // share the first column, each main chapter gets its own.
  const columns = SWITCHBOARD_COLUMNS
    .map((ids) => grouped.filter((g) => ids.includes(g.chapter.id)))
    .filter((col) => col.length > 0)

  const presentableSlides = SLIDE_REGISTRY.filter((s) => !s.tools)
  const visibleSlides = presentableSlides.filter((s) => !isHidden(s.i))
  const hiddenCount = presentableSlides.length - visibleSlides.length
  const totalMin = visibleSlides.reduce((sum, s) => sum + (s.budgetMin || 0), 0)
  const budgetMin = 50
  const status = totalMin <= budgetMin ? 'ok' : totalMin <= budgetMin + 5 ? 'warn' : 'over'

  const jumpTo = (i) => {
    flagIntentionalNav(i)
    goTo(i)
  }

  const handleToggle = (i) => {
    // Pass totalSlides so the store can reject hiding the last visible slide
    const ok = toggleHidden(i, totalSlides)
    if (!ok) {
      // Brief UX feedback that the toggle was rejected
      // (Could surface as a toast later; for now the switch just stays on.)
      // eslint-disable-next-line no-console
      console.warn('Cannot hide the last visible slide. Unhide another first.')
    }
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
              <button
                type="button"
                className={styles.actionBtn}
                onClick={() => resetHiddenToDefaults()}
                title="Hide the (classic) variants again and show every current slide"
              >
                Defaults
              </button>
            </div>
          </div>
        </header>

        <div className={styles.chapterGroups}>
          {columns.map((col) => (
          <div key={col[0].chapter.id} className={styles.chapterColumn}>
          {col.map(({ chapter, slides }) => (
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
                        <span className={styles.tileTitle} title={s.title}>{s.title}</span>
                        <span className={styles.tileMeta}>
                          {s.divider ? 'divider · ' : ''}{s.classic ? 'classic · ' : ''}{formatMin(s.budgetMin || 0)}
                        </span>
                      </div>
                      <button
                        type="button"
                        className={`${styles.toggle} ${hidden ? styles.toggleOff : styles.toggleOn}`}
                        onClick={() => handleToggle(s.i)}
                        title={hidden ? 'Include in deck' : 'Skip in deck'}
                        role="switch"
                        aria-checked={!hidden}
                        aria-label={`${s.title}: ${hidden ? 'currently hidden' : 'currently visible'}`}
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
