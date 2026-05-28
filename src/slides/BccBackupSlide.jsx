import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './BccBackupSlide.module.css'

const CAPABILITIES = [
  {
    id: 'immutable-vaults',
    label: 'Immutable vaults (WORM)',
    body: 'Recovery points cannot be deleted or modified during retention.',
  },
  {
    id: 'soft-delete',
    label: 'Soft delete (multi-stage)',
    body: 'Backups remain recoverable even after explicit deletion.',
  },
  {
    id: 'grs-ra-grs',
    label: 'GRS / RA-GRS',
    body: 'Recovery points are replicated across paired Azure regions.',
  },
  {
    id: 'cross-subscription',
    label: 'Cross-subscription backup & restore',
    body: 'Separate the backup control plane from the production data plane.',
  },
  {
    id: 'mua',
    label: 'Multi-User Authorization (MUA)',
    body: 'Protect critical operations from insider or credential misuse.',
  },
  {
    id: 'coverage',
    label: 'Wide workload coverage',
    body: 'VMs, SQL, Files, Blobs, Postgres, and AKS.',
  },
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
        <radialGradient id="vaultHalo" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
          <stop offset="65%" stopColor="var(--accent)" stopOpacity="0.06" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vaultBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a1d24" />
          <stop offset="100%" stopColor="#0f1117" />
        </linearGradient>
        <linearGradient id="shieldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      <circle cx="110" cy="110" r="100" fill="url(#vaultHalo)" className={styles.halo} />

      <path
        d="M110 18 L180 46 L180 118 Q180 168 110 198 Q40 168 40 118 L40 46 Z"
        fill="rgba(73,197,177,0.06)"
        stroke="url(#shieldStroke)"
        strokeWidth="2.5"
        className={styles.shield}
      />

      <rect x="58" y="56" width="104" height="116" rx="11" fill="url(#vaultBody)" stroke="var(--accent)" strokeWidth="2.2" />
      <rect x="68" y="66" width="84" height="96" rx="7" fill="#0a0c11" stroke="#2a2f3a" strokeWidth="1" />

      {/* LCD readout */}
      <rect x="76" y="74" width="68" height="14" rx="3" fill="#06120f" stroke="#1a3a33" strokeWidth="1" />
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

      {/* Numeric keypad: 3 cols x 4 rows */}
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

      {/* Handles */}
      <rect x="118" y="165" width="26" height="6" rx="3" fill="var(--accent)" />
      <rect x="76" y="165" width="26" height="6" rx="3" fill="#2a2f3a" />

      <g transform="translate(165 38)" className={styles.wormBadge}>
        <rect x="-26" y="-12" width="52" height="24" rx="4" fill="var(--accent)" />
        <text x="0" y="5" fontSize="11" fontWeight="800" fill="#0a0c11" textAnchor="middle" fontFamily="system-ui, sans-serif" letterSpacing="0.5">WORM</text>
      </g>
    </svg>
  )
}

export default function BccBackupSlide({ index }) {
  return (
    <Slide index={index} className={styles.bccBackup}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headText}>
            <Editable as="p" id="bccBackup.eyebrow" className={styles.eyebrow}>
              Business Continuity Center deep-dive · Backup
            </Editable>
            <Editable as="h2" id="bccBackup.title" className={styles.title}>
              Immutable backups defeat ransomware’s first move
            </Editable>
            <p className={styles.lead}>
              <Editable as="span" id="bccBackup.leadA" className={styles.leadA}>
                Attackers go for the backups before the data.
              </Editable>{' '}
              <Editable as="span" id="bccBackup.leadB" className={styles.leadB}>
                WORM retention keeps the last clean restore point out of reach.
              </Editable>
            </p>
          </div>
          <div className={styles.vaultStage} aria-hidden="true">
            <VaultIllustration />
          </div>
        </header>

        <EditableList
          id="bccBackup.capabilities"
          items={CAPABILITIES}
          keyOf={(i) => i.id}
          className={styles.cards}
          itemClassName={styles.card}
        >
          {(i) => (
            <>
              <Editable as="h3" id={`bccBackup.capabilities.${i.id}.label`} className={styles.cardLabel}>
                {i.label}
              </Editable>
              <Editable as="p" id={`bccBackup.capabilities.${i.id}.body`} multiline className={styles.cardBody}>
                {i.body}
              </Editable>
            </>
          )}
        </EditableList>

        <div className={styles.callout}>
          <Editable as="p" id="bccBackup.callout" className={styles.calloutText}>
            Surfaced and managed through Azure Business Continuity Center.
          </Editable>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="bccBackup.footer">Enterprise Resilience · BCC Backup</Editable>} />
    </Slide>
  )
}
