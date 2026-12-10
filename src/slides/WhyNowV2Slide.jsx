import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import Counter from '../components/Counter.jsx'
import styles from './WhyNowSlide.module.css'
import v2 from './WhyNowV2Slide.module.css'

const STATS = [
  {
    id: 'handoff',
    counter: { to: 22, suffix: ' s', duration: 1400, delay: 900 },
    label: 'median hand-off from initial access to a second attacker group',
    source: 'Mandiant M-Trends 2026',
  },
  {
    id: 'breakout',
    counter: { to: 29, suffix: ' min', duration: 1600, delay: 1050 },
    label: 'average eCrime breakout time — the fastest was 27 seconds',
    source: 'CrowdStrike Global Threat Report 2026',
  },
  {
    id: 'identity',
    counter: { to: 67, suffix: '%', duration: 1700, delay: 1200 },
    label: 'of incidents had their root cause in identity',
    source: 'Sophos Active Adversary Report 2026',
  },
  {
    id: 'backups',
    counter: { to: 89, suffix: '%', duration: 1800, delay: 1350 },
    label: 'of ransomware victims had their backup repositories targeted',
    source: 'Veeam 2025',
  },
]

const POINTS = [
  {
    id: 'threats',
    label: 'Threats speed up',
    body: 'Ransomware, identity attacks and AI tooling hit the same Azure footprint, faster than people react.',
  },
  {
    id: 'mvc',
    label: 'MVC is the goal',
    body: 'Keep the business running as a Minimum Viable Company when the worst happens.',
  },
  {
    id: 'survival',
    label: 'Survival, not IT',
    body: 'Sustaining critical functions is operational, financial, and strategic — owned by the business.',
  },
]

export default function WhyNowV2Slide({ index }) {
  return (
    <Slide index={index} className={styles.whyNow}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} ${v2.body} content-frame content-gutter`}>
        <Editable as="p" id="whyNowV2.eyebrow" className={styles.eyebrow}>
          Why now
        </Editable>
        <Editable as="h2" id="whyNowV2.title" className={styles.title}>
          Why Resiliency matters
        </Editable>
        <p className={styles.subtitle}>
          <Editable as="span" id="whyNowV2.subtitleA" className={styles.subtitleA}>
            Attackers now move in seconds.
          </Editable>{' '}
          <Editable as="span" id="whyNowV2.subtitleB" className={styles.subtitleB}>
            Resilience must be intentional.
          </Editable>
        </p>

        <EditableList
          id="whyNowV2.stats"
          items={STATS}
          keyOf={(s) => s.id}
          className={`${styles.stats} ${v2.stats}`}
          itemClassName={`${styles.stat} ${v2.stat}`}
        >
          {(s) => (
            <>
              <div className={styles.statValue}>
                <Counter index={index} {...s.counter} />
              </div>
              <Editable as="p" id={`whyNowV2.stats.${s.id}.label`} multiline className={`${styles.statLabel} ${v2.statLabel}`}>
                {s.label}
              </Editable>
              <Editable as="p" id={`whyNowV2.stats.${s.id}.source`} className={styles.statSource}>
                {s.source}
              </Editable>
            </>
          )}
        </EditableList>

        <EditableList
          id="whyNowV2.points"
          items={POINTS}
          keyOf={(p) => p.id}
          className={`${styles.points} ${v2.points}`}
          itemClassName={`${styles.point} ${v2.point}`}
        >
          {(p, i) => (
            <>
              <span className={styles.pointNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div className={styles.pointText}>
                <Editable as="span" id={`whyNowV2.points.${p.id}.label`} className={styles.pointLabel}>
                  {p.label}
                </Editable>
                <Editable as="span" id={`whyNowV2.points.${p.id}.body`} multiline className={styles.pointBody}>
                  {p.body}
                </Editable>
              </div>
            </>
          )}
        </EditableList>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="whyNowV2.footer">Enterprise Resilience · Why it matters</Editable>} />
    </Slide>
  )
}
