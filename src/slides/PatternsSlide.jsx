import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './PatternsSlide.module.css'

const HA_PATTERNS = [
  { id: 'zone-redundant', text: 'Zone-redundant services' },
  { id: 'load-balancing', text: 'Load balancing' },
  { id: 'autoscale', text: 'Autoscale' },
  { id: 'retries', text: 'Retries with exponential backoff' },
  { id: 'circuit-breakers', text: 'Circuit breakers' },
  { id: 'idempotency', text: 'Idempotency' },
]

const DR_PATTERNS = [
  { id: 'paired-region', text: 'Cross-region replication' },
  { id: 'gzrs-storage', text: 'GZRS / RA-GZRS storage' },
  { id: 'topology', text: 'Active-passive or active-active topology' },
  { id: 'traffic-routing', text: 'Azure Front Door / Traffic Manager' },
  { id: 'runbooks', text: 'Recovery runbooks' },
  { id: 'controlled-failover', text: 'Controlled failover' },
]

export default function PatternsSlide({ index }) {
  return (
    <Slide index={index} className={styles.patterns}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Editable as="p" id="patterns.eyebrow" className={styles.eyebrow}>
          Resiliency patterns
        </Editable>
        <Editable as="h2" id="patterns.title" className={styles.title}>
          HA and DR are complementary, not interchangeable
        </Editable>
        <Editable as="p" id="patterns.lead" multiline className={styles.lead}>
          <Editable as="span" id="patterns.leadA" className={styles.leadA}>
            Two failure scopes, two playbooks.
          </Editable>{' '}
          <Editable as="span" id="patterns.leadB" className={styles.leadB}>
            HA absorbs in-region faults. DR survives regional loss.
          </Editable>
        </Editable>

        <div className={styles.columns}>
          <section className={`${styles.column} ${styles.haColumn}`}>
            <div className={styles.columnHeader}>
              <Editable as="span" id="patterns.ha.kicker" className={styles.kicker}>
                High Availability
              </Editable>
              <Editable as="h3" id="patterns.ha.title" className={styles.columnTitle}>
                HA
              </Editable>
            </div>

            <div className={styles.factBlock}>
              <Editable as="span" id="patterns.ha.scopeLabel" className={styles.factLabel}>
                Scope
              </Editable>
              <Editable as="p" id="patterns.ha.scope" multiline className={styles.factText}>
                Within-region failures: VM, rack, or availability zone.
              </Editable>
            </div>

            <div className={styles.factBlock}>
              <Editable as="span" id="patterns.ha.patternsLabel" className={styles.factLabel}>
                Patterns
              </Editable>
              <EditableList
                id="patterns.ha.patterns"
                items={HA_PATTERNS}
                keyOf={(i) => i.id}
                className={styles.patternList}
                itemClassName={styles.patternItem}
              >
                {(i) => (
                  <Editable as="span" id={`patterns.ha.patterns.${i.id}.text`}>
                    {i.text}
                  </Editable>
                )}
              </EditableList>
            </div>

            <div className={styles.targetBlock}>
              <Editable as="span" id="patterns.ha.targetsLabel" className={styles.factLabel}>
                Targets
              </Editable>
              <Editable as="p" id="patterns.ha.targets" className={styles.targetText}>
                RPO ~0 · RTO seconds
              </Editable>
            </div>
          </section>

          <section className={`${styles.column} ${styles.drColumn}`}>
            <div className={styles.columnHeader}>
              <Editable as="span" id="patterns.dr.kicker" className={styles.kicker}>
                Disaster Recovery
              </Editable>
              <Editable as="h3" id="patterns.dr.title" className={styles.columnTitle}>
                DR
              </Editable>
            </div>

            <div className={styles.factBlock}>
              <Editable as="span" id="patterns.dr.scopeLabel" className={styles.factLabel}>
                Scope
              </Editable>
              <Editable as="p" id="patterns.dr.scope" multiline className={styles.factText}>
                Region-wide or platform-wide loss affecting critical dependencies.
              </Editable>
            </div>

            <div className={styles.factBlock}>
              <Editable as="span" id="patterns.dr.patternsLabel" className={styles.factLabel}>
                Patterns
              </Editable>
              <EditableList
                id="patterns.dr.patterns"
                items={DR_PATTERNS}
                keyOf={(i) => i.id}
                className={styles.patternList}
                itemClassName={styles.patternItem}
              >
                {(i) => (
                  <Editable as="span" id={`patterns.dr.patterns.${i.id}.text`}>
                    {i.text}
                  </Editable>
                )}
              </EditableList>
            </div>

            <div className={styles.targetBlock}>
              <Editable as="span" id="patterns.dr.targetsLabel" className={styles.factLabel}>
                Targets
              </Editable>
              <Editable as="p" id="patterns.dr.targets" className={styles.targetText}>
                RPO minutes–hours · RTO minutes–hours
              </Editable>
            </div>
          </section>
        </div>

        <div className={styles.callout}>
          <span className={styles.calloutLabel} aria-hidden="true">Selection rule</span>
          <div className={styles.calloutGrid}>
            <div className={`${styles.calloutItem} ${styles.calloutItemDo}`}>
              <span className={styles.calloutMark} aria-hidden="true">✓</span>
              <Editable as="span" id="patterns.calloutDo" className={styles.calloutItemText}>
                Pattern chosen by <strong>RTO &amp; RPO</strong> from the MIRP
              </Editable>
            </div>
            <div className={`${styles.calloutItem} ${styles.calloutItemDont}`}>
              <span className={styles.calloutMark} aria-hidden="true">✗</span>
              <Editable as="span" id="patterns.calloutDont" className={styles.calloutItemText}>
                <strong>Never</strong> chosen from a product catalog
              </Editable>
            </div>
          </div>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="patterns.footer">Enterprise Resilience · HA + DR patterns</Editable>} />
    </Slide>
  )
}
