import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './BccAsrSlide.module.css'
import v2 from './BccAsrV2Slide.module.css'

const CAPABILITIES = [
  {
    id: 'continuous-replication',
    label: 'Continuous replication',
    metric: 'RPO minutes',
    body: 'VM changes replicate continuously to a paired region for a current recovery point.',
  },
  {
    id: 'paired-region',
    label: 'Paired-region target',
    metric: 'Geo-redundant',
    body: 'Replicas land in an Azure-paired region with separate fault and update domains.',
  },
  {
    id: 'failover-failback',
    label: 'Automated failover & failback',
    metric: 'RTO minutes',
    body: 'Runbooks bring workloads up cross-region, then return them when the primary is ready.',
  },
  {
    id: 'test-failover',
    label: 'Test failover',
    metric: 'Non-disruptive',
    body: 'Exercise recovery in an isolated network without impact on production or users.',
  },
  {
    id: 'recovery-plans',
    label: 'Recovery plans',
    metric: 'Dependency-aware',
    body: 'Orchestrate order, scripts, manual steps and dependencies for predictable recovery.',
  },
]

const PAIRING = [
  { id: 'asr', tool: 'ASR', use: 'Region or platform outage' },
  { id: 'backup', tool: 'Immutable backup', use: 'Ransomware, corruption, bad changes' },
]

function ReplicationIllustration() {
  return (
    <svg
      className={styles.repl}
      viewBox="0 0 300 220"
      role="img"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="asrRegionV2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a1d24" />
          <stop offset="100%" stopColor="#0f1117" />
        </linearGradient>
        <linearGradient id="asrFlowV2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.85" />
          <stop offset="100%" stopColor="var(--cyan)" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="asrHaloV2" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.32" />
          <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.04" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="150" cy="115" rx="150" ry="80" fill="url(#asrHaloV2)" className={styles.haloAsr} />

      <g>
        <rect x="14" y="42" width="98" height="140" rx="10" fill="url(#asrRegionV2)" stroke="var(--accent)" strokeWidth="1.6" />
        <text x="63" y="32" fontSize="9.5" fontWeight="700" fill="var(--accent)" textAnchor="middle" letterSpacing="1.4" fontFamily="system-ui, sans-serif">PRIMARY</text>
        <text x="63" y="196" fontSize="8" fill="#9ca3af" textAnchor="middle" fontFamily="system-ui, sans-serif">West Europe</text>
        {[0, 1, 2, 3].map((i) => (
          <g key={`vm-l-${i}`}>
            <rect
              x="26"
              y={56 + i * 28}
              width="74"
              height="20"
              rx="4"
              fill="#0a0c11"
              stroke={i === 1 ? 'var(--destructive)' : '#2a2f3a'}
              strokeWidth="0.9"
            />
            <circle
              cx="34"
              cy={66 + i * 28}
              r="2.6"
              fill={i === 1 ? 'var(--destructive)' : 'var(--accent)'}
              className={`${styles.vmDot} ${styles[`vmDot${i}`]}`}
            />
            <rect x="42" y={62 + i * 28} width="36" height="3" rx="1.5" fill="#2a2f3a" />
            <rect x="42" y={68 + i * 28} width="24" height="3" rx="1.5" fill="#2a2f3a" />
          </g>
        ))}
      </g>

      <g>
        <rect x="188" y="42" width="98" height="140" rx="10" fill="url(#asrRegionV2)" stroke="var(--cyan)" strokeWidth="1.6" />
        <text x="237" y="32" fontSize="9.5" fontWeight="700" fill="var(--cyan)" textAnchor="middle" letterSpacing="1.4" fontFamily="system-ui, sans-serif">PAIRED</text>
        <text x="237" y="196" fontSize="8" fill="#9ca3af" textAnchor="middle" fontFamily="system-ui, sans-serif">North Europe</text>
        {[0, 1, 2, 3].map((i) => (
          <g key={`vm-r-${i}`}>
            <rect
              x="200"
              y={56 + i * 28}
              width="74"
              height="20"
              rx="4"
              fill="#0a0c11"
              stroke={i === 1 ? 'var(--destructive)' : '#2a2f3a'}
              strokeWidth="0.9"
            />
            <circle
              cx="208"
              cy={66 + i * 28}
              r="2.6"
              fill={i === 1 ? 'var(--destructive)' : 'var(--cyan)'}
              className={`${styles.vmDot} ${styles[`vmDotR${i}`]}`}
            />
            <rect x="216" y={62 + i * 28} width="36" height="3" rx="1.5" fill="#2a2f3a" />
            <rect x="216" y={68 + i * 28} width="24" height="3" rx="1.5" fill="#2a2f3a" />
          </g>
        ))}
      </g>

      <rect x="112" y="108" width="76" height="8" rx="4" fill="#0a0c11" stroke="#2a2f3a" strokeWidth="0.8" />
      <rect x="112" y="108" width="76" height="8" rx="4" fill="url(#asrFlowV2)" className={styles.flowBar} />

      {[0, 1, 2].map((i) => (
        <circle
          key={`pkt-${i}`}
          cy="112"
          r="3"
          fill={i === 1 ? 'var(--destructive)' : 'var(--accent)'}
          className={`${styles.packet} ${styles[`packet${i}`]}`}
        />
      ))}

      <text x="150" y="100" fontSize="7.5" fill="var(--accent)" textAnchor="middle" fontWeight="700" letterSpacing="1.2" fontFamily="system-ui, sans-serif">REPLICATE</text>
      <text x="150" y="130" fontSize="7" fill="var(--destructive)" textAnchor="middle" fontFamily="system-ui, sans-serif">corruption too</text>
    </svg>
  )
}

export default function BccAsrV2Slide({ index }) {
  return (
    <Slide index={index} className={styles.bccAsr}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} ${v2.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headText}>
            <Editable as="p" id="bccAsrV2.eyebrow" className={styles.eyebrow}>
              Business Continuity Center · Azure Site Recovery
            </Editable>
            <Editable as="h2" id="bccAsrV2.title" className={styles.title}>
              Cross-region VM recovery, orchestrated and tested
            </Editable>
            <p className={styles.lead}>
              <Editable as="span" id="bccAsrV2.leadA" className={styles.leadA}>
                A region outage is not the moment to rehearse failover.
              </Editable>{' '}
              <Editable as="span" id="bccAsrV2.leadB" className={styles.leadB}>
                ASR replicates continuously and lets you test the runbook. It also replicates whatever is on the disk.
              </Editable>
            </p>
          </div>
          <div className={styles.replStage} aria-hidden="true">
            <ReplicationIllustration />
          </div>
        </header>

        <EditableList
          id="bccAsrV2.capabilities"
          items={CAPABILITIES}
          keyOf={(i) => i.id}
          className={styles.cards}
          itemClassName={`${styles.card} ${v2.card}`}
        >
          {(capability, i) => (
            <>
              <span className={styles.cardIndex}>0{i + 1}</span>
              <Editable as="h3" id={`bccAsrV2.capabilities.${capability.id}.label`} className={styles.cardLabel}>
                {capability.label}
              </Editable>
              <Editable as="p" id={`bccAsrV2.capabilities.${capability.id}.metric`} className={styles.cardMetric}>
                {capability.metric}
              </Editable>
              <Editable as="p" id={`bccAsrV2.capabilities.${capability.id}.body`} multiline className={styles.cardBody}>
                {capability.body}
              </Editable>
            </>
          )}
        </EditableList>

        <div className={`${styles.callout} ${v2.caveat}`}>
          <div className={v2.caveatMain}>
            <span className={v2.caveatBadge} aria-hidden="true">!</span>
            <p className={v2.caveatText}>
              <Editable as="span" id="bccAsrV2.caveat.a" className={v2.caveatA}>
                Replication also copies corruption and encryption.
              </Editable>{' '}
              <Editable as="span" id="bccAsrV2.caveat.b" className={v2.caveatB}>
                ASR is not a ransomware answer on its own. Pair it with point-in-time, immutable backup.
              </Editable>
            </p>
          </div>
          <EditableList
            id="bccAsrV2.pairing"
            items={PAIRING}
            keyOf={(p) => p.id}
            className={v2.pairing}
            itemClassName={v2.pair}
          >
            {(p) => (
              <>
                <Editable as="span" id={`bccAsrV2.pairing.${p.id}.tool`} className={v2.pairTool}>
                  {p.tool}
                </Editable>
                <Editable as="span" id={`bccAsrV2.pairing.${p.id}.use`} className={v2.pairUse}>
                  {p.use}
                </Editable>
              </>
            )}
          </EditableList>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="bccAsrV2.footer">Enterprise Resilience · ASR with BCC</Editable>} />
    </Slide>
  )
}
