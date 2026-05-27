import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './MirpSlide.module.css'

const OBJECTIVES = [
  {
    id: 'rto',
    acronym: 'RTO',
    expansion: 'Recovery Time Objective',
    definition: 'How fast must we be back?',
    units: 'Minutes–hours',
  },
  {
    id: 'rpo',
    acronym: 'RPO',
    expansion: 'Recovery Point Objective',
    definition: 'How much data can we afford to lose?',
    units: 'Seconds–hours',
  },
  {
    id: 'mtpd',
    acronym: 'MTPD',
    expansion: 'Maximum Tolerable Period of Disruption',
    definition: 'Business limit before unacceptable impact.',
    units: 'Hours–days',
  },
  {
    id: 'mao',
    acronym: 'MAO',
    expansion: 'Maximum Acceptable Outage',
    definition: 'Often used interchangeably with MTPD.',
    units: 'Synonym / business limit',
  },
]

const STEPS = [
  {
    id: 'trigger',
    number: '01',
    label: 'Trigger criteria & declaration',
    description: 'Pre-agreed thresholds for when to declare a major incident and activate the plan.',
  },
  {
    id: 'command',
    number: '02',
    label: 'Command structure & comms',
    description: 'Roles, decision rights, and comms cadence for execs, regulators, and customers.',
  },
  {
    id: 'sequence',
    number: '03',
    label: 'Recovery sequence (MVC tier first)',
    description: 'Restore the MVC tier first, then expand outward following service dependencies.',
  },
  {
    id: 'validation',
    number: '04',
    label: 'Restore validation & integrity checks',
    description: 'Prove restored systems are clean, consistent, and safe before bringing them online.',
  },
  {
    id: 'reentry',
    number: '05',
    label: 'Reentry / steady-state criteria',
    description: 'Conditions that confirm the incident is closed and normal operations have resumed.',
  },
]

export default function MirpSlide({ index }) {
  return (
    <Slide index={index} className={styles.mirp}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Editable as="p" id="mirp.eyebrow" className={styles.eyebrow}>
          Enterprise recovery objectives
        </Editable>
        <Editable as="h2" id="mirp.title" className={styles.title}>
          Recovery objectives are business decisions
        </Editable>
        <Editable as="p" id="mirp.lead" multiline className={styles.lead}>
          The Major Incident Recovery Plan makes those decisions executable across teams, dependencies, and validation gates.
        </Editable>

        <EditableList
          id="mirp.objectives"
          items={OBJECTIVES}
          keyOf={(i) => i.id}
          className={styles.objectives}
          itemClassName={styles.objectiveCard}
        >
          {(objective) => (
            <>
              <Editable as="span" id={`mirp.objectives.${objective.id}.acronym`} className={styles.acronym}>
                {objective.acronym}
              </Editable>
              <Editable as="span" id={`mirp.objectives.${objective.id}.expansion`} className={styles.expansion}>
                {objective.expansion}
              </Editable>
              <Editable as="p" id={`mirp.objectives.${objective.id}.definition`} className={styles.definition}>
                {objective.definition}
              </Editable>
              <Editable as="span" id={`mirp.objectives.${objective.id}.units`} className={styles.units}>
                {objective.units}
              </Editable>
            </>
          )}
        </EditableList>

        <div className={styles.mirpSection}>
          <Editable as="p" id="mirp.steps.heading" className={styles.sectionLabel}>
            MIRP key components
          </Editable>
          <EditableList
            id="mirp.steps"
            items={STEPS}
            keyOf={(i) => i.id}
            className={styles.steps}
            itemClassName={styles.stepCard}
          >
            {(step) => (
              <>
                <Editable as="span" id={`mirp.steps.${step.id}.number`} className={styles.stepNumber}>
                  {step.number}
                </Editable>
                <Editable as="p" id={`mirp.steps.${step.id}.label`} className={styles.stepLabel}>
                  {step.label}
                </Editable>
                <Editable as="p" id={`mirp.steps.${step.id}.description`} multiline className={styles.stepDescription}>
                  {step.description}
                </Editable>
              </>
            )}
          </EditableList>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="mirp.footer">MIRP turns abstract objectives into actionable plans.</Editable>} />
    </Slide>
  )
}
