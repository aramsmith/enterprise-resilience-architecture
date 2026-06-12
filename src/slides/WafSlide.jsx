import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './WafSlide.module.css'

const PILLARS = [
  {
    id: 'reliability',
    label: 'Reliability',
    accent: 'accent',
    contribution: 'Owns the outcome. Redundancy at AZ / region / geo, failure-mode analysis, autoscale and retries, tested DR runbooks tied to RTO/RPO.',
  },
  {
    id: 'security',
    label: 'Security',
    accent: 'cyan',
    contribution: 'Keeps trust paths alive in failover. Identity, secrets, and key services stay available; immutable backups and soft-delete defend recovery from ransomware.',
  },
  {
    id: 'cost',
    label: 'Cost Optimization',
    accent: 'green',
    contribution: 'Right-sizes resilience to the tier. Funds reserved capacity in secondary regions, retires what is not needed, and keeps DR economically sustainable.',
  },
  {
    id: 'operations',
    label: 'Operational Excellence',
    accent: 'purple',
    contribution: 'Makes recovery repeatable. IaC, GitOps, observability, alerting, runbooks, blameless postmortems and chaos drills — so failover is muscle memory.',
  },
  {
    id: 'performance',
    label: 'Performance Efficiency',
    accent: 'pink',
    contribution: 'Stops cascades. Capacity headroom absorbs traffic during failover; throttling, queueing and graceful degradation contain partial failures.',
  },
]

export default function WafSlide({ index }) {
  return (
    <Slide index={index} className={styles.waf}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <Editable as="p" id="waf.eyebrow" className={styles.eyebrow}>
            Azure Well-Architected Framework
          </Editable>
          <Editable as="h2" id="waf.title" className={styles.title}>
            Every pillar contributes to resilience and recovery
          </Editable>
          <p className={styles.lead}>
            <Editable as="span" id="waf.leadA" className={styles.leadA}>
              Reliability owns the outcome.
            </Editable>{' '}
            <Editable as="span" id="waf.leadB" className={styles.leadB}>
              The other four pillars decide whether you can sustain it under stress.
            </Editable>
          </p>
        </header>

        <div className={styles.stage}>
          <figure className={styles.heroFrame}>
            <img
              src={`${import.meta.env.BASE_URL}waf-framework.png`}
              alt=""
              aria-hidden="true"
              className={styles.hero}
            />
          </figure>

          <EditableList
            id="waf.pillars"
            items={PILLARS}
            keyOf={(i) => i.id}
            className={styles.pillarGrid}
            itemClassName={styles.pillarCard}
          >
            {(pillar) => (
              <div className={`${styles.pillarInner} ${styles[`accent_${pillar.accent}`]}`}>
                <div className={styles.pillarHead}>
                  <span className={styles.pillarDot} aria-hidden="true" />
                  <Editable
                    as="h3"
                    id={`waf.pillars.${pillar.id}.label`}
                    className={styles.pillarLabel}
                  >
                    {pillar.label}
                  </Editable>
                </div>
                <Editable
                  as="p"
                  id={`waf.pillars.${pillar.id}.contribution`}
                  multiline
                  className={styles.pillarBody}
                >
                  {pillar.contribution}
                </Editable>
              </div>
            )}
          </EditableList>
        </div>

        <div className={styles.reviewCallout}>
          <Editable as="span" id="waf.review.label" className={styles.calloutLabel}>
            WAF Review tool
          </Editable>
          <Editable as="p" id="waf.review.body" multiline className={styles.calloutBody}>
            Assessment-driven · scored across all five pillars · prioritized recommendations · tracked over time.
          </Editable>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="waf.footer">Enterprise Resilience · Azure Well-Architected Framework</Editable>} />
    </Slide>
  )
}
