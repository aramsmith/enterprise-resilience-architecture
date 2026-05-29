import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './ScenariosSlide.module.css'

const SCENARIOS = [
  {
    id: 'ransomware',
    label: 'Ransomware',
    trigger: 'Malicious encryption + data exfiltration; backups targeted first.',
    impact: [
      { id: 'imp-1', text: 'Production unavailable, data integrity in doubt' },
      { id: 'imp-2', text: 'Regulatory clock starts ticking' },
      { id: 'imp-3', text: 'Recovery: days with good backups, weeks without' },
    ],
    defend: [
      { id: 'def-1', text: 'Immutable, isolated recovery copies' },
      { id: 'def-2', text: 'Tested clean-room recovery' },
      { id: 'def-3', text: 'Detect before encryption spreads' },
    ],
  },
  {
    id: 'region-outage',
    label: 'Region or platform outage',
    trigger: 'Hyperscaler region, identity plane, or core service degraded for hours.',
    impact: [
      { id: 'imp-1', text: 'Critical workloads offline across services' },
      { id: 'imp-2', text: 'Single-region designs fail' },
      { id: 'imp-3', text: 'Cross-service dependencies amplify blast radius' },
    ],
    defend: [
      { id: 'def-1', text: 'Active-passive or active-active across regions' },
      { id: 'def-2', text: 'Independent identity & DNS paths' },
      { id: 'def-3', text: 'Documented, drilled failover runbooks' },
    ],
  },
  {
    id: 'identity',
    label: 'Identity compromise',
    trigger: 'Token theft, MFA bypass, or privileged-account takeover.',
    impact: [
      { id: 'imp-1', text: 'Attacker operates as a trusted user' },
      { id: 'imp-2', text: 'Network & endpoint controls do not stop them' },
      { id: 'imp-3', text: 'Can disable backups, exfiltrate, persist undetected' },
    ],
    defend: [
      { id: 'def-1', text: 'Phishing-resistant MFA' },
      { id: 'def-2', text: 'Tiered privileged access' },
      { id: 'def-3', text: 'Break-glass identities' },
      { id: 'def-4', text: 'Continuous session risk evaluation' },
    ],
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

              <div className={styles.triggerBlock}>
                <span className={styles.triggerLabel} aria-hidden="true">Trigger</span>
                <Editable as="p" id={`scenarios.items.${s.id}.trigger`} multiline className={styles.cardTrigger}>
                  {s.trigger}
                </Editable>
              </div>

              <div className={styles.bulletBlock}>
                <span className={`${styles.bulletGroupLabel} ${styles.impactLabel}`} aria-hidden="true">Impact</span>
                <ul className={styles.bulletList}>
                  {s.impact.map((b) => (
                    <li key={b.id} className={styles.bulletItem}>
                      <Editable as="span" id={`scenarios.items.${s.id}.impact.${b.id}`} className={styles.bulletText}>
                        {b.text}
                      </Editable>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.cardDefendBlock}>
                <span className={styles.cardDefendLabel} aria-hidden="true">Architecture direction</span>
                <ul className={styles.bulletList}>
                  {s.defend.map((b) => (
                    <li key={b.id} className={`${styles.bulletItem} ${styles.bulletItemAccent}`}>
                      <Editable as="span" id={`scenarios.items.${s.id}.defend.${b.id}`} className={styles.bulletText}>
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

      <BottomBar text={<Editable as="span" id="scenarios.footer">Enterprise Resilience · Failure scenarios</Editable>} />
    </Slide>
  )
}
