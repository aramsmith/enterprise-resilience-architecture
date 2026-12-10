import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './BccBackupSlide.module.css'
import v2 from './BccBackupV2Slide.module.css'

const CAPABILITIES = [
  {
    id: 'recovery-plane',
    label: 'Identity-isolated recovery plane',
    body: 'Vaults live in a separate subscription or tenant. Production admins have no rights there.',
  },
  {
    id: 'mua',
    label: 'Multi-User Authorization',
    body: 'A Resource Guard owned by a second team must approve every critical change.',
  },
  {
    id: 'immutable-vaults',
    label: 'Immutable vaults (WORM)',
    body: 'Locked immutability. No one can delete a recovery point or shorten its retention.',
  },
  {
    id: 'retention',
    label: 'Retention longer than dwell time',
    body: 'Keep clean points older than the time an attacker can stay unseen in your estate.',
  },
  {
    id: 'soft-delete',
    label: 'Soft delete + GRS',
    body: 'Deleted backups stay recoverable. Copies also sit in the paired region.',
  },
  {
    id: 'clean-room',
    label: 'Clean-room restore',
    body: 'Restore into an isolated landing zone. Scan and verify before you reconnect.',
  },
]

const FLOW = [
  { id: 'isolate', text: 'Isolate' },
  { id: 'restore', text: 'Restore in clean room' },
  { id: 'verify', text: 'Verify' },
  { id: 'reconnect', text: 'Reconnect' },
]

function VaultIllustration() {
  return (
    <svg
      className={styles.vault}
      viewBox="0 0 220 220"
      role="img"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="vaultHaloV2" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
          <stop offset="65%" stopColor="var(--accent)" stopOpacity="0.06" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vaultBodyV2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a1d24" />
          <stop offset="100%" stopColor="#0f1117" />
        </linearGradient>
        <linearGradient id="shieldStrokeV2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="var(--cyan)" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      <circle cx="110" cy="110" r="100" fill="url(#vaultHaloV2)" className={styles.halo} />

      <path
        d="M110 18 L180 46 L180 118 Q180 168 110 198 Q40 168 40 118 L40 46 Z"
        fill="var(--accent)"
        fillOpacity="0.06"
        stroke="url(#shieldStrokeV2)"
        strokeWidth="2.5"
        className={styles.shield}
      />

      <rect x="58" y="56" width="104" height="116" rx="11" fill="url(#vaultBodyV2)" stroke="var(--accent)" strokeWidth="2.2" />
      <rect x="68" y="66" width="84" height="96" rx="7" fill="#0a0c11" stroke="#2a2f3a" strokeWidth="1" />

      <rect x="76" y="74" width="68" height="14" rx="3" fill="#06101a" stroke="#1a2d44" strokeWidth="1" />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={`lcd-${i}`}
          cx={88 + i * 12}
          cy={81}
          r={2.4}
          fill="var(--accent)"
          className={`${styles.lcdDot} ${styles[`lcdDot${i + 1}`]}`}
        />
      ))}

      {[
        ['1', 88, 98], ['2', 110, 98], ['3', 132, 98],
        ['4', 88, 116], ['5', 110, 116], ['6', 132, 116],
        ['7', 88, 134], ['8', 110, 134], ['9', 132, 134],
        ['*', 88, 152], ['0', 110, 152], ['#', 132, 152],
      ].map(([label, cx, cy], i) => (
        <g key={`key-${i}`} className={`${styles.key} ${styles[`key${i}`]}`}>
          <rect x={cx - 8} y={cy - 7} width="16" height="13" rx="2.5" fill="#11141c" stroke="#2a2f3a" strokeWidth="0.8" />
          <text
            x={cx}
            y={cy + 3.2}
            fontSize="7.5"
            fontWeight="700"
            fill="var(--accent)"
            textAnchor="middle"
            fontFamily="ui-monospace, Menlo, Consolas, monospace"
          >
            {label}
          </text>
        </g>
      ))}

      <rect x="118" y="165" width="26" height="6" rx="3" fill="var(--accent)" />
      <rect x="76" y="165" width="26" height="6" rx="3" fill="#2a2f3a" />

      <g transform="translate(165 38)" className={styles.wormBadge}>
        <rect x="-26" y="-12" width="52" height="24" rx="4" fill="var(--accent)" />
        <text x="0" y="5" fontSize="11" fontWeight="800" fill="#0a0c11" textAnchor="middle" fontFamily="system-ui, sans-serif" letterSpacing="0.5">WORM</text>
      </g>
      <g transform="translate(52 190)">
        <rect x="-34" y="-11" width="68" height="22" rx="4" fill="#0a0c11" stroke="var(--cyan)" strokeWidth="1.4" />
        <text x="0" y="4" fontSize="9" fontWeight="800" fill="var(--cyan)" textAnchor="middle" fontFamily="system-ui, sans-serif" letterSpacing="0.8">ISOLATED</text>
      </g>
    </svg>
  )
}

export default function BccBackupV2Slide({ index }) {
  return (
    <Slide index={index} className={styles.bccBackup}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} ${v2.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headText}>
            <Editable as="p" id="bccBackupV2.eyebrow" className={styles.eyebrow}>
              Business Continuity Center deep-dive · Backup
            </Editable>
            <Editable as="h2" id="bccBackupV2.title" className={`${styles.title} ${v2.title}`}>
              Keep backups out of the attacker’s reach
            </Editable>
            <p className={styles.lead}>
              <Editable as="span" id="bccBackupV2.leadA" className={styles.leadA}>
                Ransomware now aims at recovery denial.
              </Editable>{' '}
              <Editable as="span" id="bccBackupV2.leadB" className={styles.leadB}>
                A stolen admin account must not be able to touch the last clean restore point.
              </Editable>
            </p>
            <div className={v2.stat}>
              <Editable as="span" id="bccBackupV2.stat.value" className={v2.statValue}>
                89%
              </Editable>
              <div className={v2.statText}>
                <Editable as="span" id="bccBackupV2.stat.label" className={v2.statLabel}>
                  of ransomware victims had their backup repositories targeted.
                </Editable>
                <Editable as="span" id="bccBackupV2.stat.source" className={v2.statSource}>
                  Source: Veeam, 2025 Ransomware Trends and Proactive Strategies
                </Editable>
              </div>
            </div>
          </div>
          <div className={styles.vaultStage} aria-hidden="true">
            <VaultIllustration />
          </div>
        </header>

        <EditableList
          id="bccBackupV2.capabilities"
          items={CAPABILITIES}
          keyOf={(i) => i.id}
          className={styles.cards}
          itemClassName={styles.card}
        >
          {(i) => (
            <>
              <Editable as="h3" id={`bccBackupV2.capabilities.${i.id}.label`} className={styles.cardLabel}>
                {i.label}
              </Editable>
              <Editable as="p" id={`bccBackupV2.capabilities.${i.id}.body`} multiline className={styles.cardBody}>
                {i.body}
              </Editable>
            </>
          )}
        </EditableList>

        <div className={`${styles.callout} ${v2.callout}`}>
          <Editable as="span" id="bccBackupV2.callout.label" className={v2.calloutLabel}>
            Recover clean
          </Editable>
          <EditableList
            id="bccBackupV2.flow"
            items={FLOW}
            keyOf={(f) => f.id}
            className={v2.flow}
            itemClassName={v2.flowStep}
          >
            {(f) => (
              <Editable as="span" id={`bccBackupV2.flow.${f.id}`} className={v2.flowText}>
                {f.text}
              </Editable>
            )}
          </EditableList>
          <Editable as="span" id="bccBackupV2.callout.note" className={v2.calloutNote}>
            Managed through Azure Business Continuity Center
          </Editable>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="bccBackupV2.footer">Enterprise Resilience · BCC Backup</Editable>} />
    </Slide>
  )
}
