import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './IdentityResilienceSlide.module.css'
import v2 from './IdentityResilienceV2Slide.module.css'

const CAPABILITIES = [
  {
    id: 'break-glass',
    label: 'Break-glass + recovery admins',
    bullets: [
      '2+ emergency-access accounts, kept offline',
      'Separate recovery admins, not production admins',
      'Alert on every sign-in',
    ],
  },
  {
    id: 'workload-identities',
    label: 'Workload identities',
    bullets: [
      'Managed identities, not app secrets',
      'No long-lived secrets or keys',
      'Conditional Access for workload identities',
    ],
  },
  {
    id: 'secret-hygiene',
    label: 'Secret hygiene',
    bullets: [
      'Secret scanning in every repo and pipeline',
      'Short-lived credentials in Key Vault',
      'Revoke and rotate in minutes',
    ],
  },
  {
    id: 'privileged-access',
    label: 'Privileged access & Conditional Access',
    bullets: [
      'PIM for just-in-time elevation',
      'Backed-up CA policies, tested exclusion groups',
      'Continuous Access Evaluation on',
    ],
  },
  {
    id: 'tested-emergency-access',
    label: 'Tested emergency access',
    bullets: [
      'Quarterly break-glass drills',
      'Drill scenario zero: no one can sign in',
      'Measured administrator RTO',
    ],
  },
]

const BOX_ITEMS = [
  { id: 'tenant', text: 'Minimal Entra tenant + subscription' },
  { id: 'backups', text: 'MVC backups' },
  { id: 'identities', text: 'Break-glass identities' },
  { id: 'landing-zone', text: 'Clean-room landing zone' },
]

function BreakGlassIllustration() {
  return (
    <svg
      className={`${styles.box} ${v2.illustration}`}
      viewBox="0 0 280 220"
      role="img"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bgPlateV2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3b1014" />
          <stop offset="100%" stopColor="#1a0608" />
        </linearGradient>
        <linearGradient id="bgGlassV2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--cyan)" stopOpacity="0.10" />
        </linearGradient>
        <linearGradient id="bgHexV2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="var(--cyan)" />
        </linearGradient>
        <radialGradient id="bgGlowV2" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
          <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.05" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="18" y="22" width="244" height="176" rx="10" fill="url(#bgPlateV2)" stroke="#7a1d24" strokeWidth="2" />

      <rect x="34" y="34" width="212" height="22" rx="3" fill="#0a0c11" stroke="#7a1d24" strokeWidth="1" />
      <text x="140" y="49" fontSize="10" fontWeight="800" fill="#ff6b6b" textAnchor="middle" letterSpacing="2.4" fontFamily="system-ui, sans-serif">EMERGENCY ACCESS</text>

      <rect x="34" y="64" width="212" height="120" rx="4" fill="#0a0c11" stroke="#2a2f3a" strokeWidth="1" />

      <circle cx="140" cy="117" r="46" fill="url(#bgGlowV2)" className={styles.haloId} />

      <g className={styles.hex}>
        <path
          d="M140 79 L175 99 L175 135 L140 155 L105 135 L105 99 Z"
          fill="#0e1116"
          stroke="url(#bgHexV2)"
          strokeWidth="2.2"
        />
        <path
          d="M140 89 L165 103 L165 131 L140 145 L115 131 L115 103 Z"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        <circle cx="131" cy="119" r="6" fill="none" stroke="var(--accent)" strokeWidth="1.9" />
        <circle cx="131" cy="119" r="2" fill="var(--accent)" />
        <line x1="137" y1="119" x2="155" y2="119" stroke="var(--accent)" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="150" y1="119" x2="150" y2="124" stroke="var(--accent)" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="155" y1="119" x2="155" y2="126" stroke="var(--accent)" strokeWidth="1.9" strokeLinecap="round" />
      </g>

      <rect x="34" y="64" width="212" height="120" rx="4" fill="url(#bgGlassV2)" stroke="none" />

      <g className={styles.cracks} stroke="#ff6b6b" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0">
        <path d="M 80 76 L 110 110 L 132 100 L 160 130 L 196 122 L 220 170" className={`${styles.crack} ${styles.crackA}`} />
        <path d="M 132 100 L 146 78" className={`${styles.crack} ${styles.crackB}`} />
        <path d="M 160 130 L 168 168" className={`${styles.crack} ${styles.crackC}`} />
        <path d="M 196 122 L 218 92" className={`${styles.crack} ${styles.crackD}`} />
        <path d="M 110 110 L 76 144" className={`${styles.crack} ${styles.crackE}`} />
      </g>

      <text x="140" y="178" fontSize="7" fontWeight="700" fill="var(--accent)" textAnchor="middle" letterSpacing="1.4" fontFamily="system-ui, sans-serif">BREAK-GLASS · MICROSOFT ENTRA ID</text>

      <circle cx="40" cy="45" r="2.4" fill="#ff6b6b" className={styles.ledA} />
      <circle cx="240" cy="45" r="2.4" fill="var(--accent)" className={styles.ledB} />
    </svg>
  )
}

export default function IdentityResilienceV2Slide({ index }) {
  return (
    <Slide index={index} className={styles.identityResilience}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} ${v2.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headText}>
            <Editable as="p" id="identityV2.eyebrow" className={styles.eyebrow}>
              Microsoft Entra ID resilience
            </Editable>
            <Editable as="h2" id="identityV2.title" className={styles.title}>
              Backups and ASR are useless if no one can log in
            </Editable>
            <p className={styles.lead}>
              <Editable as="span" id="identityV2.leadA" className={styles.leadA}>
                Identity is the first capability to restore.
              </Editable>{' '}
              <Editable as="span" id="identityV2.leadB" className={styles.leadB}>
                Workload identities and leaked secrets are now the fastest way in.
              </Editable>
            </p>
            <div className={v2.stat}>
              <Editable as="span" id="identityV2.stat.value" className={v2.statValue}>
                5 min
              </Editable>
              <div className={v2.statText}>
                <Editable as="span" id="identityV2.stat.label" className={v2.statLabel}>
                  from a leaked GitHub secret to Azure Key Vault exfiltration.
                </Editable>
                <Editable as="span" id="identityV2.stat.source" className={v2.statSource}>
                  Source: Microsoft Security blog, 5 Nov 2026
                </Editable>
              </div>
            </div>
          </div>
          <div className={styles.boxStage} aria-hidden="true">
            <BreakGlassIllustration />
          </div>
        </header>

        <EditableList
          id="identityV2.capabilities"
          items={CAPABILITIES}
          keyOf={(i) => i.id}
          className={styles.cards}
          itemClassName={`${styles.card} ${v2.card}`}
        >
          {(i) => (
            <>
              <Editable as="h3" id={`identityV2.capabilities.${i.id}.label`} className={styles.cardLabel}>
                {i.label}
              </Editable>
              <ul className={styles.cardBullets}>
                {i.bullets.map((b, bi) => (
                  <li key={bi} className={styles.bullet}>
                    <Editable as="span" id={`identityV2.capabilities.${i.id}.bullets.${bi}`}>{b}</Editable>
                  </li>
                ))}
              </ul>
            </>
          )}
        </EditableList>

        <div className={`${styles.callout} ${v2.callout}`}>
          <div className={v2.boxHead}>
            <Editable as="span" id="identityV2.box.label" className={v2.boxLabel}>
              Bold idea
            </Editable>
            <Editable as="span" id="identityV2.box.title" className={v2.boxTitle}>
              A “company in a box” recovery tenant
            </Editable>
            <Editable as="span" id="identityV2.box.note" className={v2.boxNote}>
              If the main tenant falls, you rebuild from here.
            </Editable>
          </div>
          <EditableList
            id="identityV2.box.items"
            items={BOX_ITEMS}
            keyOf={(b) => b.id}
            className={v2.boxItems}
            itemClassName={v2.boxItem}
          >
            {(b) => (
              <Editable as="span" id={`identityV2.box.items.${b.id}`} className={v2.boxChip}>
                {b.text}
              </Editable>
            )}
          </EditableList>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="identityV2.footer">Enterprise Resilience · Identity-plane recovery</Editable>} />
    </Slide>
  )
}
