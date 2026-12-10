import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './WafSlide.module.css'
import v2 from './WafV2Slide.module.css'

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
    contribution: 'Shrinks what an attacker can reach and keeps trust paths alive in failover. Identity, secrets and keys stay available; immutable backups protect recovery.',
    tags: [
      { id: 'asr', text: 'Attack-surface reduction' },
      { id: 'least-privilege', text: 'Least privilege' },
    ],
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

export default function WafV2Slide({ index }) {
  return (
    <Slide index={index} className={styles.waf}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} ${v2.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <Editable as="p" id="wafV2.eyebrow" className={styles.eyebrow}>
            Azure Well-Architected Framework
          </Editable>
          <Editable as="h2" id="wafV2.title" className={`${styles.title} ${v2.title}`}>
            Every pillar contributes to resilience and recovery
          </Editable>
          <p className={styles.lead}>
            <Editable as="span" id="wafV2.leadA" className={styles.leadA}>
              Reliability owns the outcome.
            </Editable>{' '}
            <Editable as="span" id="wafV2.leadB" className={styles.leadB}>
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
            id="wafV2.pillars"
            items={PILLARS}
            keyOf={(i) => i.id}
            className={styles.pillarGrid}
            itemClassName={styles.pillarCard}
          >
            {(pillar) => (
              <div className={`${styles.pillarInner} ${styles[`accent_${pillar.accent}`]} ${v2.inner} ${pillar.tags ? v2.highlight : ''}`}>
                <div className={styles.pillarHead}>
                  <span className={styles.pillarDot} aria-hidden="true" />
                  <Editable
                    as="h3"
                    id={`wafV2.pillars.${pillar.id}.label`}
                    className={styles.pillarLabel}
                  >
                    {pillar.label}
                  </Editable>
                    {pillar.tags && (
                      <div className={v2.tags}>
                        {pillar.tags.map((t) => (
                          <Editable
                            key={t.id}
                            as="span"
                            id={`wafV2.pillars.${pillar.id}.tags.${t.id}`}
                            className={v2.tag}
                          >
                            {t.text}
                          </Editable>
                        ))}
                      </div>
                    )}
                </div>
                <Editable
                  as="p"
                  id={`wafV2.pillars.${pillar.id}.contribution`}
                  multiline
                  className={`${styles.pillarBody} ${v2.pillarBody}`}
                >
                  {pillar.contribution}
                </Editable>
              </div>
            )}
          </EditableList>
        </div>

        <div className={styles.reviewCallout}>
          <Editable as="span" id="wafV2.review.label" className={styles.calloutLabel}>
            WAF Review tool
          </Editable>
          <Editable as="p" id="wafV2.review.body" multiline className={styles.calloutBody}>
            Assessment-driven · scored across all five pillars · prioritized recommendations · tracked over time.
          </Editable>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="wafV2.footer">Enterprise Resilience · Azure Well-Architected Framework</Editable>} />
    </Slide>
  )
}
