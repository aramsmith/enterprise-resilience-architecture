import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './ScenariosSlide.module.css'

const SCENARIOS = [
  {
    id: 'ransomware',
    label: 'Ransomware',
    trigger: 'Trigger · Malicious encryption + data exfiltration; backups targeted first.',
    impact: 'Production systems unavailable, data integrity in question, regulatory clock running. Recovery time measured in days if backups are reachable, weeks if they are not.',
    defend: 'Immutable, isolated recovery copies · Tested clean-room recovery · Detection before encryption spreads.',
  },
  {
    id: 'region-outage',
    label: 'Region or platform outage',
    trigger: 'Trigger · Hyperscaler region, identity plane, or core service degraded for hours.',
    impact: 'Critical workloads offline across multiple services. Single-region designs fail; cross-service dependencies amplify blast radius.',
    defend: 'Active-passive or active-active across regions · Independent identity & DNS paths · Documented failover runbooks.',
  },
  {
    id: 'identity',
    label: 'Identity compromise',
    trigger: 'Trigger · Token theft, MFA bypass, or privileged-account takeover.',
    impact: 'Attacker operates as a trusted user; network and endpoint controls do not stop them. Can disable backups, exfiltrate data, and persist undetected.',
    defend: 'Phishing-resistant MFA · Tiered privileged access · Break-glass identities · Continuous session risk evaluation.',
  },
]

export default function ScenariosSlide({ index }) {
  return (
    <Slide index={index} className={styles.scenarios}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Editable as="p" id="scenarios.eyebrow" className={styles.eyebrow}>
          Priority failure scenarios
        </Editable>
        <Editable as="h2" id="scenarios.title" className={styles.title}>
          Three failures we must be ready to defend
        </Editable>
        <p className={styles.lead}>
          <Editable as="span" id="scenarios.leadA" className={styles.leadA}>
            Resilience is judged against concrete failure modes — not generic uptime targets.
          </Editable>{' '}
          <Editable as="span" id="scenarios.leadB" className={styles.leadB}>
            Every architecture decision traces back to these three.
          </Editable>
        </p>

        <EditableList
          id="scenarios.items"
          items={SCENARIOS}
          keyOf={(s) => s.id}
          className={styles.cards}
          itemClassName={styles.card}
        >
          {(s) => (
            <>
              <Editable as="span" id={`scenarios.items.${s.id}.label`} className={styles.cardLabel}>
                {s.label}
              </Editable>
              <Editable as="p" id={`scenarios.items.${s.id}.trigger`} multiline className={styles.cardTrigger}>
                {s.trigger}
              </Editable>
              <Editable as="p" id={`scenarios.items.${s.id}.impact`} multiline className={styles.cardImpact}>
                {s.impact}
              </Editable>
              <div className={styles.cardDefendBlock}>
                <span className={styles.cardDefendLabel} aria-hidden="true">Architecture direction</span>
                <Editable as="p" id={`scenarios.items.${s.id}.defend`} multiline className={styles.cardDefend}>
                  {s.defend}
                </Editable>
              </div>
            </>
          )}
        </EditableList>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="scenarios.footer">Enterprise Resilience · Failure scenarios</Editable>} />
    </Slide>
  )
}
