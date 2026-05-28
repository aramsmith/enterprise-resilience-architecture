import { useEffect, useState } from 'react'
import { useSlides } from '@deckio/deck-engine'
import styles from './LiveTicker.module.css'

/**
 * LiveTicker — a "live" attack counter that increments every N seconds
 * while the cover slide is showing. Resets when leaving the slide.
 *
 * Defaults: every 11 seconds = the often-cited ransomware-attack frequency.
 */
export default function LiveTicker({
  intervalSec = 11,
  label = 'A new ransomware attack hits a business',
  unit = 'attacks',
  slideIndex = 0,
}) {
  const { current } = useSlides()
  const isActive = current === slideIndex
  const [count, setCount] = useState(0)
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (!isActive) {
      setCount(0)
      setElapsed(0)
      return
    }
    const start = Date.now()
    const tick = () => {
      const e = Math.floor((Date.now() - start) / 1000)
      setElapsed(e)
      setCount(Math.floor(e / intervalSec))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [isActive, intervalSec])

  const minutes = Math.floor(elapsed / 60)
  const seconds = elapsed % 60
  const timeStr = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`

  return (
    <div className={styles.ticker} role="status" aria-live="polite">
      <span className={styles.live}>
        <span className={styles.dot} />
        LIVE
      </span>
      <span className={styles.text}>
        Every <strong>{intervalSec}s</strong> · {label}
      </span>
      <span className={styles.divider} />
      <span className={styles.count}>
        <span className={styles.countValue}>{count}</span>
        <span className={styles.countUnit}>{unit} since you opened this slide</span>
        <span className={styles.elapsed}>({timeStr})</span>
      </span>
    </div>
  )
}
