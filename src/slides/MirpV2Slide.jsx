import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './MirpSlide.module.css'
import v2 from './MirpV2Slide.module.css'

const CLOCKS = [
  {
    id: 'detect',
    number: '01',
    label: 'Detect',
    kpi: 'Time-to-detect',
    description: 'First malicious action to a confirmed, triaged alert.',
  },
  {
    id: 'isolate',
    number: '02',
    label: 'Isolate',
    kpi: 'Time-to-contain',
    description: 'Alert to attacker cut off: accounts, sessions, hosts, segments.',
  },
  {
    id: 'restore',
    number: '03',
    label: 'Restore',
    kpi: 'Restore time',
    description: 'Rebuild the MVC tier first from clean, immutable copies.',
  },
  {
    id: 'verify',
    number: '04',
    label: 'Verify',
    kpi: 'Verify time',
    description: 'Prove restored systems are clean and consistent before reconnect.',
  },
]

const OBJECTIVES = [
  {
    id: 'ttd',
    acronym: 'TTD',
    expansion: 'Time to Detect',
    definition: 'How fast do we see it?',
    units: 'Minutes',
    isNew: true,
  },
  {
    id: 'ttc',
    acronym: 'TTC',
    expansion: 'Time to Contain',
    definition: 'How fast do we cut it off?',
    units: 'Minutes',
    isNew: true,
  },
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
    expansion: 'Max Tolerable Period of Disruption',
    definition: 'Business limit before unacceptable impact.',
    units: 'Hours–days · aka MAO',
  },
]

const TIERS = [
  { id: 't1', tier: 'Tier 1', text: 'Autonomous' },
  { id: 't2', tier: 'Tier 2', text: 'Notify and veto' },
  { id: 't3', tier: 'Tier 3', text: 'Named human approver' },
]

export default function MirpV2Slide({ index }) {
  return (
    <Slide index={index} className={styles.mirp}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} ${v2.body} content-frame content-gutter`}>
        <Editable as="p" id="mirpV2.eyebrow" className={styles.eyebrow}>
          Enterprise recovery objectives
        </Editable>
        <Editable as="h2" id="mirpV2.title" className={styles.title}>
          Recovery time is four clocks, not one number
        </Editable>
        <Editable as="p" id="mirpV2.lead" multiline className={`${styles.lead} ${v2.lead}`}>
          The Major Incident Recovery Plan (MIRP) gives each clock a target, an owner and a measurement.
        </Editable>

        <div className={v2.clockSection}>
          <EditableList
            id="mirpV2.clocks"
            items={CLOCKS}
            keyOf={(c) => c.id}
            className={v2.clocks}
            itemClassName={v2.clock}
          >
            {(c) => (
              <>
                <div className={v2.clockHead}>
                  <span className={v2.clockNumber} aria-hidden="true">{c.number}</span>
                  <Editable as="span" id={`mirpV2.clocks.${c.id}.label`} className={v2.clockLabel}>
                    {c.label}
                  </Editable>
                </div>
                <Editable as="span" id={`mirpV2.clocks.${c.id}.kpi`} className={v2.clockKpi}>
                  {c.kpi}
                </Editable>
                <Editable as="p" id={`mirpV2.clocks.${c.id}.description`} multiline className={v2.clockDescription}>
                  {c.description}
                </Editable>
              </>
            )}
          </EditableList>
          <div className={v2.sumBar}>
            <Editable as="span" id="mirpV2.sum.formula" className={v2.sumFormula}>
              Recovery time the business feels = detect + isolate + restore + verify
            </Editable>
            <Editable as="span" id="mirpV2.sum.quote" className={v2.sumQuote}>
              “Recovery time is not one number — it is four sequential clocks.” — CyberFortress
            </Editable>
          </div>
        </div>

        <EditableList
          id="mirpV2.objectives"
          items={OBJECTIVES}
          keyOf={(i) => i.id}
          className={`${styles.objectives} ${v2.objectives}`}
          itemClassName={`${styles.objectiveCard} ${v2.objectiveCard}`}
        >
          {(objective) => (
            <>
              <div className={v2.acronymRow}>
                <Editable as="span" id={`mirpV2.objectives.${objective.id}.acronym`} className={`${styles.acronym} ${v2.acronym}`}>
                  {objective.acronym}
                </Editable>
                {objective.isNew && <span className={v2.newBadge}>New KPI</span>}
              </div>
              <Editable as="span" id={`mirpV2.objectives.${objective.id}.expansion`} className={`${styles.expansion} ${v2.expansion}`}>
                {objective.expansion}
              </Editable>
              <Editable as="p" id={`mirpV2.objectives.${objective.id}.definition`} className={`${styles.definition} ${v2.definition}`}>
                {objective.definition}
              </Editable>
              <Editable as="span" id={`mirpV2.objectives.${objective.id}.units`} className={styles.units}>
                {objective.units}
              </Editable>
            </>
          )}
        </EditableList>

        <div className={v2.decision}>
          <div className={v2.decisionText}>
            <Editable as="span" id="mirpV2.decision.label" className={v2.decisionLabel}>
              Decision rights for automated containment
            </Editable>
            <Editable as="p" id="mirpV2.decision.text" multiline className={v2.decisionBody}>
              The MIRP names who, or what, may contain which asset — approved in advance, so no one waits for a meeting.
            </Editable>
          </div>
          <EditableList
            id="mirpV2.decision.tiers"
            items={TIERS}
            keyOf={(t) => t.id}
            className={v2.tiers}
            itemClassName={v2.tierChip}
          >
            {(t) => (
              <>
                <Editable as="span" id={`mirpV2.decision.tiers.${t.id}.tier`} className={v2.tierName}>
                  {t.tier}
                </Editable>
                <Editable as="span" id={`mirpV2.decision.tiers.${t.id}.text`} className={v2.tierText}>
                  {t.text}
                </Editable>
              </>
            )}
          </EditableList>
          <Editable as="span" id="mirpV2.decision.ref" className={v2.decisionRef}>
            Detail → Respond chapter
          </Editable>
        </div>

        <Editable as="p" id="mirpV2.source" className={v2.source}>
          Source: CyberFortress, “The 22-Second Window: what AI has done to the ransomware clock” (2026)
        </Editable>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="mirpV2.footer">MIRP turns four clocks into owned, measured targets.</Editable>} />
    </Slide>
  )
}
