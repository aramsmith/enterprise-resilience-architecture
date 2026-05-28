import { useState } from 'react'
import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './DecisionBridgeSlide.module.css'

const TIERS = [
  {
    id: 'tier0',
    tier: 'Tier-0',
    label: 'MVC core · mission-critical',
    target: 'RTO < 15 min · RPO < 5 min',
    pattern: 'Active-active where feasible; active-passive with tested failover',
    patterns: [
      'Health Endpoint Monitoring',
      'Circuit Breaker',
      'Bulkhead',
      'Retry with backoff',
      'Throttling',
      'Chaos validation',
    ],
    services: [
      'Azure Front Door (Premium)',
      'AKS multi-region',
      'Cosmos DB multi-region writes',
      'GZRS / RA-GZRS storage',
      'Availability Zones',
      'Azure Chaos Studio',
    ],
  },
  {
    id: 'tier1',
    tier: 'Tier-1',
    label: 'Important · business workloads',
    target: 'RTO < 4 h · RPO < 1 h',
    pattern: 'Active-passive with orchestrated failover',
    patterns: [
      'Retry with backoff',
      'Circuit Breaker',
      'Queue-Based Load Leveling',
      'Compensating Transaction',
      'Backup + restore drills',
    ],
    services: [
      'Azure Site Recovery',
      'Traffic Manager / Front Door',
      'VMSS / AKS across zones',
      'Azure Backup (GRS vaults)',
      'Service Bus / Storage Queues',
    ],
  },
  {
    id: 'tier2',
    tier: 'Tier-2',
    label: 'Deferrable · batch · dev-test',
    target: 'RTO < 24 h · RPO < 24 h',
    pattern: 'Backup and restore with periodic drills',
    patterns: [
      'Periodic backup',
      'Point-in-time restore',
      'Restore validation drills',
      'Cross-region restore',
    ],
    services: [
      'Azure Backup (immutable, GRS)',
      'Azure Files snapshots',
      'Storage account GRS',
      'SQL DB long-term retention',
    ],
  },
]

const CROSS_CUTTING = [
  { id: 'monitor', text: 'Azure Monitor + Log Analytics' },
  { id: 'identity', text: 'Managed Identity + Key Vault' },
  { id: 'defender', text: 'Defender for Cloud' },
  { id: 'policy', text: 'Azure Policy / Landing Zones' },
  { id: 'health', text: 'Service Health + Resource Health' },
]

export default function DecisionBridgeSlide({ index }) {
  const [focused, setFocused] = useState(null)
  const toggle = (id) => setFocused((cur) => (cur === id ? null : id))

  return (
    <Slide index={index} className={styles.decisionBridge}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Editable as="p" id="decisionBridge.eyebrow" className={styles.eyebrow}>
          Architecture Center · Reliability patterns
        </Editable>
        <Editable as="h2" id="decisionBridge.title" className={styles.title}>
          From objectives to Azure capability
        </Editable>
        <Editable as="p" id="decisionBridge.lead" multiline className={styles.lead}>
          <Editable as="span" id="decisionBridge.leadA" className={styles.leadA}>
            Same recipe per tier.
          </Editable>{' '}
          <Editable as="span" id="decisionBridge.leadB" className={styles.leadB}>
            Pick the row that meets the workload&rsquo;s RTO/RPO &mdash; then ship the Microsoft-recommended patterns and services for it.
          </Editable>
          <span className={styles.hint} aria-hidden="true"> · Click a tier to focus it</span>
        </Editable>

        <EditableList
          id="decisionBridge.tiers"
          items={TIERS}
          keyOf={(t) => t.id}
          className={`${styles.tiers} ${focused ? styles.tiersHasFocus : ''}`}
          itemClassName={styles.tier}
        >
          {(t) => {
            const isActive = focused === t.id
            return (
              <div
                className={`${styles.tierInner} ${isActive ? styles.tierActive : ''}`}
                onClick={() => toggle(t.id)}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggle(t.id)
                  }
                }}
              >
                <div className={styles.tierHead}>
                  <div className={styles.tierIdentity}>
                    <Editable as="span" id={`decisionBridge.tiers.${t.id}.tier`} className={styles.tierBadge}>
                      {t.tier}
                    </Editable>
                    <Editable as="span" id={`decisionBridge.tiers.${t.id}.label`} className={styles.tierLabel}>
                      {t.label}
                    </Editable>
                  </div>
                  <div className={styles.tierMeta}>
                    <Editable as="span" id={`decisionBridge.tiers.${t.id}.target`} className={styles.tierTarget}>
                      {t.target}
                    </Editable>
                    <Editable as="span" id={`decisionBridge.tiers.${t.id}.pattern`} className={styles.tierPattern}>
                      {t.pattern}
                    </Editable>
                  </div>
                </div>

                <div className={styles.tierGroups}>
                  <div className={styles.group}>
                    <span className={styles.groupLabel}>Patterns</span>
                    <ul className={styles.chips}>
                      {t.patterns.map((p, i) => (
                        <li key={i} className={`${styles.chip} ${styles.patternChip}`}>
                          <Editable as="span" id={`decisionBridge.tiers.${t.id}.patterns.${i}`}>
                            {p}
                          </Editable>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={styles.group}>
                    <span className={styles.groupLabel}>Azure services</span>
                    <ul className={styles.chips}>
                      {t.services.map((s, i) => (
                        <li key={i} className={`${styles.chip} ${styles.serviceChip}`}>
                          <Editable as="span" id={`decisionBridge.tiers.${t.id}.services.${i}`}>
                            {s}
                          </Editable>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          }}
        </EditableList>

        <section className={styles.crossCutting} aria-label="Cross-cutting capabilities applied to every tier">
          <span className={styles.crossLabel}>Cross-cutting · every tier</span>
          <EditableList
            id="decisionBridge.cross"
            items={CROSS_CUTTING}
            keyOf={(i) => i.id}
            className={styles.crossList}
            itemClassName={styles.crossChip}
          >
            {(i) => (
              <Editable as="span" id={`decisionBridge.cross.${i.id}.text`}>
                {i.text}
              </Editable>
            )}
          </EditableList>
        </section>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="decisionBridge.footer">Enterprise Resilience · Architecture decision spine</Editable>} />
    </Slide>
  )
}
