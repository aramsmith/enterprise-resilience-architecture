import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './PillarsSlide.module.css'

const GOVERN = {
  id: 'govern',
  label: 'Govern & quantify',
  bullets: [
    { id: 'survive', text: 'Define what must survive' },
    { id: 'targets', text: 'Set RTO, RPO, and MVC tiers' },
    { id: 'owners',  text: 'Name owners' },
    { id: 'signoff', text: 'Get exec sign-off on risk appetite' },
  ],
}

const LIFECYCLE = [
  {
    id: 'prevent',
    label: 'Prevent',
    body: 'Reduce blast radius.',
    practices: [
      { id: 'p1', text: 'Hardening' },
      { id: 'p2', text: 'Segmentation' },
      { id: 'p3', text: 'Least privilege' },
      { id: 'p4', text: 'Immutable infra' },
    ],
  },
  {
    id: 'detect',
    label: 'Detect',
    body: 'See it early.',
    practices: [
      { id: 'p1', text: 'Telemetry' },
      { id: 'p2', text: 'Anomaly detection' },
      { id: 'p3', text: 'Identity risk' },
      { id: 'p4', text: 'Integrity monitoring' },
    ],
  },
  {
    id: 'withstand',
    label: 'Withstand',
    body: 'Keep running through impact.',
    practices: [
      { id: 'p1', text: 'HA' },
      { id: 'p2', text: 'Multi-region' },
      { id: 'p3', text: 'Graceful degradation' },
      { id: 'p4', text: 'Isolation' },
    ],
  },
  {
    id: 'recover',
    label: 'Recover',
    body: 'Restore deliberately.',
    practices: [
      { id: 'p1', text: 'Immutable backups' },
      { id: 'p2', text: 'Clean room' },
      { id: 'p3', text: 'IR runbooks' },
      { id: 'p4', text: 'Learn & improve' },
    ],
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
          <ul className={styles.governBullets}>
            {GOVERN.bullets.map((b) => (
              <li key={b.id} className={styles.governBullet}>
                <Editable as="span" id={`pillars.${GOVERN.id}.bullets.${b.id}`}>
                  {b.text}
                </Editable>
              </li>
            ))}
          </ul>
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
                <ul className={styles.cardPractices}>
                  {p.practices.map((b) => (
                    <li key={b.id} className={styles.cardPractice}>
                      <Editable as="span" id={`pillars.${p.id}.practices.${b.id}`}>
                        {b.text}
                      </Editable>
                    </li>
                  ))}
                </ul>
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
