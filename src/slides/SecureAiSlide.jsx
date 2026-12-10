import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './SecureAiSlide.module.css'

const CONTROLS = [
  {
    id: 'identity',
    label: 'Managed identities',
    body: 'No secrets in agent code or prompts. Entra ID issues and rotates the credential.',
  },
  {
    id: 'least-privilege',
    label: 'Least privilege',
    body: 'Scope each agent and tool to one task. Read-only by default. Write actions follow the containment tiers.',
  },
  {
    id: 'mcp',
    label: 'Allow-listed, pinned MCP tools',
    body: 'Only approved MCP servers. Pin every version. Review each update like a code release.',
  },
  {
    id: 'gateway',
    label: 'Azure API Management as AI gateway',
    body: 'One front door for models and tools: authentication, quotas, content filters and policy.',
  },
  {
    id: 'logging',
    label: 'Log every invocation',
    body: 'Which agent called which tool, with what input and result. Stream it to Microsoft Sentinel.',
  },
  {
    id: 'defender',
    label: 'Defender for AI services',
    body: 'Detect jailbreak attempts, data leaks and suspicious use of AI workloads.',
  },
]

function AiGatewayIllustration() {
  return (
    <svg className={styles.diagram} viewBox="0 0 400 230" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="secureAiFlow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--green)" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
      </defs>

      {/* Flow lines */}
      <path id="secureAiIn" d="M 78 100 L 148 100" stroke="url(#secureAiFlow)" strokeWidth="2" strokeOpacity="0.6" fill="none" />
      <path id="secureAiOut1" d="M 252 100 Q 272 100 288 52" stroke="var(--accent)" strokeWidth="2" strokeOpacity="0.5" fill="none" />
      <path id="secureAiOut2" d="M 252 100 L 288 100" stroke="var(--accent)" strokeWidth="2" strokeOpacity="0.5" fill="none" />
      <path d="M 252 100 Q 272 100 288 148" stroke="var(--muted-foreground)" strokeWidth="2" strokeOpacity="0.35" strokeDasharray="4 4" fill="none" />
      <path d="M 200 128 L 200 176" stroke="var(--green)" strokeWidth="1.6" strokeDasharray="4 4" fill="none" className={styles.logLine} />

      {/* Agent */}
      <g transform="translate(46 100)">
        <path d="M 0 -32 L 28 -16 L 28 16 L 0 32 L -28 16 L -28 -16 Z" fill="var(--secondary)" stroke="var(--accent)" strokeWidth="2" />
        <circle cx="-8" cy="-4" r="3.2" fill="var(--green)" />
        <circle cx="8" cy="-4" r="3.2" fill="var(--green)" />
        <path d="M -9 9 Q 0 15 9 9" stroke="var(--green)" strokeWidth="2" fill="none" strokeLinecap="round" />
        <text x="0" y="50" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="1.8" fill="var(--green)">AGENT</text>
        <text x="0" y="63" textAnchor="middle" fontSize="8" fontWeight="600" letterSpacing="1" fill="var(--muted-foreground)">MANAGED ID</text>
      </g>

      {/* Gateway */}
      <g transform="translate(200 100)">
        <rect x="-52" y="-28" width="104" height="56" rx="10" fill="var(--secondary)" stroke="var(--accent)" strokeWidth="2" className={styles.gateway} />
        <text x="0" y="-4" textAnchor="middle" fontSize="10" fontWeight="800" letterSpacing="1.4" fill="var(--accent)">AI GATEWAY</text>
        <text x="0" y="12" textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing="0.6" fill="var(--muted-foreground)">API MANAGEMENT</text>
      </g>

      {/* Tools */}
      <g transform="translate(290 38)">
        <rect x="0" y="0" width="104" height="28" rx="14" fill="var(--accent)" fillOpacity="0.16" stroke="var(--accent)" strokeWidth="1.4" />
        <text x="14" y="18" fontSize="9.5" fontWeight="700" fill="var(--foreground)">MCP · v1.4.2</text>
        <text x="90" y="18" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--green)">✓</text>
      </g>
      <g transform="translate(290 86)">
        <rect x="0" y="0" width="104" height="28" rx="14" fill="var(--accent)" fillOpacity="0.16" stroke="var(--accent)" strokeWidth="1.4" />
        <text x="14" y="18" fontSize="9.5" fontWeight="700" fill="var(--foreground)">MCP · v2.0.1</text>
        <text x="90" y="18" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--green)">✓</text>
      </g>
      <g transform="translate(290 134)" className={styles.blocked}>
        <rect x="0" y="0" width="104" height="28" rx="14" fill="var(--secondary)" stroke="var(--muted-foreground)" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="14" y="18" fontSize="9.5" fontWeight="700" fill="var(--muted-foreground)">MCP · @latest</text>
        <text x="92" y="18" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--accent)">✕</text>
      </g>

      {/* Logs */}
      <g transform="translate(200 192)">
        <rect x="-62" y="-14" width="124" height="28" rx="8" fill="var(--secondary)" stroke="var(--green)" strokeOpacity="0.6" strokeWidth="1.2" />
        <text x="0" y="4" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1.2" fill="var(--green)">LOGS → SENTINEL</text>
      </g>

      {/* Packets */}
      <circle r="4" fill="var(--green)" className={styles.packet}>
        <animateMotion dur="3s" repeatCount="indefinite" keyTimes="0;0.4;1" keyPoints="0;1;1" calcMode="linear">
          <mpath href="#secureAiIn" />
        </animateMotion>
        <animate attributeName="opacity" dur="3s" repeatCount="indefinite" keyTimes="0;0.38;0.42;1" values="1;1;0;0" />
      </circle>
      <circle r="4" fill="var(--accent)" className={styles.packet}>
        <animateMotion dur="3s" repeatCount="indefinite" keyTimes="0;0.45;0.8;1" keyPoints="0;0;1;1" calcMode="linear">
          <mpath href="#secureAiOut1" />
        </animateMotion>
        <animate attributeName="opacity" dur="3s" repeatCount="indefinite" keyTimes="0;0.44;0.46;0.8;0.82;1" values="0;0;1;1;0;0" />
      </circle>
    </svg>
  )
}

export default function SecureAiSlide({ index }) {
  return (
    <Slide index={index} className={styles.secureAi}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headText}>
            <Editable as="p" id="secureAi.eyebrow" className={styles.eyebrow}>
              Respond · Secure our own AI
            </Editable>
            <Editable as="h2" id="secureAi.title" className={styles.title}>
              Secure the defenders’ AI
            </Editable>
            <p className={styles.lead}>
              <Editable as="span" id="secureAi.leadA" className={styles.leadA}>
                Agents and MCP tools are privileged identities that run untrusted code.
              </Editable>{' '}
              <Editable as="span" id="secureAi.leadB" className={styles.leadB}>
                Govern them like admins, not like apps.
              </Editable>
            </p>
          </div>
          <div className={styles.diagramStage} aria-hidden="true">
            <AiGatewayIllustration />
          </div>
        </header>

        <div className={styles.evidence}>
          <div className={styles.stat}>
            <Editable as="span" id="secureAi.evidence.statValue" className={styles.statValue}>
              ~800%
            </Editable>
            <Editable as="p" id="secureAi.evidence.statLabel" className={styles.statLabel}>
              rise in exploit attempts against AI software, Q1 → Q3 2026
            </Editable>
          </div>
          <span className={styles.evidenceDivider} aria-hidden="true" />
          <div className={styles.stat}>
            <Editable as="span" id="secureAi.evidence.poisonValue" className={styles.statValueText}>
              MCP tool poisoning
            </Editable>
            <Editable as="p" id="secureAi.evidence.poisonLabel" className={styles.statLabel}>
              attempted against AI tooling. Attackers target the tools agents trust.
            </Editable>
          </div>
          <Editable as="p" id="secureAi.evidence.source" className={styles.evidenceSource}>
            Source: AWS MadPot honeypot sensors, 3 Dec 2026
          </Editable>
        </div>

        <EditableList
          id="secureAi.controls"
          items={CONTROLS}
          keyOf={(c) => c.id}
          className={styles.cards}
          itemClassName={styles.card}
        >
          {(c) => (
            <>
              <Editable as="h3" id={`secureAi.controls.${c.id}.label`} className={styles.cardLabel}>
                {c.label}
              </Editable>
              <Editable as="p" id={`secureAi.controls.${c.id}.body`} multiline className={styles.cardBody}>
                {c.body}
              </Editable>
            </>
          )}
        </EditableList>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="secureAi.footer">Enterprise Resilience · Respond · Secure our own AI</Editable>} />
    </Slide>
  )
}
