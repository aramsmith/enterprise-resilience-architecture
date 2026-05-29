import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import Counter from '../components/Counter.jsx'
import styles from './WhyNowSlide.module.css'

const POINTS = [
  {
    id: 'threats',
    label: 'Threats converge',
    body: 'Ransomware, regulation, and geopolitics now hit the same Azure footprint at once.',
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

export default function WhyNowSlide({ index }) {
  return (
    <Slide index={index} className={styles.whyNow}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Editable as="p" id="whyNow.eyebrow" className={styles.eyebrow}>
          Why now
        </Editable>
        <Editable as="h2" id="whyNow.title" className={styles.title}>
          Why Resiliency matters
        </Editable>
        <p className={styles.subtitle}>
          <Editable as="span" id="whyNow.subtitleA" className={styles.subtitleA}>
            Disruption is inevitable.
          </Editable>{' '}
          <Editable as="span" id="whyNow.subtitleB" className={styles.subtitleB}>
            Resilience must be intentional.
          </Editable>
        </p>

        <div className={styles.stats} aria-label="Industry resilience stats">
          <div className={styles.stat}>
            <div className={styles.statValue}>
              <Counter index={index} to={59} duration={1600} delay={1000} suffix="%" />
            </div>
            <Editable as="p" id="whyNow.stat1.label" className={styles.statLabel}>
              of organizations hit by ransomware in 2024
            </Editable>
            <Editable as="p" id="whyNow.stat1.source" className={styles.statSource}>
              Sophos State of Ransomware 2024
            </Editable>
          </div>
          <div className={styles.statDivider} aria-hidden="true" />
          <div className={styles.stat}>
            <div className={styles.statValue}>
              <Counter index={index} to={4.88} decimals={2} duration={1800} delay={1200} prefix="$" suffix="M" />
            </div>
            <Editable as="p" id="whyNow.stat2.label" className={styles.statLabel}>
              average cost of a data breach
            </Editable>
            <Editable as="p" id="whyNow.stat2.source" className={styles.statSource}>
              IBM Cost of a Data Breach 2024
            </Editable>
          </div>
          <div className={styles.statDivider} aria-hidden="true" />
          <div className={styles.stat}>
            <div className={styles.statValue}>
              <Counter index={index} to={258} duration={1900} delay={1400} suffix=" days" />
            </div>
            <Editable as="p" id="whyNow.stat3.label" className={styles.statLabel}>
              average breach lifecycle, detect to contain
            </Editable>
            <Editable as="p" id="whyNow.stat3.source" className={styles.statSource}>
              IBM Cost of a Data Breach 2024
            </Editable>
          </div>
        </div>

        <EditableList
          id="whyNow.points"
          items={POINTS}
          keyOf={(p) => p.id}
          className={styles.points}
          itemClassName={styles.point}
        >
          {(p, i) => (
            <>
              <span className={styles.pointNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div className={styles.pointText}>
                <Editable as="span" id={`whyNow.points.${p.id}.label`} className={styles.pointLabel}>
                  {p.label}
                </Editable>
                <Editable as="span" id={`whyNow.points.${p.id}.body`} multiline className={styles.pointBody}>
                  {p.body}
                </Editable>
              </div>
            </>
          )}
        </EditableList>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="whyNow.footer">Enterprise Resilience · Why it matters</Editable>} />
    </Slide>
  )
}
