import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './IdentityResilienceSlide.module.css'

const CAPABILITIES = [
  {
    id: 'break-glass',
    label: 'Break-glass accounts',
    bullets: [
      '2+ emergency-access accounts',
      'Excluded from MFA-bound CA paths',
      'Credentials stored offline',
      'Alert on every sign-in',
    ],
  },
  {
    id: 'dependency-mapping',
    label: 'Entra ID dependency mapping',
    bullets: [
      'Identify Entra-blocking workloads',
      'Document MS resilience commitments',
      'Map downstream impact',
    ],
  },
  {
    id: 'privileged-separation',
    label: 'Privileged access separation',
    bullets: [
      'PIM for just-in-time elevation',
      'Cloud-only admin accounts',
      'No daily-driver privilege',
    ],
  },
  {
    id: 'conditional-access',
    label: 'Conditional Access resilience',
    bullets: [
      'Backed-up CA policies',
      'Tested exclusion groups',
      'Continuous Access Evaluation on',
      'Documented location & device fallbacks',
    ],
  },
  {
    id: 'tested-emergency-access',
    label: 'Tested emergency access',
    bullets: [
      'Quarterly break-glass drills',
      'Verified telemetry & alerting',
      'Current runbook',
      'Measured administrator RTO',
    ],
  },
]

function BreakGlassIllustration() {
  return (
    <svg
      className={styles.box}
      viewBox="0 0 280 220"
      role="img"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bgPlate" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3b1014" />
          <stop offset="100%" stopColor="#1a0608" />
        </linearGradient>
        <linearGradient id="bgGlass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.10" />
        </linearGradient>
        <linearGradient id="bgHex" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <radialGradient id="bgGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
          <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.05" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Mounting plate */}
      <rect x="18" y="22" width="244" height="176" rx="10" fill="url(#bgPlate)" stroke="#7a1d24" strokeWidth="2" />

      {/* Top label strip */}
      <rect x="34" y="34" width="212" height="22" rx="3" fill="#0a0c11" stroke="#7a1d24" strokeWidth="1" />
      <text x="140" y="49" fontSize="10" fontWeight="800" fill="#ff6b6b" textAnchor="middle" letterSpacing="2.4" fontFamily="system-ui, sans-serif">EMERGENCY ACCESS</text>

      {/* Inside cavity */}
      <rect x="34" y="64" width="212" height="120" rx="4" fill="#0a0c11" stroke="#2a2f3a" strokeWidth="1" />

      {/* Halo behind hex */}
      <circle cx="140" cy="117" r="46" fill="url(#bgGlow)" className={styles.haloId} />

      {/* Entra-style hexagon */}
      <g className={styles.hex}>
        <path
          d="M140 79 L175 99 L175 135 L140 155 L105 135 L105 99 Z"
          fill="#0e1116"
          stroke="url(#bgHex)"
          strokeWidth="2.2"
        />
        <path
          d="M140 89 L165 103 L165 131 L140 145 L115 131 L115 103 Z"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        {/* Key icon inside */}
        <circle cx="131" cy="119" r="6" fill="none" stroke="var(--accent)" strokeWidth="1.9" />
        <circle cx="131" cy="119" r="2" fill="var(--accent)" />
        <line x1="137" y1="119" x2="155" y2="119" stroke="var(--accent)" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="150" y1="119" x2="150" y2="124" stroke="var(--accent)" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="155" y1="119" x2="155" y2="126" stroke="var(--accent)" strokeWidth="1.9" strokeLinecap="round" />
      </g>

      {/* Glass overlay */}
      <rect x="34" y="64" width="212" height="120" rx="4" fill="url(#bgGlass)" stroke="none" />

      {/* Crack lines — animate in/out */}
      <g className={styles.cracks} stroke="#ff6b6b" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0">
        <path d="M 80 76 L 110 110 L 132 100 L 160 130 L 196 122 L 220 170" className={`${styles.crack} ${styles.crackA}`} />
        <path d="M 132 100 L 146 78" className={`${styles.crack} ${styles.crackB}`} />
        <path d="M 160 130 L 168 168" className={`${styles.crack} ${styles.crackC}`} />
        <path d="M 196 122 L 218 92" className={`${styles.crack} ${styles.crackD}`} />
        <path d="M 110 110 L 76 144" className={`${styles.crack} ${styles.crackE}`} />
      </g>

      {/* Bottom label */}
      <text x="140" y="178" fontSize="7" fontWeight="700" fill="var(--accent)" textAnchor="middle" letterSpacing="1.4" fontFamily="system-ui, sans-serif">BREAK-GLASS · MICROSOFT ENTRA ID</text>

      {/* Status LEDs */}
      <circle cx="40" cy="45" r="2.4" fill="#ff6b6b" className={styles.ledA} />
      <circle cx="240" cy="45" r="2.4" fill="var(--accent)" className={styles.ledB} />
    </svg>
  )
}

export default function IdentityResilienceSlide({ index }) {
  return (
    <Slide index={index} className={styles.identityResilience}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headText}>
            <Editable as="p" id="identityResilience.eyebrow" className={styles.eyebrow}>
              Microsoft Entra ID resilience
            </Editable>
            <Editable as="h2" id="identityResilience.title" className={styles.title}>
              Backups and ASR are useless if no one can log in
            </Editable>
            <p className={styles.lead}>
              <Editable as="span" id="identityResilience.leadA" className={styles.leadA}>
                Identity is the first capability to restore.
              </Editable>{' '}
              <Editable as="span" id="identityResilience.leadB" className={styles.leadB}>
                And the easiest to forget in a disaster drill.
              </Editable>
            </p>
          </div>
          <div className={styles.boxStage} aria-hidden="true">
            <BreakGlassIllustration />
          </div>
        </header>

        <EditableList
          id="identityResilience.capabilities"
          items={CAPABILITIES}
          keyOf={(i) => i.id}
          className={styles.cards}
          itemClassName={styles.card}
        >
          {(i) => (
            <>
              <Editable as="h3" id={`identityResilience.capabilities.${i.id}.label`} className={styles.cardLabel}>
                {i.label}
              </Editable>
              <ul className={styles.cardBullets}>
                {i.bullets.map((b, bi) => (
                  <li key={bi} className={styles.bullet}>
                    <Editable as="span" id={`identityResilience.capabilities.${i.id}.bullets.${bi}`}>{b}</Editable>
                  </li>
                ))}
              </ul>
            </>
          )}
        </EditableList>

        <div className={styles.callout}>
          <span className={styles.calloutLabel} aria-hidden="true">Drill scenario zero</span>
          <p className={styles.calloutText}>
            <Editable as="span" id="identityResilience.calloutA" className={styles.calloutA}>
              The first scenario every drill must answer:
            </Editable>{' '}
            <Editable as="span" id="identityResilience.calloutB" className={styles.calloutB}>
              no one can sign in.
            </Editable>
          </p>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="identityResilience.footer">Enterprise Resilience · Identity-plane recovery</Editable>} />
    </Slide>
  )
}
