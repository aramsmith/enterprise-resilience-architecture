import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './SreAgentSlide.module.css'

const CARDS = [
  {
    id: 'what',
    number: '01',
    label: 'What it is',
    bullets: [
      { id: 'b1', text: 'Microsoft AI agent built for Azure reliability work' },
      { id: 'b2', text: 'Embedded in the Azure tooling you already use' },
      { id: 'b3', text: 'Reasons over telemetry the way an experienced on-call engineer would' },
      { id: 'b4', text: 'Always on — first responder around the clock' },
    ],
  },
  {
    id: 'help',
    number: '02',
    label: 'How it helps',
    bullets: [
      { id: 'b1', text: 'Triage incidents in seconds, not minutes' },
      { id: 'b2', text: 'Root cause analysis with explainable evidence' },
      { id: 'b3', text: 'Recommends safe, scoped mitigations' },
      { id: 'b4', text: 'Lifts toil so engineers focus on hard problems' },
    ],
  },
  {
    id: 'works',
    number: '03',
    label: 'How it works',
    bullets: [
      { id: 'b1', text: 'Reads Azure Monitor, Service Health & Resource Health' },
      { id: 'b2', text: 'Maps your service topology and dependencies' },
      { id: 'b3', text: 'Correlates signals across logs, metrics, events' },
      { id: 'b4', text: 'Hands back to humans with full context' },
    ],
  },
]

export default function SreAgentSlide({ index }) {
  return (
    <Slide index={index} className={styles.sreAgent}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headText}>
            <Editable as="p" id="sreAgent.eyebrow" className={styles.eyebrow}>
              Modern operations
            </Editable>
            <Editable as="h2" id="sreAgent.title" className={styles.title}>
              Azure SRE Agent — AI joins the on-call rotation
            </Editable>
            <p className={styles.lead}>
              <Editable as="span" id="sreAgent.leadA" className={styles.leadA}>
                A teammate, not a replacement.
              </Editable>{' '}
              <Editable as="span" id="sreAgent.leadB" className={styles.leadB}>
                Azure SRE Agent reads the platform like an experienced on-call engineer, triages in seconds, and hands off to your team with the receipts.
              </Editable>
            </p>
          </div>
          <div className={styles.heroStack}>
            <AgentBadge />
            <AgentChat />
          </div>
        </header>

        <EditableList
          id="sreAgent.cards"
          items={CARDS}
          keyOf={(c) => c.id}
          className={styles.cards}
          itemClassName={styles.card}
        >
          {(c) => (
            <>
              <div className={styles.cardHead}>
                <span className={styles.cardNumber} aria-hidden="true">{c.number}</span>
                <Editable as="h3" id={`sreAgent.cards.${c.id}.label`} className={styles.cardLabel}>
                  {c.label}
                </Editable>
              </div>
              <ul className={styles.bulletList}>
                {c.bullets.map((b) => (
                  <li key={b.id} className={styles.bulletItem}>
                    <Editable as="span" id={`sreAgent.cards.${c.id}.bullets.${b.id}`} className={styles.bulletText}>
                      {b.text}
                    </Editable>
                  </li>
                ))}
              </ul>
            </>
          )}
        </EditableList>

        <div className={styles.callout}>
          <span className={styles.calloutLabel} aria-hidden="true">Bottom line</span>
          <Editable as="p" id="sreAgent.callout" className={styles.calloutText}>
            <Editable as="span" id="sreAgent.calloutA" className={styles.calloutA}>
              Recovery time shrinks
            </Editable>{' '}
            <Editable as="span" id="sreAgent.calloutB" className={styles.calloutB}>
              when AI handles the first ten minutes.
            </Editable>
          </Editable>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="sreAgent.footer">Enterprise Resilience · AI-augmented SRE</Editable>} />
    </Slide>
  )
}

function AgentBadge() {
  return (
    <div className={styles.badgeWrap} aria-hidden="true">
      <svg className={styles.badge} viewBox="0 0 220 220">
        <defs>
          <radialGradient id="sreHalo" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.5" />
            <stop offset="60%" stopColor="var(--accent)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sreCore" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--cyan)" />
          </linearGradient>
        </defs>

        <circle cx="110" cy="110" r="100" fill="url(#sreHalo)" className={styles.badgeHalo} />

        <circle cx="110" cy="110" r="78" fill="none" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="2 6" />
        <circle cx="110" cy="110" r="62" fill="none" stroke="var(--accent)" strokeOpacity="0.4" strokeWidth="1" />

        <polygon
          points="110,38 168,72 168,148 110,182 52,148 52,72"
          fill="url(#sreCore)"
          fillOpacity="0.18"
          stroke="url(#sreCore)"
          strokeWidth="1.8"
          className={styles.badgeCore}
        />

        <g className={styles.badgeNodes}>
          <circle cx="110" cy="32" r="4" fill="var(--accent)" />
          <circle cx="178" cy="74" r="4" fill="var(--accent)" />
          <circle cx="178" cy="146" r="4" fill="var(--accent)" />
          <circle cx="110" cy="188" r="4" fill="var(--accent)" />
          <circle cx="42" cy="146" r="4" fill="var(--accent)" />
          <circle cx="42" cy="74" r="4" fill="var(--accent)" />
        </g>

        <g transform="translate(110 110)">
          <circle r="32" fill="var(--background)" stroke="url(#sreCore)" strokeWidth="1.6" />
          <image
            href="/copilot-logo.svg"
            x="-22"
            y="-22"
            width="44"
            height="44"
            className={styles.badgeLogo}
          />
        </g>

        <text x="110" y="210" textAnchor="middle" fontSize="9" fontWeight="800" letterSpacing="2.4" fill="var(--accent)">AZURE · SRE AGENT</text>
      </svg>
    </div>
  )
}

/**
 * AgentChat — stylised mock of an SRE Agent conversation panel, used
 * as the "this is what it looks like" visual. Static SVG, no external
 * assets, matches the dark theme + chapter accent.
 */
function AgentChat() {
  return (
    <div className={styles.chatWrap} aria-hidden="true">
      <svg className={styles.chat} viewBox="0 0 320 224">
        <defs>
          <linearGradient id="chatBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--secondary)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--surface-overlay)" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="chatStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--cyan)" />
          </linearGradient>
        </defs>

        {/* Panel */}
        <rect x="0" y="0" width="320" height="224" rx="14" fill="url(#chatBg)" stroke="url(#chatStroke)" strokeOpacity="0.55" strokeWidth="1" />

        {/* Header bar */}
        <rect x="0" y="0" width="320" height="30" rx="14" fill="var(--background)" fillOpacity="0.45" />
        <rect x="0" y="20" width="320" height="10" fill="var(--background)" fillOpacity="0.45" />
        <line x1="0" y1="30" x2="320" y2="30" stroke="var(--border)" strokeOpacity="0.7" />

        {/* Copilot icon + title */}
        <image href="/copilot-logo.svg" x="10" y="7" width="16" height="16" />
        <text x="32" y="20" fontSize="10" fontWeight="800" letterSpacing="2.4" fill="var(--accent)">AZURE SRE AGENT</text>

        {/* Live status dot */}
        <circle cx="298" cy="15" r="3.5" fill="#10B981" className={styles.chatLive} />
        <text x="290" y="19" fontSize="7.5" fontWeight="700" letterSpacing="1.4" fill="#10B981" textAnchor="end">LIVE</text>

        {/* ALERT line (red) */}
        <g transform="translate(0 46)">
          <rect x="12" y="0" width="296" height="26" rx="8" fill="#FF4D6D" fillOpacity="0.16" stroke="#FF4D6D" strokeOpacity="0.55" strokeWidth="1" />
          <text x="22" y="17" fontSize="9" fontWeight="800" letterSpacing="1.2" fill="#FF4D6D">⚠ P1 · LATENCY SPIKE · checkout-svc</text>
          <text x="294" y="17" fontSize="8.5" fill="var(--muted-foreground)" textAnchor="end" fontFamily="ui-monospace, Menlo, monospace">02:14</text>
        </g>

        {/* Agent reply bubble */}
        <g transform="translate(0 84)">
          <circle cx="20" cy="10" r="6" fill="var(--accent)" />
          <text x="20" y="13" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="var(--background)" fontFamily="system-ui, sans-serif">A</text>
          <rect x="34" y="-2" width="274" height="56" rx="10" fill="var(--background)" fillOpacity="0.55" stroke="var(--border)" strokeOpacity="0.7" />
          <text x="46" y="14" fontSize="9.5" fontWeight="700" fill="var(--foreground)">Likely cause: SQL pool at 92% saturation</text>
          <text x="46" y="29" fontSize="8.5" fill="var(--muted-foreground)">Replicas at 4/8 · P99 climbing past SLO since 02:11</text>
          <text x="46" y="44" fontSize="8.5" fill="var(--accent)" fontWeight="700">Suggested: scale AKS deployment to 8 replicas</text>
        </g>

        {/* Action buttons */}
        <g transform="translate(0 160)">
          <rect x="12" y="0" width="120" height="26" rx="13" fill="#10B981" />
          <text x="72" y="17" textAnchor="middle" fontSize="9" fontWeight="800" letterSpacing="1.2" fill="var(--background)" fontFamily="system-ui, sans-serif">▶ APPLY MITIGATION</text>

          <rect x="142" y="0" width="100" height="26" rx="13" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
          <text x="192" y="17" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1.2" fill="var(--accent)" fontFamily="system-ui, sans-serif">INVESTIGATE</text>

          <text x="296" y="17" textAnchor="end" fontSize="8" fill="var(--muted-foreground)" fontFamily="ui-monospace, Menlo, monospace">confidence 0.84</text>
        </g>

        {/* Typing dots */}
        <g transform="translate(14 200)" className={styles.chatTyping}>
          <circle cx="0" cy="0" r="2.4" fill="var(--accent)" />
          <circle cx="9" cy="0" r="2.4" fill="var(--accent)" />
          <circle cx="18" cy="0" r="2.4" fill="var(--accent)" />
        </g>
        <text x="42" y="204" fontSize="8" fill="var(--muted-foreground)">Continuing investigation…</text>
      </svg>
    </div>
  )
}
