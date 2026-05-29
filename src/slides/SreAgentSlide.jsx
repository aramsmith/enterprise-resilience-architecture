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
 * AgentChat — light Teams/Slack-style mock of an SRE Agent conversation.
 * Light background + dark text reads instantly as a real chat product
 * and contrasts strongly with the dark slide background.
 */
function AgentChat() {
  return (
    <div className={styles.chatWrap} aria-hidden="true">
      <svg className={styles.chat} viewBox="0 0 360 264">
        <defs>
          <linearGradient id="chatHeader" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          <filter id="chatShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* Panel surface (white) */}
        <rect x="0" y="0" width="360" height="264" rx="14" fill="#FFFFFF" />

        {/* Top header bar (blue) */}
        <path d="M0 14 a14 14 0 0 1 14 -14 h332 a14 14 0 0 1 14 14 v22 h-360 z" fill="url(#chatHeader)" />

        {/* App icon (white square with copilot logo) */}
        <rect x="12" y="9" width="20" height="20" rx="5" fill="#FFFFFF" />
        <image href="/copilot-logo.svg" x="14" y="11" width="16" height="16" />
        <text x="40" y="23" fontSize="11" fontWeight="700" fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif">Azure SRE Agent</text>

        {/* Live indicator */}
        <circle cx="328" cy="18" r="3.5" fill="#10B981" className={styles.chatLive} />
        <text x="338" y="22" fontSize="9.5" fontWeight="600" fill="#D1FAE5" fontFamily="system-ui, -apple-system, sans-serif">Live</text>

        {/* Subtle channel/thread chip below header */}
        <rect x="12" y="46" width="106" height="18" rx="4" fill="#F1F3F5" />
        <text x="22" y="59" fontSize="9" fontWeight="600" fill="#52606D" fontFamily="system-ui, -apple-system, sans-serif">#prod-incidents</text>
        <text x="348" y="59" fontSize="9" fill="#9AA5B1" textAnchor="end" fontFamily="ui-monospace, Menlo, monospace">02:14 CEST</text>

        {/* Alert message (red) */}
        <g transform="translate(0 74)">
          <rect x="12" y="0" width="336" height="34" rx="8" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1" />
          <circle cx="26" cy="17" r="9" fill="#DC2626" />
          <text x="26" y="21" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif">!</text>
          <text x="44" y="14" fontSize="10.5" fontWeight="800" fill="#991B1B" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="0.4">P1 · LATENCY SPIKE</text>
          <text x="44" y="27" fontSize="10" fill="#7F1D1D" fontFamily="system-ui, -apple-system, sans-serif">checkout-svc · P99 exceeds SLO</text>
        </g>

        {/* Agent reply */}
        <g transform="translate(0 118)">
          {/* Avatar */}
          <circle cx="22" cy="14" r="11" fill="#3B82F6" />
          <image href="/copilot-logo.svg" x="13" y="5" width="18" height="18" />

          {/* Name + timestamp line */}
          <text x="40" y="11" fontSize="10.5" fontWeight="700" fill="#1F2933" fontFamily="system-ui, -apple-system, sans-serif">SRE Agent</text>
          <text x="98" y="11" fontSize="9" fill="#9AA5B1" fontFamily="system-ui, -apple-system, sans-serif">just now</text>

          {/* Message bubble */}
          <rect x="40" y="18" width="306" height="62" rx="10" fill="#F1F5F9" />
          <text x="52" y="33" fontSize="10.5" fontWeight="600" fill="#1F2933" fontFamily="system-ui, -apple-system, sans-serif">Likely cause: SQL pool at 92% saturation.</text>
          <text x="52" y="48" fontSize="10" fill="#52606D" fontFamily="system-ui, -apple-system, sans-serif">Replicas 4 of 8 · P99 climbing since 02:11.</text>
          <text x="52" y="65" fontSize="10" fontWeight="700" fill="#2563EB" fontFamily="system-ui, -apple-system, sans-serif">Suggested: scale AKS to 8 replicas.</text>
        </g>

        {/* Action buttons (well-spaced, no overlap) */}
        <g transform="translate(0 210)">
          <rect x="40" y="0" width="148" height="28" rx="6" fill="#10B981" />
          <text x="114" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif">▶ Apply mitigation</text>

          <rect x="196" y="0" width="104" height="28" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.4" />
          <text x="248" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#2563EB" fontFamily="system-ui, -apple-system, sans-serif">Investigate</text>
        </g>

        {/* Confidence + typing on its own line */}
        <g transform="translate(0 248)">
          <g transform="translate(40 0)" className={styles.chatTyping}>
            <circle cx="0" cy="-4" r="2.4" fill="#3B82F6" />
            <circle cx="9" cy="-4" r="2.4" fill="#3B82F6" />
            <circle cx="18" cy="-4" r="2.4" fill="#3B82F6" />
          </g>
          <text x="64" y="0" fontSize="9" fill="#9AA5B1" fontFamily="system-ui, -apple-system, sans-serif">Continuing investigation…</text>
          <text x="348" y="0" textAnchor="end" fontSize="9" fill="#9AA5B1" fontFamily="ui-monospace, Menlo, monospace">confidence 0.84</text>
        </g>
      </svg>
    </div>
  )
}
