import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './ScenariosSlide.module.css'
import v2 from './ScenariosV2Slide.module.css'

const SCENARIOS = [
  {
    id: 'ransomware',
    label: 'Ransomware · recovery denial',
    trigger: 'Attackers hit backups, identity and hypervisors first. Then they encrypt and exfiltrate.',
    stat: { value: '89%', text: 'of victims had backup repositories targeted' },
    impact: [
      { id: 'imp-1', text: 'Production down, data integrity in doubt' },
      { id: 'imp-2', text: 'Without clean backups: weeks, not days' },
    ],
    defend: [
      { id: 'def-1', text: 'Immutable, identity-isolated recovery copies' },
      { id: 'def-2', text: 'Tested clean-room restore' },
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
      { id: 'imp-3', text: 'Dependencies amplify the blast radius' },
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
    trigger: 'Token theft, MFA bypass, leaked secrets, or privileged-account takeover.',
    stat: { value: '67%', text: 'of incidents are rooted in identity' },
    impact: [
      { id: 'imp-1', text: 'Attacker operates as a trusted user' },
      { id: 'imp-2', text: 'Can disable backups, exfiltrate, persist' },
    ],
    defend: [
      { id: 'def-1', text: 'Phishing-resistant MFA' },
      { id: 'def-2', text: 'Tiered privileged access' },
      { id: 'def-3', text: 'Break-glass identities' },
      { id: 'def-4', text: 'Continuous session risk evaluation' },
    ],
  },
]

export default function ScenariosV2Slide({ index }) {
  return (
    <Slide index={index} className={styles.scenarios}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} ${v2.body} content-frame content-gutter`}>
        <Editable as="p" id="scenariosV2.eyebrow" className={styles.eyebrow}>
          Priority failure scenarios
        </Editable>
        <Editable as="h2" id="scenariosV2.title" className={styles.title}>
          Three failures we must be ready to defend
        </Editable>
        <p className={styles.lead}>
          <Editable as="span" id="scenariosV2.leadA" className={styles.leadA}>
            Attackers now aim to stop us recovering.
          </Editable>{' '}
          <Editable as="span" id="scenariosV2.leadB" className={styles.leadB}>
            Every architecture decision traces back to these three.
          </Editable>
        </p>

        <EditableList
          id="scenariosV2.items"
          items={SCENARIOS}
          keyOf={(s) => s.id}
          className={`${styles.cards} ${v2.cards}`}
          itemClassName={`${styles.card} ${v2.card}`}
        >
          {(s) => (
            <>
              <Editable as="span" id={`scenariosV2.items.${s.id}.label`} className={styles.cardLabel}>
                {s.label}
              </Editable>

              <div className={styles.triggerBlock}>
                <span className={styles.triggerLabel} aria-hidden="true">Trigger</span>
                <Editable as="p" id={`scenariosV2.items.${s.id}.trigger`} multiline className={styles.cardTrigger}>
                  {s.trigger}
                </Editable>
              </div>

              <div className={styles.bulletBlock}>
                <span className={`${styles.bulletGroupLabel} ${styles.impactLabel}`} aria-hidden="true">Impact</span>
                {s.stat && (
                  <div className={v2.stat}>
                    <Editable as="span" id={`scenariosV2.items.${s.id}.stat.value`} className={v2.statValue}>
                      {s.stat.value}
                    </Editable>
                    <Editable as="span" id={`scenariosV2.items.${s.id}.stat.text`} className={v2.statText}>
                      {s.stat.text}
                    </Editable>
                  </div>
                )}
                <ul className={styles.bulletList}>
                  {s.impact.map((b) => (
                    <li key={b.id} className={styles.bulletItem}>
                      <Editable as="span" id={`scenariosV2.items.${s.id}.impact.${b.id}`} className={styles.bulletText}>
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
                      <Editable as="span" id={`scenariosV2.items.${s.id}.defend.${b.id}`} className={styles.bulletText}>
                        {b.text}
                      </Editable>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </EditableList>

        <div className={v2.speedNote}>
          <Editable as="span" id="scenariosV2.speed.label" className={v2.speedLabel}>
            Agent-speed intrusions
          </Editable>
          <Editable as="p" id="scenariosV2.speed.text" multiline className={v2.speedText}>
            Agentic attack frameworks change speed and scale, not techniques. The same defences apply — they must now work in minutes.
          </Editable>
          <Editable as="p" id="scenariosV2.speed.quote" className={v2.speedQuote}>
            “Familiar weaknesses, exploited faster.” — NCSC-UK
          </Editable>
        </div>

        <Editable as="p" id="scenariosV2.source" className={v2.source}>
          Sources: Mandiant M-Trends 2026 · Veeam 2025 Ransomware Trends report · Sophos Active Adversary Report 2026 · CISA &amp; NCSC-UK, Nov 2026
        </Editable>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="scenariosV2.footer">Enterprise Resilience · Failure scenarios</Editable>} />
    </Slide>
  )
}
