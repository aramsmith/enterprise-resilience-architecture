import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './PillarsSlide.module.css'

const GOVERN = {
  id: 'govern',
  label: 'Govern & quantify',
  body: 'Define what must survive. Set RTO, RPO, and MVC tiers. Name owners. Get exec sign-off on risk appetite.',
}

const LIFECYCLE = [
  {
    id: 'prevent',
    label: 'Prevent',
    body: 'Reduce blast radius.',
    practices: 'Hardening · Segmentation · Least privilege · Immutable infra',
  },
  {
    id: 'detect',
    label: 'Detect',
    body: 'See it early.',
    practices: 'Telemetry · Anomaly detection · Identity risk · Integrity monitoring',
  },
  {
    id: 'withstand',
    label: 'Withstand',
    body: 'Keep running through impact.',
    practices: 'HA · Multi-region · Graceful degradation · Isolation',
  },
  {
    id: 'recover',
    label: 'Recover',
    body: 'Restore deliberately.',
    practices: 'Immutable backups · Clean room · IR runbooks · Learn & improve',
  },
]

export default function PillarsSlide({ index }) {
  return (
    <Slide index={index} className={styles.pillars}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Editable as="p" id="pillars.eyebrow" className={styles.eyebrow}>
          Pillars of resilience & recovery
        </Editable>
        <Editable as="h2" id="pillars.title" className={styles.title}>
          Five pillars across the resilience lifecycle
        </Editable>
        <p className={styles.lead}>
          <Editable as="span" id="pillars.leadA" className={styles.leadA}>
            Govern wraps the lifecycle. Prevent, Detect, Withstand, and Recover run continuously.
          </Editable>{' '}
          <Editable as="span" id="pillars.leadB" className={styles.leadB}>
            Each architecture choice must strengthen one without weakening another.
          </Editable>
        </p>

        <div className={styles.govern}>
          <Editable as="span" id={`pillars.${GOVERN.id}.label`} className={styles.governLabel}>
            {GOVERN.label}
          </Editable>
          <Editable as="p" id={`pillars.${GOVERN.id}.body`} multiline className={styles.governBody}>
            {GOVERN.body}
          </Editable>
        </div>

        <EditableList
          id="pillars.lifecycle"
          items={LIFECYCLE}
          keyOf={(p) => p.id}
          className={styles.cards}
          itemClassName={styles.card}
        >
          {(p, i) => (
            <>
              <span className={styles.cardIndex}>0{i + 2}</span>
              <Editable as="span" id={`pillars.${p.id}.label`} className={styles.cardLabel}>
                {p.label}
              </Editable>
              <Editable as="p" id={`pillars.${p.id}.body`} multiline className={styles.cardBody}>
                {p.body}
              </Editable>
              <div className={styles.cardPracticesBlock}>
                <span className={styles.cardPracticesLabel} aria-hidden="true">Key practices</span>
                <Editable as="p" id={`pillars.${p.id}.practices`} multiline className={styles.cardPractices}>
                  {p.practices}
                </Editable>
              </div>
            </>
          )}
        </EditableList>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="pillars.footer">Enterprise Resilience · Pillars</Editable>} />
    </Slide>
  )
}
