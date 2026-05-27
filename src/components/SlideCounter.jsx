import { useSlides } from '@deckio/deck-engine'
import styles from './SlideCounter.module.css'

export default function SlideCounter() {
  const { current, totalSlides } = useSlides()
  return (
    <div className={styles.counter} aria-hidden="true">
      <span className={styles.cur}>{current + 1}</span>
      <span className={styles.sep}>/</span>
      <span className={styles.tot}>{totalSlides}</span>
    </div>
  )
}
