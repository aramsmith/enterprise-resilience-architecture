/**
 * SAMPLE CONTENT ONLY
 * This slide contains scaffolded placeholder copy.
 * Agents must not use it as factual project context until the user replaces it.
 */
import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import LiveTicker from '../components/LiveTicker.jsx'
import styles from './CoverSlide.module.css'

export default function CoverSlide({ index = 0 }) {
  return (
    <Slide index={index} className={styles.cover}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />
      <div className={`orb ${styles.orb3}`} />

      <div className="content-frame content-gutter">
        <div className={styles.content}>
          <Editable as="p" id="cover.eyebrow" className={styles.eyebrow}>Ignite Redelivery - Resiliency and Recovery</Editable>
          <h1>
            <Editable as="span" id="cover.titleBefore">Enterprise</Editable> <Editable as="span" id="cover.titleHighlight" className={styles.highlight}>Resilience</Editable>
          </h1>
          <Editable as="p" id="cover.subtitle" multiline className={styles.subtitle}>
            It matters now more than ever
          </Editable>

          <div className={styles.tickerWrap}>
            <LiveTicker slideIndex={index} />
          </div>

          <div className={styles.meta}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Presenter</span>
              <Editable as="span" id="cover.presenterName" className={styles.metaValue}>Aram Smith</Editable>
              <Editable as="span" id="cover.presenterRole" className={styles.metaRole}>Sr. Solution Architect Cloud and AI Platform · Microsoft</Editable>
            </div>
            <div className={styles.metaDivider} />
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Date</span>
              <Editable as="span" id="cover.date" className={styles.metaValue}>May 2026</Editable>
            </div>
          </div>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="cover.footer">Enterprise Resilience briefing</Editable>} />
    </Slide>
  )
}
