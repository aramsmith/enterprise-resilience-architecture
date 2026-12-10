import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './ClosingSlide.module.css'
import v2 from './ClosingV2Slide.module.css'

const TAKEAWAYS = [
  {
    id: 'mvc-mirp',
    title: 'Define MVC and MIRP first',
    bullets: [
      'Business-led, IT-engineered',
      'Defend the smallest surface that must survive',
    ],
  },
  {
    id: 'speed',
    title: 'Measure speed, not only RTO',
    bullets: [
      'Four clocks: detect → isolate → restore → verify',
      'Minutes is the leading edge, not the median',
    ],
  },
  {
    id: 'practice',
    title: 'Practice against an adversary',
    bullets: [
      'Pre-approved containment, rehearsed recovery',
      'Unpractised resilience drifts to zero',
    ],
  },
]

const NEXT_STEPS = [
  { id: 'clocks', text: 'Measure your four clocks: detect → isolate → restore → verify' },
  { id: 'tiers', text: 'Approve containment tiers at board level' },
  { id: 'expiry', text: 'Put expiry dates on exposure' },
  { id: 'tenant', text: 'Build the recovery tenant — “company in a box”' },
  { id: 'drills', text: 'Run adversarial drills' },
]

const NODES = [
  { x: 120, label: 'PROTECT', sub: 'Define MVC' },
  { x: 340, label: 'RESPOND', sub: 'Contain in tiers' },
  { x: 560, label: 'RECOVER', sub: 'Drill MIRP' },
  { x: 780, label: 'IMPROVE', sub: 'Measure clocks' },
]

function JourneyIllustration() {
  return (
    <svg
      className={`${styles.journey} ${v2.journey}`}
      viewBox="0 0 900 140"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Continuous resilience cycle — Protect, Respond, Recover, Improve, repeat"
    >
      <defs>
        <linearGradient id="journeyV2Stroke" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.85" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id="journeyV2Halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
          <stop offset="60%" stopColor="var(--accent)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <marker
          id="cycleV2Arrow"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent)" />
        </marker>
      </defs>

      <ellipse cx="450" cy="70" rx="420" ry="50" fill="url(#journeyV2Halo)" className={styles.journeyHalo} />

      <path
        id="cycleV2Path"
        d="M 120 60 C 200 30, 260 30, 340 60 C 420 90, 480 90, 560 60 C 640 30, 700 30, 780 60 C 880 80, 860 128, 600 128 C 360 132, 180 128, 60 122 C 0 100, 30 68, 120 60 Z"
        fill="none"
        stroke="url(#journeyV2Stroke)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="6 4"
      />

      <path d="M 444 82 L 452 82" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#cycleV2Arrow)" opacity="0.9" />
      <path d="M 220 130 L 210 129" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#cycleV2Arrow)" opacity="0.9" />

      {NODES.map((n, i) => (
        <g key={n.label} className={`${styles.node} ${styles[`node${i}`] || v2.node3}`} transform={`translate(${n.x} 60)`}>
          <circle r="14" fill="#0e1116" stroke="var(--accent)" strokeWidth="1.6" />
          <circle r="5" fill="var(--accent)" />
          <text y="-22" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--accent)" letterSpacing="1.4" fontFamily="system-ui, sans-serif">{n.label}</text>
          <text y="34" textAnchor="middle" fontSize="10" fontWeight="600" fill="color-mix(in srgb, #ffffff 78%, transparent)" letterSpacing="0.6" fontFamily="system-ui, sans-serif">{n.sub}</text>
        </g>
      ))}

      <circle r="4.5" fill="var(--accent)" className={styles.pulse}>
        <animateMotion dur="10s" repeatCount="indefinite" rotate="auto">
          <mpath href="#cycleV2Path" />
        </animateMotion>
      </circle>
    </svg>
  )
}

export default function ClosingV2Slide({ index }) {
  return (
    <Slide index={index} className={styles.closing}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} ${v2.body} content-frame content-gutter`}>
        <section className={`${styles.hero} ${v2.hero}`}>
          <Editable as="p" id="closingV2.eyebrow" className={styles.eyebrow}>
            Closing thoughts
          </Editable>
          <Editable as="h2" id="closingV2.title" className={`${styles.title} ${v2.title}`}>
            Resilience is a journey, not a project.
          </Editable>
          <p className={`${styles.lead} ${v2.lead}`}>
            <Editable as="span" id="closingV2.leadA" className={styles.leadA}>
              Start with what must survive,
            </Editable>{' '}
            <Editable as="span" id="closingV2.leadB" className={styles.leadB}>
              then make every clock faster — and prove it in practice.
            </Editable>
          </p>
        </section>

        <JourneyIllustration />

        <EditableList
          id="closingV2.takeaways"
          items={TAKEAWAYS}
          keyOf={(i) => i.id}
          className={styles.cards}
          itemClassName={`${styles.card} ${v2.card}`}
        >
          {(item, position) => (
            <>
              <Editable as="span" id={`closingV2.takeaways.${item.id}.number`} className={styles.cardNumber}>
                {String(position + 1).padStart(2, '0')}
              </Editable>
              <Editable as="h3" id={`closingV2.takeaways.${item.id}.title`} className={styles.cardTitle}>
                {item.title}
              </Editable>
              <ul className={`${styles.cardBullets} ${v2.cardBullets}`}>
                {item.bullets.map((b, i) => (
                  <li key={i} className={`${styles.bullet} ${v2.bullet}`}>
                    <Editable as="span" id={`closingV2.takeaways.${item.id}.b${i}`}>
                      {b}
                    </Editable>
                  </li>
                ))}
              </ul>
            </>
          )}
        </EditableList>

        <section className={`${styles.ctaStripe} ${v2.ctaStripe}`}>
          <div className={v2.ctaHead}>
            <Editable as="p" id="closingV2.ctaEyebrow" className={styles.ctaEyebrow}>
              Next steps
            </Editable>
            <div className={`${styles.ctaLead} ${v2.ctaLead}`}>
              <Editable as="span" id="closingV2.ctaA" className={styles.ctaA}>
                Pick one.
              </Editable>{' '}
              <Editable as="span" id="closingV2.ctaB" className={styles.ctaB}>
                Schedule it this week.
              </Editable>
            </div>
          </div>
          <EditableList
            id="closingV2.nextSteps"
            items={NEXT_STEPS}
            keyOf={(i) => i.id}
            className={`${styles.nextSteps} ${v2.nextSteps}`}
            itemClassName={`${styles.nextStep} ${v2.nextStep}`}
          >
            {(step, position) => (
              <>
                <span className={v2.stepNumber} aria-hidden="true">{position + 1}</span>
                <Editable as="span" id={`closingV2.nextSteps.${step.id}.text`} className={`${styles.nextStepText} ${v2.nextStepText}`}>
                  {step.text}
                </Editable>
              </>
            )}
          </EditableList>
        </section>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="closingV2.presenter">Aram Smith · Sr. Solution Architect Cloud and AI Platform · Microsoft</Editable>} />
    </Slide>
  )
}
