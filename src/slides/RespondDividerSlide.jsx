import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import Reveal from '../components/Reveal.jsx'
import styles from './SectionDividerSlide.module.css'
import r from './RespondDividerSlide.module.css'

/**
 * RESPOND — Detect-to-contain animation.
 * An alert pulse travels to a containment shield while a stopwatch arc
 * fills from DETECT to CONTAIN. All synced parts share one 6 s SMIL loop.
 */
const LOOP = '6s'
const RING_R = 88
const RING_C = 2 * Math.PI * RING_R
const RING_END = RING_C * (1 - 300 / 360)

const CLOCKS = [
  { id: 'detect', label: 'DETECT', lit: true },
  { id: 'isolate', label: 'ISOLATE', lit: true },
  { id: 'restore', label: 'RESTORE', lit: false },
  { id: 'verify', label: 'VERIFY', lit: false },
]

export default function RespondDividerSlide({ index }) {
  return (
    <Slide index={index} className={styles.divider}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orbA}`} />
      <div className={`orb ${styles.orbB}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.heroWrap}>
          <svg className={`${styles.hero} ${r.hero}`} viewBox="0 0 720 460" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <linearGradient id="respondPulsePath" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--green)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
              <radialGradient id="respondHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
                <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.05" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="respondShieldFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.55" />
                <stop offset="100%" stopColor="var(--cyan)" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Pulse path: alert -> shield, arcing over the stopwatch */}
            <path
              id="respondPulse"
              d="M 168 222 Q 360 30 552 222"
              stroke="url(#respondPulsePath)"
              strokeWidth="2.5"
              strokeOpacity="0.45"
              strokeDasharray="5 6"
              fill="none"
              className={r.pulsePath}
            />

            {/* Alert source */}
            <g transform="translate(128 250)">
              <circle r="34" fill="none" stroke="var(--accent)" strokeWidth="2" className={`${r.ripple} ${r.rippleA}`} />
              <circle r="34" fill="none" stroke="var(--accent)" strokeWidth="2" className={`${r.ripple} ${r.rippleB}`} />
              <circle r="38" fill="var(--secondary)" stroke="var(--accent)" strokeWidth="1.8" />
              <path d="M 0 -20 L 20 15 L -20 15 Z" fill="var(--accent)" fillOpacity="0.2" stroke="var(--accent)" strokeWidth="2.4" strokeLinejoin="round" />
              <line x1="0" y1="-7" x2="0" y2="4" stroke="var(--green)" strokeWidth="3" strokeLinecap="round" />
              <circle cx="0" cy="10" r="1.9" fill="var(--green)" />
              <text x="0" y="66" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="2.4" fill="var(--green)">ALERT</text>
            </g>

            {/* Stopwatch */}
            <circle cx="360" cy="268" r="118" fill="url(#respondHalo)" />
            <g>
              <rect x="348" y="152" width="24" height="12" rx="3" fill="var(--secondary)" stroke="var(--accent)" strokeWidth="1.4" />
              <line x1="360" y1="164" x2="360" y2="176" stroke="var(--accent)" strokeWidth="3" />
              <circle cx="360" cy="268" r={RING_R + 12} fill="var(--secondary)" stroke="var(--border)" strokeWidth="1.2" />
              <circle cx="360" cy="268" r={RING_R} fill="none" stroke="var(--border)" strokeWidth="7" />
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1="360"
                  y1={268 - RING_R + 14}
                  x2="360"
                  y2={268 - RING_R + (i % 3 === 0 ? 26 : 20)}
                  stroke="var(--muted-foreground)"
                  strokeOpacity={i % 3 === 0 ? 0.8 : 0.4}
                  strokeWidth={i % 3 === 0 ? 2.2 : 1.4}
                  transform={`rotate(${i * 30} 360 268)`}
                />
              ))}
              {/* Detect -> contain arc */}
              <circle
                cx="360"
                cy="268"
                r={RING_R}
                fill="none"
                stroke="url(#respondPulsePath)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={RING_C}
                strokeDashoffset={RING_C}
                transform="rotate(-90 360 268)"
                className={r.arc}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  dur={LOOP}
                  repeatCount="indefinite"
                  keyTimes="0;0.5;0.92;1"
                  values={`${RING_C};${RING_END};${RING_END};${RING_C}`}
                />
              </circle>
              {/* Sweep hand */}
              <g>
                <line x1="360" y1="268" x2="360" y2="196" stroke="var(--foreground)" strokeWidth="3" strokeLinecap="round" />
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  dur={LOOP}
                  repeatCount="indefinite"
                  keyTimes="0;0.5;0.92;1"
                  values="0 360 268;300 360 268;300 360 268;0 360 268"
                />
              </g>
              <circle cx="360" cy="268" r="6" fill="var(--accent)" />
              <text x="360" y="318" textAnchor="middle" fontSize="9.5" fontWeight="700" letterSpacing="2" fill="var(--muted-foreground)">TIME TO CONTAIN</text>
            </g>

            {/* Containment shield */}
            <g transform="translate(592 250)">
              <circle r="46" fill="none" stroke="var(--accent)" strokeWidth="2" opacity="0">
                <animate attributeName="r" dur={LOOP} repeatCount="indefinite" keyTimes="0;0.5;0.75;1" values="46;46;82;82" />
                <animate attributeName="opacity" dur={LOOP} repeatCount="indefinite" keyTimes="0;0.49;0.52;0.75;1" values="0;0;0.8;0;0" />
              </circle>
              <path
                d="M 0 -50 L 40 -34 L 40 4 Q 40 36 0 54 Q -40 36 -40 4 L -40 -34 Z"
                fill="url(#respondShieldFill)"
                stroke="var(--accent)"
                strokeWidth="2.4"
                fillOpacity="0.25"
              >
                <animate attributeName="fill-opacity" dur={LOOP} repeatCount="indefinite" keyTimes="0;0.48;0.54;0.92;1" values="0.25;0.25;1;1;0.25" />
              </path>
              <path
                d="M -16 2 L -4 14 L 18 -12"
                fill="none"
                stroke="var(--foreground)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="60"
                strokeDashoffset="60"
              >
                <animate attributeName="stroke-dashoffset" dur={LOOP} repeatCount="indefinite" keyTimes="0;0.5;0.6;0.92;1" values="60;60;0;0;60" />
              </path>
              <text x="0" y="82" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="2.4" fill="var(--green)">CONTAIN</text>
            </g>

            {/* Alert pulse */}
            <circle r="7" fill="var(--green)" className={r.packet}>
              <animateMotion dur={LOOP} repeatCount="indefinite" keyTimes="0;0.5;1" keyPoints="0;1;1" calcMode="linear">
                <mpath href="#respondPulse" />
              </animateMotion>
              <animate attributeName="opacity" dur={LOOP} repeatCount="indefinite" keyTimes="0;0.47;0.5;1" values="1;1;0;0" />
            </circle>

            {/* Four clocks: Respond owns the first two */}
            {CLOCKS.map((c, i) => {
              const x = 134 + i * 118
              return (
                <g key={c.id} transform={`translate(${x} 428)`}>
                  <rect
                    x="0"
                    y="-15"
                    width="100"
                    height="30"
                    rx="15"
                    fill={c.lit ? 'var(--accent)' : 'var(--secondary)'}
                    fillOpacity={c.lit ? 0.2 : 1}
                    stroke={c.lit ? 'var(--accent)' : 'var(--border)'}
                    strokeWidth="1.2"
                  />
                  <text
                    x="50"
                    y="5"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    letterSpacing="1.6"
                    fill={c.lit ? 'var(--green)' : 'var(--muted-foreground)'}
                    opacity={c.lit ? 1 : 0.6}
                  >
                    {c.label}
                  </text>
                  {i < CLOCKS.length - 1 && (
                    <path d="M 104 0 L 114 0" stroke="var(--muted-foreground)" strokeOpacity="0.5" strokeWidth="1.6" />
                  )}
                </g>
              )
            })}
          </svg>
        </div>

        <div className={styles.textBlock}>
          <Reveal index={index} delay={120} from="up">
            <Editable as="p" id="respondDivider.kicker" className={styles.kicker}>
              Phase 02
            </Editable>
          </Reveal>
          <Reveal index={index} delay={240} from="up">
            <h2 className={styles.statement}>
              <Editable as="span" id="respondDivider.titleA" className={styles.statementA}>
                Respond
              </Editable>{' '}
              <Editable as="span" id="respondDivider.titleB" className={`${styles.statementB} ${r.statementB}`}>
                at machine speed.
              </Editable>
            </h2>
          </Reveal>
          <Reveal index={index} delay={380} from="up">
            <Editable as="p" id="respondDivider.sub" className={`${styles.statementSub} ${r.sub}`}>
              Decide in advance. Contain in seconds. Rehearse against a real adversary.
            </Editable>
          </Reveal>
          <Reveal index={index} delay={520} from="up">
            <blockquote className={r.quote}>
              <Editable as="span" id="respondDivider.quote" className={r.quoteText}>
                “Speed is the new perimeter.”
              </Editable>
              <Editable as="span" id="respondDivider.quoteBy" className={r.quoteBy}>
                — Marco Pereira, Capgemini
              </Editable>
            </blockquote>
          </Reveal>
        </div>
      </div>

      <SlideCounter />
      <BottomBar text={<Editable as="span" id="respondDivider.footer">Enterprise Resilience · Phase 2 of 4</Editable>} />
    </Slide>
  )
}
