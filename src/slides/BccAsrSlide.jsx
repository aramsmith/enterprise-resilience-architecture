import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './BccAsrSlide.module.css'

const CAPABILITIES = [
  {
    id: 'continuous-replication',
    label: 'Continuous replication',
    metric: 'RPO minutes',
    body: 'VM changes replicate continuously to a paired region for rapid recovery point currency.',
  },
  {
    id: 'paired-region',
    label: 'Paired-region target',
    metric: 'Geo-redundant',
    body: 'Replication lands in an Azure-paired region with separate fault and update domains for true geographic isolation.',
  },
  {
    id: 'failover-failback',
    label: 'Automated failover & failback',
    metric: 'RTO minutes',
    body: 'Runbook-driven recovery brings workloads up cross-region, then returns them when the primary is ready.',
  },
  {
    id: 'test-failover',
    label: 'Test failover',
    metric: 'Non-disruptive',
    body: 'Exercise recovery in an isolated network without impacting production replication or users.',
  },
  {
    id: 'recovery-plans',
    label: 'Recovery plans',
    metric: 'Dependency-aware',
    body: 'Orchestrate ordering, scripts, manual steps, and workload dependencies for predictable recovery.',
  },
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
        <linearGradient id="asrRegion" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a1d24" />
          <stop offset="100%" stopColor="#0f1117" />
        </linearGradient>
        <linearGradient id="asrFlow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="asrHalo" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.32" />
          <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.04" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="150" cy="115" rx="150" ry="80" fill="url(#asrHalo)" className={styles.haloAsr} />

      {/* Primary region */}
      <g>
        <rect x="14" y="42" width="98" height="140" rx="10" fill="url(#asrRegion)" stroke="var(--accent)" strokeWidth="1.6" />
        <text x="63" y="32" fontSize="9.5" fontWeight="700" fill="var(--accent)" textAnchor="middle" letterSpacing="1.4" fontFamily="system-ui, sans-serif">PRIMARY</text>
        <text x="63" y="196" fontSize="8" fill="#9ca3af" textAnchor="middle" fontFamily="system-ui, sans-serif">West Europe</text>
        {[0, 1, 2, 3].map((i) => (
          <g key={`vm-l-${i}`}>
            <rect x="26" y={56 + i * 28} width="74" height="20" rx="4" fill="#0a0c11" stroke="#2a2f3a" strokeWidth="0.9" />
            <circle cx="34" cy={66 + i * 28} r="2.6" fill="var(--accent)" className={`${styles.vmDot} ${styles[`vmDot${i}`]}`} />
            <rect x="42" y={62 + i * 28} width="36" height="3" rx="1.5" fill="#2a2f3a" />
            <rect x="42" y={68 + i * 28} width="24" height="3" rx="1.5" fill="#2a2f3a" />
          </g>
        ))}
      </g>

      {/* Secondary region */}
      <g>
        <rect x="188" y="42" width="98" height="140" rx="10" fill="url(#asrRegion)" stroke="#3B82F6" strokeWidth="1.6" />
        <text x="237" y="32" fontSize="9.5" fontWeight="700" fill="#3B82F6" textAnchor="middle" letterSpacing="1.4" fontFamily="system-ui, sans-serif">PAIRED</text>
        <text x="237" y="196" fontSize="8" fill="#9ca3af" textAnchor="middle" fontFamily="system-ui, sans-serif">North Europe</text>
        {[0, 1, 2, 3].map((i) => (
          <g key={`vm-r-${i}`}>
            <rect x="200" y={56 + i * 28} width="74" height="20" rx="4" fill="#0a0c11" stroke="#2a2f3a" strokeWidth="0.9" />
            <circle cx="208" cy={66 + i * 28} r="2.6" fill="#3B82F6" className={`${styles.vmDot} ${styles[`vmDotR${i}`]}`} />
            <rect x="216" y={62 + i * 28} width="36" height="3" rx="1.5" fill="#2a2f3a" />
            <rect x="216" y={68 + i * 28} width="24" height="3" rx="1.5" fill="#2a2f3a" />
          </g>
        ))}
      </g>

      {/* Replication channel */}
      <rect x="112" y="108" width="76" height="8" rx="4" fill="#0a0c11" stroke="#2a2f3a" strokeWidth="0.8" />
      <rect x="112" y="108" width="76" height="8" rx="4" fill="url(#asrFlow)" className={styles.flowBar} />

      {/* Flowing packets */}
      {[0, 1, 2].map((i) => (
        <circle key={`pkt-${i}`} cy="112" r="3" fill="var(--accent)" className={`${styles.packet} ${styles[`packet${i}`]}`} />
      ))}

      <text x="150" y="100" fontSize="7.5" fill="var(--accent)" textAnchor="middle" fontWeight="700" letterSpacing="1.2" fontFamily="system-ui, sans-serif">REPLICATE</text>
      <text x="150" y="130" fontSize="7" fill="#9ca3af" textAnchor="middle" fontFamily="system-ui, sans-serif">continuous · RPO min</text>
    </svg>
  )
}

export default function BccAsrSlide({ index }) {
  return (
    <Slide index={index} className={styles.bccAsr}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headText}>
            <Editable as="p" id="bccAsr.eyebrow" className={styles.eyebrow}>
              Business Continuity Center · Azure Site Recovery
            </Editable>
            <Editable as="h2" id="bccAsr.title" className={styles.title}>
              Cross-region VM recovery, orchestrated and tested
            </Editable>
            <p className={styles.lead}>
              <Editable as="span" id="bccAsr.leadA" className={styles.leadA}>
                A region outage is not the moment to rehearse failover.
              </Editable>{' '}
              <Editable as="span" id="bccAsr.leadB" className={styles.leadB}>
                ASR replicates continuously and lets you test the runbook before you need it.
              </Editable>
            </p>
          </div>
          <div className={styles.replStage} aria-hidden="true">
            <ReplicationIllustration />
          </div>
        </header>

        <EditableList
          id="bccAsr.capabilities"
          items={CAPABILITIES}
          keyOf={(i) => i.id}
          className={styles.cards}
          itemClassName={styles.card}
        >
          {(capability, i) => (
            <>
              <span className={styles.cardIndex}>0{i + 1}</span>
              <Editable as="h3" id={`bccAsr.capabilities.${capability.id}.label`} className={styles.cardLabel}>
                {capability.label}
              </Editable>
              <Editable as="p" id={`bccAsr.capabilities.${capability.id}.metric`} className={styles.cardMetric}>
                {capability.metric}
              </Editable>
              <Editable as="p" id={`bccAsr.capabilities.${capability.id}.body`} multiline className={styles.cardBody}>
                {capability.body}
              </Editable>
            </>
          )}
        </EditableList>

        <div className={styles.callout}>
          <Editable as="p" id="bccAsr.callout" className={styles.calloutText}>
            Surfaced and managed through Azure Business Continuity Center.
          </Editable>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="bccAsr.footer">Enterprise Resilience · ASR with BCC</Editable>} />
    </Slide>
  )
}
