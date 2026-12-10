import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import HandoffTicker from '../components/HandoffTicker.jsx'
import styles from './CoverSlide.module.css'

export default function CoverV2Slide({ index }) {
  return (
    <Slide index={index} className={styles.cover}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />
      <div className={`orb ${styles.orb3}`} />

      <div className="content-frame content-gutter">
        <div className={styles.content}>
          <Editable as="p" id="coverV2.eyebrow" className={styles.eyebrow}>Ignite Redelivery - Resiliency and Recovery</Editable>
          <h1>
            <Editable as="span" id="coverV2.titleBefore">Enterprise</Editable> <Editable as="span" id="coverV2.titleHighlight" className={styles.highlight}>Resilience</Editable>
          </h1>
          <Editable as="p" id="coverV2.subtitle" multiline className={styles.subtitle}>
            It matters now more than ever
          </Editable>

          <div className={styles.tickerWrap}>
            <HandoffTicker
              slideIndex={index}
              intervalSec={22}
              label={<Editable as="span" id="coverV2.ticker.label">Median hand-off from initial access to a second attacker group</Editable>}
              unit={<Editable as="span" id="coverV2.ticker.unit">hand-off windows since you opened this slide</Editable>}
              source={<Editable as="span" id="coverV2.ticker.source">Source: Mandiant M-Trends 2026</Editable>}
            />
          </div>

          <div className={styles.meta}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Presenter</span>
              <Editable as="span" id="coverV2.presenterName" className={styles.metaValue}>Aram Smith</Editable>
              <Editable as="span" id="coverV2.presenterRole" className={styles.metaRole}>Sr. Solution Architect Cloud and AI Platform · Microsoft</Editable>
            </div>
            <div className={styles.metaDivider} />
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Date</span>
              <Editable as="span" id="coverV2.date" className={styles.metaValue}>December 2026</Editable>
            </div>
          </div>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="coverV2.footer">Enterprise Resilience briefing</Editable>} />
    </Slide>
  )
}
