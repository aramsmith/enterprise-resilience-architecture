import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './AiOpsSlide.module.css'
import v2 from './AiOpsV2Slide.module.css'

const SERVICE_HEALTH = [
  {
    id: 'service-issues',
    title: 'Service issues',
    bullets: ['Active incidents on your subscriptions', 'Region and service scope'],
  },
  {
    id: 'resource-health',
    title: 'Resource Health',
    bullets: ['Per-resource status', 'Downtime classification'],
  },
  {
    id: 'security-advisories',
    title: 'Security advisories',
    bullets: ['Notices with required actions', 'Routed to on-call by action groups'],
  },
]

const AIOPS = [
  {
    id: 'anomaly-detection',
    title: 'Anomaly detection',
    bullets: ['Metric and log drift', 'Before users notice'],
  },
  {
    id: 'correlated-alerts',
    title: 'Correlated alerts',
    bullets: ['Root-cause hints', 'Across Monitor + Sentinel'],
  },
  {
    id: 'automated-remediation',
    title: 'Automated remediation',
    bullets: ['Action groups and runbooks', 'Sentinel automation rules + playbooks'],
  },
]

const SECURITY = [
  {
    id: 'attack-disruption',
    title: 'Automatic attack disruption',
    bullets: ['Defender XDR contains attacks in progress', 'Disables users, isolates devices — no wait'],
  },
  {
    id: 'off-hours',
    title: 'Off-hours coverage',
    bullets: ['Tier 1 containment runs at 02:00', 'No meeting needed to act'],
  },
  {
    id: 'retention',
    title: 'Log retention beyond 90 days',
    bullets: ['Keep evidence longer than likely dwell time', 'Sentinel long-term retention'],
  },
]

const COLUMNS = [
  { id: 'serviceHealth', heading: 'Know first', subheading: 'Azure Service Health', items: SERVICE_HEALTH },
  { id: 'aiOps', heading: 'Detect & correlate', subheading: 'Azure Monitor + Microsoft Sentinel + Copilot', items: AIOPS },
  { id: 'security', heading: 'Contain at machine speed', subheading: 'Microsoft Defender XDR + Sentinel', items: SECURITY },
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
        <radialGradient id="aiV2Halo" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.04" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="aiV2Link" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="55" rx="150" ry="40" fill="url(#aiV2Halo)" className={styles.aiHalo} />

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

      <rect x="92" y="51" width="138" height="8" rx="4" fill="#0a0c11" stroke="#2a2f3a" strokeWidth="0.7" />
      <rect x="92" y="51" width="138" height="8" rx="4" fill="url(#aiV2Link)" className={styles.linkBar} />

      {[0, 1, 2, 3].map((i) => (
        <circle key={`tok-${i}`} cy="55" r="2.6" fill="var(--accent)" className={`${styles.token} ${styles[`token${i}`]}`} />
      ))}

      <text x="161" y="42" fontSize="7" fill="var(--accent)" textAnchor="middle" fontWeight="700" letterSpacing="1.1" fontFamily="system-ui, sans-serif">DETECT · CORRELATE · ACT</text>
    </svg>
  )
}

export default function AiOpsV2Slide({ index }) {
  return (
    <Slide index={index} className={`${styles.aiOps} ${v2.aiOps}`}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} ${v2.body} content-frame content-gutter`}>
        <header className={`${styles.header} ${v2.header}`}>
          <div className={styles.headText}>
            <Editable as="p" id="aiOpsV2.eyebrow" className={styles.eyebrow}>
              AIOps, Service Health & security automation
            </Editable>
            <Editable as="h2" id="aiOpsV2.title" className={`${styles.title} ${v2.title}`}>
              Detect and contain at machine speed
            </Editable>
            <p className={`${styles.lead} ${v2.lead}`}>
              <Editable as="span" id="aiOpsV2.leadA" className={styles.leadA}>
                MTTD plus MTTR is your real recovery time.
              </Editable>{' '}
              <Editable as="span" id="aiOpsV2.leadB" className={styles.leadB}>
                Automation shrinks both — day and night.
              </Editable>
            </p>
          </div>
          <div className={styles.loopStage} aria-hidden="true">
            <AiLoopIllustration />
          </div>
        </header>

        <div className={`${styles.columns} ${v2.columns}`}>
          {COLUMNS.map((col) => (
            <section key={col.id} className={`${styles.column} ${v2.column}`}>
              <Editable as="h3" id={`aiOpsV2.${col.id}.heading`} className={styles.columnTitle}>
                {col.heading}
              </Editable>
              <Editable as="p" id={`aiOpsV2.${col.id}.subheading`} className={styles.columnSubhead}>
                {col.subheading}
              </Editable>
              <EditableList
                id={`aiOpsV2.${col.id}.items`}
                items={col.items}
                keyOf={(i) => i.id}
                className={`${styles.cardList} ${v2.cardList}`}
                itemClassName={`${styles.card} ${v2.card}`}
              >
                {(i) => (
                  <>
                    <Editable as="span" id={`aiOpsV2.${col.id}.items.${i.id}.title`} className={`${styles.cardTitle} ${v2.cardTitle}`}>
                      {i.title}
                    </Editable>
                    <ul className={`${styles.cardBullets} ${v2.cardBullets}`}>
                      {i.bullets.map((b, bi) => (
                        <li key={bi} className={`${styles.bullet} ${v2.bullet}`}>
                          <Editable as="span" id={`aiOpsV2.${col.id}.items.${i.id}.bullets.${bi}`}>{b}</Editable>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </EditableList>
            </section>
          ))}
        </div>

        <div className={`${styles.callout} ${v2.callout}`}>
          <div className={v2.stat}>
            <Editable as="span" id="aiOpsV2.stat.value" className={v2.statValue}>
              88%
            </Editable>
            <div className={v2.statText}>
              <Editable as="span" id="aiOpsV2.stat.label" className={v2.statLabel}>
                of ransomware payloads run outside business hours.
              </Editable>
              <Editable as="span" id="aiOpsV2.stat.source" className={v2.statSource}>
                Source: Sophos Active Adversary Report 2026
              </Editable>
            </div>
          </div>
          <p className={`${styles.calloutText} ${v2.calloutText}`}>
            <Editable as="span" id="aiOpsV2.calloutA" className={styles.calloutA}>
              Attackers keep no office hours.
            </Editable>{' '}
            <Editable as="span" id="aiOpsV2.calloutB" className={styles.calloutB}>
              Your first response cannot either.
            </Editable>
          </p>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="aiOpsV2.footer">Enterprise Resilience · AIOps & machine-speed response</Editable>} />
    </Slide>
  )
}
