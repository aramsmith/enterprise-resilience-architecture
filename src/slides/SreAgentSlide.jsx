import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import { useEffect, useRef, useState } from 'react'
import SlideCounter from '../components/SlideCounter.jsx'
import { useSlideActive } from '../hooks/useSlideActive.js'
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
            <AgentChat slideIndex={index} />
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

function AgentChat({ slideIndex }) {
  const { isActive, activations } = useSlideActive(slideIndex)
  const [applied, setApplied] = useState(false)
  const [steps, setSteps] = useState(0)
  const scrollRef = useRef(null)
  const timersRef = useRef([])

  // Reset to fresh state every time the slide becomes active again
  useEffect(() => {
    setApplied(false)
    setSteps(0)
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []
  }, [activations])

  // When applied, reveal resolution messages one-by-one
  useEffect(() => {
    if (!applied) return
    const delays = [350, 1300, 2400, 3500, 4400]
    delays.forEach((d, i) => {
      const id = setTimeout(() => setSteps(i + 1), d)
      timersRef.current.push(id)
    })
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id))
      timersRef.current = []
    }
  }, [applied])

  // Auto-scroll to bottom as new messages appear
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [steps, applied])

  const handleApply = () => {
    if (applied) return
    setApplied(true)
  }

  return (
    <div className={styles.chatWrap}>
      <div className={styles.chat} role="region" aria-label="Azure SRE Agent chat preview">
        {/* Header */}
        <div className={styles.chatHeader}>
          <span className={styles.chatAppIcon}>
            <img src="/azure-sre-agent.png" alt="" width="20" height="20" />
          </span>
          <span className={styles.chatTitle}>Azure SRE Agent</span>
          <span className={styles.chatLive}>
            <span className={styles.chatLiveDot} aria-hidden="true" />
            Live
          </span>
        </div>

        {/* Body (scrolling) */}
        <div className={styles.chatBody} ref={scrollRef}>
          <div className={styles.chatMeta}>
            <span className={styles.chatChannel}>#prod-incidents</span>
            <span className={styles.chatTime}>02:14 CEST</span>
          </div>

          {/* Alert */}
          <div className={styles.chatAlert}>
            <span className={styles.chatAlertBadge} aria-hidden="true">!</span>
            <div>
              <div className={styles.chatAlertTitle}>P1 · COSMOS DB THROTTLING</div>
              <div className={styles.chatAlertSub}>orders-prod · 429 rate climbing past SLO</div>
            </div>
          </div>

          {/* Initial agent triage */}
          <ChatMessage author="SRE Agent" timestamp="just now">
            <div>Root cause: <strong>RU/s saturated</strong> on <code>orders-prod</code>.</div>
            <div className={styles.chatMuted}>Provisioned 4,000 RU/s · demand peaking ~6,800 · hot partition <code>tenant-acme</code> = 62% of traffic.</div>
            <div className={styles.chatSuggest}>Suggested: raise autoscale max from 4K → 10K RU/s.</div>
          </ChatMessage>

          {/* Action row (only shown before apply) */}
          {!applied && (
            <div className={styles.chatActions}>
              <button
                type="button"
                className={styles.chatBtnPrimary}
                onClick={handleApply}
              >
                <span aria-hidden="true">▶</span> Apply mitigation
              </button>
              <button type="button" className={styles.chatBtnGhost}>
                Investigate
              </button>
            </div>
          )}

          {/* After-apply sequence */}
          {applied && (
            <>
              <ChatMessage author="aram.smith" timestamp="02:14" user>
                <div>Apply mitigation ✓</div>
              </ChatMessage>

              {steps >= 1 && (
                <ChatMessage author="SRE Agent" timestamp="02:14">
                  <div className={styles.chatRunning}>
                    <span className={styles.spinner} aria-hidden="true" />
                    Scaling Cosmos DB <code>orders-prod</code> autoscale: 4,000 → 10,000 RU/s.
                  </div>
                </ChatMessage>
              )}

              {steps >= 2 && (
                <ChatMessage author="SRE Agent" timestamp="02:15">
                  <div>New capacity provisioned. 429 rate dropping <strong>18% → 2%</strong>.</div>
                </ChatMessage>
              )}

              {steps >= 3 && (
                <ChatMessage author="SRE Agent" timestamp="02:16">
                  <div>P99 read latency recovering (<strong>380 ms → 28 ms</strong>).</div>
                </ChatMessage>
              )}

              {steps >= 4 && (
                <ChatMessage author="SRE Agent" timestamp="02:17" success>
                  <div className={styles.chatSuccess}>
                    <span className={styles.chatCheck} aria-hidden="true">✓</span>
                    <strong>System healthy.</strong> Throttling cleared. No customer impact.
                  </div>
                </ChatMessage>
              )}

              {steps >= 5 && (
                <div className={styles.chatResolved}>
                  <span className={styles.chatResolvedDot} aria-hidden="true" />
                  Incident resolved in <strong>2m 47s</strong> · postmortem auto-drafted · hot-partition follow-up filed
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer meta */}
        <div className={styles.chatFooter}>
          {!applied ? (
            <>
              <span className={styles.chatTyping} aria-hidden="true">
                <span /><span /><span />
              </span>
              <span className={styles.chatFooterText}>Continuing investigation…</span>
              <span className={styles.chatConfidence}>confidence 0.86</span>
            </>
          ) : steps < 5 ? (
            <>
              <span className={styles.chatTyping} aria-hidden="true">
                <span /><span /><span />
              </span>
              <span className={styles.chatFooterText}>Executing mitigation…</span>
              <span className={styles.chatConfidence}>auto-applied</span>
            </>
          ) : (
            <>
              <span className={styles.chatFooterText} style={{ color: '#10B981', fontWeight: 700 }}>✓ Resolved</span>
              <span className={styles.chatConfidence}>confidence 0.97</span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function ChatMessage({ author, timestamp, user, success, children }) {
  return (
    <div className={`${styles.chatMsg} ${user ? styles.chatMsgUser : ''} ${success ? styles.chatMsgSuccess : ''}`}>
      <div className={`${styles.chatAvatar} ${user ? styles.chatAvatarUser : ''}`} aria-hidden="true">
        {user ? (
          <span className={styles.chatAvatarInitial}>A</span>
        ) : (
          <img src="/azure-sre-agent.png" alt="" width="22" height="22" />
        )}
      </div>
      <div className={styles.chatMsgBody}>
        <div className={styles.chatMsgHead}>
          <span className={styles.chatMsgAuthor}>{author}</span>
          <span className={styles.chatMsgTime}>{timestamp}</span>
        </div>
        <div className={`${styles.chatBubble} ${user ? styles.chatBubbleUser : ''} ${success ? styles.chatBubbleSuccess : ''}`}>
          {children}
        </div>
      </div>
    </div>
  )
}
