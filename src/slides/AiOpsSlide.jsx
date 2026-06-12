import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './AiOpsSlide.module.css'

const SERVICE_HEALTH = [
  {
    id: 'service-issues',
    title: 'Service issues',
    bullets: ['Active incidents on your subs', 'Region & service scope'],
  },
  {
    id: 'resource-health',
    title: 'Resource Health',
    bullets: ['Per-resource status', 'Downtime classification'],
  },
  {
    id: 'security-advisories',
    title: 'Security advisories',
    bullets: ['Security-relevant notices', 'Required actions'],
  },
]

const AIOPS = [
  {
    id: 'anomaly-detection',
    title: 'Anomaly detection',
    bullets: ['Metric & log drift', 'Before users notice'],
  },
  {
    id: 'correlated-alerts',
    title: 'Correlated alerts',
    bullets: ['Root-cause hints', 'Across Monitor + Sentinel'],
  },
  {
    id: 'automated-remediation',
    title: 'Automated remediation',
    bullets: ['Action groups + runbooks', 'Trigger recovery steps'],
  },
]

function AiLoopIllustration() {
  return (
    <svg
      className={styles.loop}
      viewBox="0 0 320 110"
      role="img"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="aiHalo" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.04" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="aiLink" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="55" rx="150" ry="40" fill="url(#aiHalo)" className={styles.aiHalo} />

      {/* Azure Service Health mark (left) — official MS icon */}
      <g className={styles.markGh} transform="translate(60 55)">
        <circle r="30" fill="#0e1116" stroke="var(--accent)" strokeWidth="1.8" />
        <image
          href={`${import.meta.env.BASE_URL}azure-service-health.svg`}
          x="-19"
          y="-19"
          width="38"
          height="38"
        />
        <text y="48" fontSize="7.5" fontWeight="700" fill="var(--accent)" textAnchor="middle" letterSpacing="1.2" fontFamily="system-ui, sans-serif">SERVICE HEALTH</text>
      </g>

      {/* Copilot mark (right) — official Microsoft Copilot logo */}
      <g className={styles.markCp} transform="translate(260 55)">
        <circle r="30" fill="#0e1116" stroke="#3B82F6" strokeWidth="1.8" />
        <image
          href={`${import.meta.env.BASE_URL}copilot-logo.svg`}
          x="-19"
          y="-21"
          width="38"
          height="38"
        />
        <text y="48" fontSize="7.5" fontWeight="700" fill="#3B82F6" textAnchor="middle" letterSpacing="1.2" fontFamily="system-ui, sans-serif">COPILOT</text>
      </g>

      {/* Connecting channel */}
      <rect x="92" y="51" width="138" height="8" rx="4" fill="#0a0c11" stroke="#2a2f3a" strokeWidth="0.7" />
      <rect x="92" y="51" width="138" height="8" rx="4" fill="url(#aiLink)" className={styles.linkBar} />

      {/* Flowing AI tokens */}
      {[0, 1, 2, 3].map((i) => (
        <circle key={`tok-${i}`} cy="55" r="2.6" fill="var(--accent)" className={`${styles.token} ${styles[`token${i}`]}`} />
      ))}

      <text x="161" y="42" fontSize="7" fill="var(--accent)" textAnchor="middle" fontWeight="700" letterSpacing="1.1" fontFamily="system-ui, sans-serif">DETECT · CORRELATE · ACT</text>
    </svg>
  )
}

export default function AiOpsSlide({ index }) {
  return (
    <Slide index={index} className={styles.aiOps}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headText}>
            <Editable as="p" id="aiOps.eyebrow" className={styles.eyebrow}>
              AIOps & Azure Service Health
            </Editable>
            <Editable as="h2" id="aiOps.title" className={styles.title}>
              Detect fast to recover fast
            </Editable>
            <p className={styles.lead}>
              <Editable as="span" id="aiOps.leadA" className={styles.leadA}>
                MTTD plus MTTR is your real recovery time.
              </Editable>{' '}
              <Editable as="span" id="aiOps.leadB" className={styles.leadB}>
                Service Health and AIOps shrink both.
              </Editable>
            </p>
          </div>
          <div className={styles.loopStage} aria-hidden="true">
            <AiLoopIllustration />
          </div>
        </header>

        <div className={styles.columns}>
          <section className={styles.column}>
            <Editable as="h3" id="aiOps.serviceHealth.heading" className={styles.columnTitle}>
              Azure Service Health
            </Editable>
            <EditableList
              id="aiOps.serviceHealth.items"
              items={SERVICE_HEALTH}
              keyOf={(i) => i.id}
              className={styles.cardList}
              itemClassName={styles.card}
            >
              {(i) => (
                <>
                  <Editable as="span" id={`aiOps.serviceHealth.items.${i.id}.title`} className={styles.cardTitle}>
                    {i.title}
                  </Editable>
                  <ul className={styles.cardBullets}>
                    {i.bullets.map((b, bi) => (
                      <li key={bi} className={styles.bullet}>
                        <Editable as="span" id={`aiOps.serviceHealth.items.${i.id}.bullets.${bi}`}>{b}</Editable>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </EditableList>
          </section>

          <section className={styles.column}>
            <Editable as="h3" id="aiOps.aiOps.heading" className={styles.columnTitle}>
              AIOps capabilities
            </Editable>
            <Editable as="p" id="aiOps.aiOps.subheading" className={styles.columnSubhead}>
              Azure Monitor + Microsoft Sentinel + Copilot
            </Editable>
            <EditableList
              id="aiOps.aiOps.items"
              items={AIOPS}
              keyOf={(i) => i.id}
              className={styles.cardList}
              itemClassName={styles.card}
            >
              {(i) => (
                <>
                  <Editable as="span" id={`aiOps.aiOps.items.${i.id}.title`} className={styles.cardTitle}>
                    {i.title}
                  </Editable>
                  <ul className={styles.cardBullets}>
                    {i.bullets.map((b, bi) => (
                      <li key={bi} className={styles.bullet}>
                        <Editable as="span" id={`aiOps.aiOps.items.${i.id}.bullets.${bi}`}>{b}</Editable>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </EditableList>
          </section>
        </div>

        <div className={styles.callout}>
          <p className={styles.calloutText}>
            <Editable as="span" id="aiOps.calloutA" className={styles.calloutA}>
              Knowing fast is
            </Editable>{' '}
            <Editable as="span" id="aiOps.calloutB" className={styles.calloutB}>
              recovering fast.
            </Editable>
          </p>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="aiOps.footer">Enterprise Resilience · AIOps & Service Health</Editable>} />
    </Slide>
  )
}
