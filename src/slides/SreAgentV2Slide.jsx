import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import { useEffect, useRef, useState } from 'react'
import SlideCounter from '../components/SlideCounter.jsx'
import { useSlideActive } from '../hooks/useSlideActive.js'
import styles from './SreAgentSlide.module.css'
import v2 from './SreAgentV2Slide.module.css'

const CARDS = [
  {
    id: 'what',
    number: '01',
    label: 'What it is',
    bullets: [
      { id: 'b1', text: 'Microsoft AI agent built for Azure reliability work' },
      { id: 'b2', text: 'Reads Azure Monitor and Service Health signals' },
      { id: 'b3', text: 'Always on — first responder around the clock' },
    ],
  },
  {
    id: 'help',
    number: '02',
    label: 'How it helps',
    bullets: [
      { id: 'b1', text: 'Triages in seconds, with explainable evidence' },
      { id: 'b2', text: 'Proposes safe, scoped mitigations' },
      { id: 'b3', text: 'Hands back to humans with full context' },
    ],
  },
  {
    id: 'guardrails',
    number: '03',
    label: 'Guardrails',
    bullets: [
      { id: 'b1', text: 'Least-privilege managed identity' },
      { id: 'b2', text: 'Every action logged and auditable' },
      { id: 'b3', text: 'Production changes follow the approval tiers' },
    ],
  },
]

const TIERS = [
  { id: 'tier1', tier: 'Tier 1', mode: 'Autonomous', rule: 'Act now. Tell people after.' },
  { id: 'tier2', tier: 'Tier 2', mode: 'Notify and veto', rule: 'Act unless a human says stop.' },
  { id: 'tier3', tier: 'Tier 3', mode: 'Named approver', rule: 'A human decides. This demo.', current: true },
]

export default function SreAgentV2Slide({ index }) {
  return (
    <Slide index={index} className={styles.sreAgent}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} ${v2.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headText}>
            <Editable as="p" id="sreV2.eyebrow" className={styles.eyebrow}>
              Modern operations
            </Editable>
            <Editable as="h2" id="sreV2.title" className={styles.title}>
              Azure SRE Agent — AI joins the on-call rotation, inside guardrails
            </Editable>
            <p className={styles.lead}>
              <Editable as="span" id="sreV2.leadA" className={styles.leadA}>
                A teammate, not a replacement.
              </Editable>{' '}
              <Editable as="span" id="sreV2.leadB" className={styles.leadB}>
                The agent triages in seconds and proposes a fix. A named human approves any change with business impact.
              </Editable>
            </p>
          </div>
          <div className={styles.heroStack}>
            <AgentChat slideIndex={index} />
            <Editable as="p" id="sreV2.demoNote" className={v2.demoNote}>
              Illustrative demo scenario. Timings are not a benchmark.
            </Editable>
          </div>
        </header>

        <EditableList
          id="sreV2.cards"
          items={CARDS}
          keyOf={(c) => c.id}
          className={styles.cards}
          itemClassName={`${styles.card} ${v2.card}`}
        >
          {(c) => (
            <>
              <div className={styles.cardHead}>
                <span className={styles.cardNumber} aria-hidden="true">{c.number}</span>
                <Editable as="h3" id={`sreV2.cards.${c.id}.label`} className={styles.cardLabel}>
                  {c.label}
                </Editable>
              </div>
              <ul className={styles.bulletList}>
                {c.bullets.map((b) => (
                  <li key={b.id} className={styles.bulletItem}>
                    <Editable as="span" id={`sreV2.cards.${c.id}.bullets.${b.id}`} className={styles.bulletText}>
                      {b.text}
                    </Editable>
                  </li>
                ))}
              </ul>
            </>
          )}
        </EditableList>

        <div className={v2.tierStrip}>
          <div className={v2.tierHead}>
            <Editable as="span" id="sreV2.tiers.label" className={v2.tierLabel}>
              Approval tiers
            </Editable>
            <Editable as="span" id="sreV2.tiers.note" className={v2.tierNote}>
              As set on the containment slide
            </Editable>
          </div>
          <EditableList
            id="sreV2.tiers"
            items={TIERS}
            keyOf={(t) => t.id}
            className={v2.tiers}
            itemClassName={v2.tierItem}
          >
            {(t) => (
              <div className={`${v2.tier} ${t.current ? v2.tierCurrent : ''}`}>
                <Editable as="span" id={`sreV2.tiers.${t.id}.tier`} className={v2.tierName}>
                  {t.tier}
                </Editable>
                <div className={v2.tierText}>
                  <Editable as="span" id={`sreV2.tiers.${t.id}.mode`} className={v2.tierMode}>
                    {t.mode}
                  </Editable>
                  <Editable as="span" id={`sreV2.tiers.${t.id}.rule`} className={v2.tierRule}>
                    {t.rule}
                  </Editable>
                </div>
              </div>
            )}
          </EditableList>
        </div>

        <div className={`${styles.callout} ${v2.callout}`}>
          <span className={styles.calloutLabel} aria-hidden="true">Bottom line</span>
          <p className={styles.calloutText}>
            <Editable as="span" id="sreV2.calloutA" className={styles.calloutA}>
              AI handles the first ten minutes.
            </Editable>{' '}
            <Editable as="span" id="sreV2.calloutB" className={styles.calloutB}>
              A named human owns the decision.
            </Editable>
          </p>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="sreV2.footer">Enterprise Resilience · AI-augmented SRE with guardrails</Editable>} />
    </Slide>
  )
}

function AgentChat({ slideIndex }) {
  const { activations } = useSlideActive(slideIndex)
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

  useEffect(() => {
    if (!applied) return
    const delays = [350, 1300, 2400, 3500, 4400, 5400]
    delays.forEach((d, i) => {
      const id = setTimeout(() => setSteps(i + 1), d)
      timersRef.current.push(id)
    })
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id))
      timersRef.current = []
    }
  }, [applied])

  // Keep the first frame anchored at the top; follow new messages only after approval.
  useEffect(() => {
    if (!applied) return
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
      <div className={`${styles.chat} ${v2.chat}`} role="region" aria-label="Azure SRE Agent chat preview (demo scenario)">
        <div className={styles.chatHeader}>
          <span className={styles.chatAppIcon}>
            <img src={`${import.meta.env.BASE_URL}azure-sre-agent.png`} alt="" width="20" height="20" />
          </span>
          <span className={styles.chatTitle}>Azure SRE Agent</span>
          <span className={v2.demoPill}>Demo scenario</span>
          <span className={styles.chatLive}>
            <span className={styles.chatLiveDot} aria-hidden="true" />
            Live
          </span>
        </div>

        <div className={styles.chatBody} ref={scrollRef}>
          <div className={styles.chatMeta}>
            <span className={styles.chatChannel}>#prod-incidents</span>
            <span className={styles.chatTime}>02:14 CEST</span>
          </div>

          <div className={styles.chatAlert}>
            <span className={styles.chatAlertBadge} aria-hidden="true">!</span>
            <div>
              <div className={styles.chatAlertTitle}>P1 · HTTP 500 SPIKE</div>
              <div className={styles.chatAlertSub}>orders-api · 500s climbing past SLO since 02:11</div>
            </div>
          </div>

          <ChatMessage author="SRE Agent" timestamp="just now">
            <div>Root cause: <strong>Cosmos DB role assignment missing</strong> for the workload identity.</div>
            <div className={`${styles.chatMuted} ${v2.muted}`}>
              App logs: <code>403 Forbidden</code> on every Cosmos call · change-tracking shows Bicep deploy <code>orders-infra</code> at 02:09 removed <code>cosmosRoleAssignment</code> · pod restart at 02:10 cleared the cached UAMI token, so fresh requests hit the RBAC gap.
            </div>
            <div className={styles.chatSuggest}>Suggested: recreate <em>Cosmos DB Built-in Data Contributor</em> for UAMI <code>orders-api-uami</code> on <code>orders-db</code>.</div>
          </ChatMessage>

          {!applied && (
            <>
              <div className={v2.approvalNotice}>
                <span className={v2.approvalTier}>Tier 3</span>
                Production RBAC change · needs a named approver
              </div>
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
            </>
          )}

          {applied && (
            <>
              <ChatMessage author="aram.smith · approver" timestamp="02:14" user>
                <div>Approved: apply mitigation ✓</div>
                <div className={v2.approvalStamp}>Tier 3 · named human approval · logged</div>
              </ChatMessage>

              {steps >= 1 && (
                <ChatMessage author="SRE Agent" timestamp="02:14">
                  <div className={styles.chatRunning}>
                    <span className={styles.spinner} aria-hidden="true" />
                    Approval received. Creating role assignment — <code>Data Contributor</code> → <code>orders-api-uami</code> → <code>orders-db</code>.
                  </div>
                </ChatMessage>
              )}

              {steps >= 2 && (
                <ChatMessage author="SRE Agent" timestamp="02:15">
                  <div>Assignment active. Rolling pod restart on <code>orders-api</code> to refresh the UAMI token cache (0 / 4).</div>
                </ChatMessage>
              )}

              {steps >= 3 && (
                <ChatMessage author="SRE Agent" timestamp="02:16">
                  <div>403 rate dropping <strong>94% → 0%</strong>. HTTP 500s returning to baseline.</div>
                </ChatMessage>
              )}

              {steps >= 4 && (
                <ChatMessage author="SRE Agent" timestamp="02:17" success>
                  <div className={styles.chatSuccess}>
                    <span className={styles.chatCheck} aria-hidden="true">✓</span>
                    <strong>System healthy.</strong> Auth restored. No data loss.
                  </div>
                </ChatMessage>
              )}

              {steps >= 5 && (
                <div className={styles.chatResolved}>
                  <span className={styles.chatResolvedDot} aria-hidden="true" />
                  <span>
                    Demo scenario resolved in <strong>3m 04s</strong> · human-approved fix · postmortem drafted · Bicep guardrail PR opened to prevent role-assignment drift
                  </span>
                </div>
              )}

              {steps >= 6 && (
                <div className={styles.rcaCard} aria-label="Root cause analysis">
                  <div className={styles.rcaHeader}>
                    <span className={styles.rcaTitle}>ROOT CAUSE ANALYSIS</span>
                    <span className={styles.rcaConfidence}>CONFIDENCE: HIGH</span>
                  </div>

                  <div className={styles.rcaSection}>
                    <div className={styles.rcaLabel}>Problem</div>
                    <div className={styles.rcaText}>HTTP 500 errors on <code>orders-api</code></div>
                  </div>

                  <div className={styles.rcaSection}>
                    <div className={styles.rcaLabel}>Root cause</div>
                    <div className={styles.rcaText}>
                      Managed identity <code>orders-api-uami</code> lost its data role on Cosmos DB <code>orders-db</code>
                    </div>
                  </div>

                  <div className={styles.rcaSection}>
                    <div className={styles.rcaLabel}>Why</div>
                    <ul className={styles.rcaList}>
                      <li>Commit <code>abc123</code> removed the Cosmos DB Built-in Data Contributor role assignment</li>
                      <li>Bicep deploy <code>orders-infra</code> ran without the <code>cosmosRoleAssignment</code> block</li>
                      <li>App's <code>DefaultAzureCredential</code> can no longer authenticate to Cosmos DB</li>
                    </ul>
                  </div>

                  <div className={styles.rcaSection}>
                    <div className={styles.rcaLabel}>Evidence</div>
                    <ol className={styles.rcaList}>
                      <li>Pod logs: <code>403 Forbidden — user does not have permission</code></li>
                      <li>Deployment timeline: role removal → Bicep deploy → app failures</li>
                      <li>Git history: role assignment present in previous version</li>
                      <li>Application Insights: error rate on <code>orders-api</code> spiked after deploy</li>
                    </ol>
                  </div>

                  <div className={styles.rcaSection}>
                    <div className={styles.rcaLabel}>Mitigation</div>
                    <ul className={styles.rcaList}>
                      <li>Role assignment recreated after Tier 3 approval by a named human</li>
                      <li>Guardrail PR opened so drift is caught before deploy</li>
                    </ul>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className={styles.chatFooter}>
          {!applied ? (
            <>
              <span className={styles.chatTyping} aria-hidden="true">
                <span /><span /><span />
              </span>
              <span className={styles.chatFooterText}>Waiting for named approver…</span>
              <span className={styles.chatConfidence}>confidence 0.86</span>
            </>
          ) : steps < 5 ? (
            <>
              <span className={styles.chatTyping} aria-hidden="true">
                <span /><span /><span />
              </span>
              <span className={styles.chatFooterText}>Executing approved mitigation…</span>
              <span className={styles.chatConfidence}>human-approved · Tier 3</span>
            </>
          ) : (
            <>
              <span className={`${styles.chatFooterText} ${v2.footerResolved}`}>✓ Resolved · human-approved</span>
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
          <img src={`${import.meta.env.BASE_URL}azure-sre-agent.png`} alt="" width="22" height="22" />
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
