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
      { id: 'b3', text: 'Reasons over telemetry like a senior SRE' },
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
                Azure SRE Agent reads the platform like a senior SRE, triages in seconds, and hands off to your engineers with the receipts.
              </Editable>
            </p>
          </div>
          <AgentBadge />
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

        {/* Orbital rings */}
        <circle cx="110" cy="110" r="78" fill="none" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="2 6" />
        <circle cx="110" cy="110" r="62" fill="none" stroke="var(--accent)" strokeOpacity="0.4" strokeWidth="1" />

        {/* Core hex */}
        <polygon
          points="110,38 168,72 168,148 110,182 52,148 52,72"
          fill="url(#sreCore)"
          fillOpacity="0.18"
          stroke="url(#sreCore)"
          strokeWidth="1.8"
          className={styles.badgeCore}
        />

        {/* Signal nodes */}
        <g className={styles.badgeNodes}>
          <circle cx="110" cy="32" r="4" fill="var(--accent)" />
          <circle cx="178" cy="74" r="4" fill="var(--accent)" />
          <circle cx="178" cy="146" r="4" fill="var(--accent)" />
          <circle cx="110" cy="188" r="4" fill="var(--accent)" />
          <circle cx="42" cy="146" r="4" fill="var(--accent)" />
          <circle cx="42" cy="74" r="4" fill="var(--accent)" />
        </g>

        {/* Inner core: Copilot logo on dark plate */}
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
