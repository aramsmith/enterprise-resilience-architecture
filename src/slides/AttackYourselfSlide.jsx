import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './AttackYourselfSlide.module.css'

const EXERCISES = [
  {
    id: 'self-test',
    cadence: 'Every week',
    title: 'Agentic self-test of your external surface',
    bullets: [
      { id: 'run', text: 'Point an AI red-team agent at your own internet-facing estate.' },
      { id: 'find', text: 'Find exposed endpoints, leaked secrets and old integrations first.' },
      { id: 'register', text: 'Each finding gets an owner and a fix date in the exposure register.' },
    ],
    note: 'WorkOS now regularly tests its internet-facing systems with ARTEX, a framework attackers also use.',
  },
  {
    id: 'drill',
    cadence: '02:00 · Sunday',
    title: 'Adversarial restore drill',
    bullets: [
      { id: 'assume', text: 'Assume corrupted snapshots and one compromised admin identity.' },
      { id: 'restore', text: 'Restore the MVC into a clean room from the isolated recovery plane.' },
      { id: 'verify', text: 'Verify it is clean before you reconnect anything.' },
    ],
    note: 'Why 02:00? 88% of ransomware payloads run outside business hours.',
  },
]

const CLOCKS = [
  { id: 'detect', step: '01', name: 'Detect', kpi: 'Time to detect', phase: 'Respond' },
  { id: 'isolate', step: '02', name: 'Isolate', kpi: 'Time to contain', phase: 'Respond' },
  { id: 'restore', step: '03', name: 'Restore', kpi: 'Time to restore the MVC', phase: 'Recover' },
  { id: 'verify', step: '04', name: 'Verify', kpi: 'Time to proven clean', phase: 'Recover' },
]

export default function AttackYourselfSlide({ index }) {
  return (
    <Slide index={index} className={styles.attackYourself}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.headText}>
          <Editable as="p" id="attackYourself.eyebrow" className={styles.eyebrow}>
            Respond · Rehearse against an adversary
          </Editable>
          <Editable as="h2" id="attackYourself.title" className={styles.title}>
            Attack yourself before someone else does
          </Editable>
          <p className={styles.lead}>
            <Editable as="span" id="attackYourself.leadA" className={styles.leadA}>
              Attackers already test you with agents.
            </Editable>{' '}
            <Editable as="span" id="attackYourself.leadB" className={styles.leadB}>
              Test yourself on a schedule, and time the result.
            </Editable>
          </p>
        </header>

        <EditableList
          id="attackYourself.exercises"
          items={EXERCISES}
          keyOf={(e) => e.id}
          className={styles.exercises}
          itemClassName={styles.exercise}
        >
          {(e) => (
            <>
              <div className={styles.exerciseHead}>
                <Editable as="span" id={`attackYourself.exercises.${e.id}.cadence`} className={styles.cadence}>
                  {e.cadence}
                </Editable>
                <Editable as="h3" id={`attackYourself.exercises.${e.id}.title`} className={styles.exerciseTitle}>
                  {e.title}
                </Editable>
              </div>
              <ul className={styles.bullets}>
                {e.bullets.map((b) => (
                  <li key={b.id} className={styles.bullet}>
                    <Editable as="span" id={`attackYourself.exercises.${e.id}.bullets.${b.id}`}>{b.text}</Editable>
                  </li>
                ))}
              </ul>
              <Editable as="p" id={`attackYourself.exercises.${e.id}.note`} className={styles.note}>
                {e.note}
              </Editable>
            </>
          )}
        </EditableList>

        <section className={styles.clocksPanel}>
          <div className={styles.clocksHead}>
            <Editable as="p" id="attackYourself.clocks.heading" className={styles.panelLabel}>
              Measure the four clocks in every drill
            </Editable>
            <Editable as="p" id="attackYourself.clocks.quote" className={styles.clocksQuote}>
              “Recovery time is not one number — it is four sequential clocks.” — CyberFortress
            </Editable>
          </div>
          <EditableList
            id="attackYourself.clocks"
            items={CLOCKS}
            keyOf={(c) => c.id}
            className={styles.clocks}
            itemClassName={styles.clock}
          >
            {(c) => (
              <>
                <div className={styles.clockTop}>
                  <span className={styles.clockStep} aria-hidden="true">{c.step}</span>
                  <Editable as="span" id={`attackYourself.clocks.${c.id}.name`} className={styles.clockName}>
                    {c.name}
                  </Editable>
                  <Editable
                    as="span"
                    id={`attackYourself.clocks.${c.id}.phase`}
                    className={`${styles.clockPhase} ${c.phase === 'Respond' ? styles.clockPhaseLit : ''}`}
                  >
                    {c.phase}
                  </Editable>
                </div>
                <Editable as="p" id={`attackYourself.clocks.${c.id}.kpi`} className={styles.clockKpi}>
                  {c.kpi}
                </Editable>
              </>
            )}
          </EditableList>
        </section>

        <Editable as="p" id="attackYourself.source" className={styles.source}>
          Sources: CyberFortress, “The 22-Second Window”; Sophos Active Adversary Report 2026; FBI advisory, 13 Nov 2026 (ARTEX); WorkOS security bulletin, 6 Nov 2026.
        </Editable>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="attackYourself.footer">Enterprise Resilience · Respond · Attack yourself</Editable>} />
    </Slide>
  )
}
