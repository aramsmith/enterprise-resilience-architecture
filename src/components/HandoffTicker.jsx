import { useEffect, useState } from 'react'
import { useSlides } from '@deckio/deck-engine'
import styles from './HandoffTicker.module.css'

/**
 * HandoffTicker — counts how many median attacker hand-off windows have
 * passed while the host slide is showing. Resets when leaving the slide.
 *
 * Default: 22 seconds = median hand-off from initial access to a second
 * attacker group (Mandiant M-Trends 2026).
 */
export default function HandoffTicker({
  intervalSec = 22,
  label = 'Median hand-off from initial access to a second attacker group',
  unit = 'hand-off windows since you opened this slide',
  source = 'Source: Mandiant M-Trends 2026',
  slideIndex = 0,
}) {
  const { current } = useSlides()
  const isActive = current === slideIndex
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (!isActive) {
      setElapsed(0)
      return
    }
    const start = Date.now()
    const tick = () => setElapsed(Math.floor((Date.now() - start) / 1000))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [isActive])

  const count = Math.floor(elapsed / intervalSec)
  const windowProgress = (elapsed % intervalSec) / intervalSec
  const minutes = Math.floor(elapsed / 60)
  const seconds = elapsed % 60
  const timeStr = minutes > 0 ? `${minutes}m ${String(seconds).padStart(2, '0')}s` : `${seconds}s`

  return (
    <div className={styles.wrap}>
      <div className={styles.ticker} role="status" aria-live="off">
        <div className={styles.row}>
          <span className={styles.live}>
            <span className={styles.dot} />
            LIVE
          </span>
          <span className={styles.text}>{label}</span>
          <strong className={styles.interval}>{intervalSec} s</strong>
        </div>
        <div className={styles.row}>
          <span className={styles.countValue}>{count}</span>
          <span className={styles.countUnit}>{unit}</span>
          <span className={styles.elapsed}>({timeStr})</span>
        </div>
        <span
          className={styles.progress}
          style={{
            transform: `scaleX(${windowProgress})`,
            transition: windowProgress === 0 ? 'none' : undefined,
          }}
          aria-hidden="true"
        />
      </div>
      <span className={styles.source}>{source}</span>
    </div>
  )
}
