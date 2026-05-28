import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './ClosingSlide.module.css'

const TAKEAWAYS = [
  {
    id: 'mvc-mirp',
    title: 'Define MVC and MIRP first',
    bullets: [
      'Business-led, IT-engineered',
      'Agree what must survive before designing how',
      'Outcomes set the brief — architecture executes it',
    ],
  },
  {
    id: 'rto-rpo',
    title: 'Pick patterns from RTO / RPO',
    bullets: [
      'Tolerance drives the pattern, not the catalog',
      'Measure before you architect',
      'Re-validate as data and dependencies grow',
    ],
  },
  {
    id: 'validate',
    title: 'Practice recovery, not theory',
    bullets: [
      'Tabletops & chaos engineering every quarter',
      'BCC posture reviews on each cycle',
      'Unpracticed resilience drifts to zero',
    ],
  },
]

const NEXT_STEPS = [
  { id: 'waf', text: 'Book a WAF Reliability Review' },
  { id: 'tabletop', text: 'Run a tabletop on a top scenario' },
  { id: 'bcc', text: 'Baseline BCC posture this quarter' },
]

function JourneyIllustration() {
  return (
    <svg
      className={styles.journey}
      viewBox="0 0 900 140"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Continuous resilience cycle — Protect, Recover, Improve, repeat"
    >
      <defs>
        <linearGradient id="journeyStroke" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="var(--accent)" stopOpacity="0.85" />
          <stop offset="50%"  stopColor="var(--accent)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id="journeyHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="var(--accent)" stopOpacity="0.28" />
          <stop offset="60%"  stopColor="var(--accent)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <marker
          id="cycleArrow"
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

      <ellipse cx="450" cy="70" rx="420" ry="50" fill="url(#journeyHalo)" className={styles.journeyHalo} />

      {/* Closed cycle path — forward arc through PROTECT → RECOVER → IMPROVE, return arc below */}
      <path
        id="cyclePath"
        d="M 150 60 C 280 18, 360 18, 450 60 C 540 100, 620 100, 750 60 C 870 75, 870 128, 600 128 C 360 132, 180 128, 60 122 C 0 100, 30 68, 150 60 Z"
        fill="none"
        stroke="url(#journeyStroke)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="6 4"
      />

      {/* Direction arrowheads — one on top forward arc, one on return arc */}
      <path
        d="M 580 90 L 588 92"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        markerEnd="url(#cycleArrow)"
        opacity="0.9"
      />
      <path
        d="M 220 130 L 210 129"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        markerEnd="url(#cycleArrow)"
        opacity="0.9"
      />

      {/* Three phase nodes */}
      {[
        { x: 150, label: 'PROTECT',  sub: 'Define MVC' },
        { x: 450, label: 'RECOVER',  sub: 'Drill MIRP' },
        { x: 750, label: 'IMPROVE',  sub: 'Refine BCC' },
      ].map((n, i) => (
        <g key={n.label} className={`${styles.node} ${styles[`node${i}`]}`} transform={`translate(${n.x} 60)`}>
          <circle r="14" fill="#0e1116" stroke="var(--accent)" strokeWidth="1.6" />
          <circle r="5"  fill="var(--accent)" />
          <text y="-22" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--accent)" letterSpacing="1.4" fontFamily="system-ui, sans-serif">{n.label}</text>
          <text y="34" textAnchor="middle" fontSize="10" fontWeight="600" fill="color-mix(in srgb, #ffffff 78%, transparent)" letterSpacing="0.6" fontFamily="system-ui, sans-serif">{n.sub}</text>
        </g>
      ))}

      {/* Traveling pulse — rides the closed cycle path continuously */}
      <circle r="4.5" fill="var(--accent)" className={styles.pulse}>
        <animateMotion dur="9s" repeatCount="indefinite" rotate="auto">
          <mpath href="#cyclePath" />
        </animateMotion>
      </circle>
    </svg>
  )
}

export default function ClosingSlide({ index }) {
  return (
    <Slide index={index} className={styles.closing}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <section className={styles.hero}>
          <Editable as="p" id="closing.eyebrow" className={styles.eyebrow}>
            Closing thoughts
          </Editable>
          <Editable as="h2" id="closing.title" className={styles.title}>
            Resilience is a journey, not a project.
          </Editable>
          <p className={styles.lead}>
            <Editable as="span" id="closing.leadA" className={styles.leadA}>
              Start with what must survive,
            </Editable>{' '}
            <Editable as="span" id="closing.leadB" className={styles.leadB}>
              then build outward — from outcomes, to patterns, to practiced recovery.
            </Editable>
          </p>
        </section>

        <JourneyIllustration />

        <EditableList
          id="closing.takeaways"
          items={TAKEAWAYS}
          keyOf={(i) => i.id}
          className={styles.cards}
          itemClassName={styles.card}
        >
          {(item, position) => (
            <>
              <Editable as="span" id={`closing.takeaways.${item.id}.number`} className={styles.cardNumber}>
                {String(position + 1).padStart(2, '0')}
              </Editable>
              <Editable as="h3" id={`closing.takeaways.${item.id}.title`} className={styles.cardTitle}>
                {item.title}
              </Editable>
              <ul className={styles.cardBullets}>
                {item.bullets.map((b, i) => (
                  <li key={i} className={styles.bullet}>
                    <Editable as="span" id={`closing.takeaways.${item.id}.b${i}`}>
                      {b}
                    </Editable>
                  </li>
                ))}
              </ul>
            </>
          )}
        </EditableList>

        <section className={styles.ctaStripe}>
          <Editable as="p" id="closing.ctaEyebrow" className={styles.ctaEyebrow}>
            Call to Action
          </Editable>
          <div className={styles.ctaLead}>
            <Editable as="span" id="closing.ctaA" className={styles.ctaA}>
              Pick one.
            </Editable>{' '}
            <Editable as="span" id="closing.ctaB" className={styles.ctaB}>
              Schedule it this week.
            </Editable>
          </div>
          <EditableList
            id="closing.nextSteps"
            items={NEXT_STEPS}
            keyOf={(i) => i.id}
            className={styles.nextSteps}
            itemClassName={styles.nextStep}
          >
            {(step) => (
              <Editable as="span" id={`closing.nextSteps.${step.id}.text`} className={styles.nextStepText}>
                {step.text}
              </Editable>
            )}
          </EditableList>
        </section>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="closing.presenter">Aram Smith · Sr. Solution Architect Cloud and AI Platform · Microsoft</Editable>} />
    </Slide>
  )
}
