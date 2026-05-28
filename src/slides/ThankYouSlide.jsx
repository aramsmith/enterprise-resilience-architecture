import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './ThankYouSlide.module.css'

function QuestionMarksIllustration() {
  // Floating "?" companions — varied sizes, positions, durations for organic motion
  const companions = [
    { x: 100, y: 70,  size: 38, dur: '5.2s', delay: '0s',   tilt: -8,  opacity: 0.55 },
    { x: 470, y: 50,  size: 30, dur: '6.4s', delay: '1.1s', tilt: 6,   opacity: 0.45 },
    { x: 90,  y: 240, size: 26, dur: '5.8s', delay: '0.4s', tilt: 10,  opacity: 0.40 },
    { x: 460, y: 260, size: 44, dur: '6.1s', delay: '1.8s', tilt: -12, opacity: 0.55 },
    { x: 40,  y: 170, size: 22, dur: '4.9s', delay: '2.3s', tilt: 4,   opacity: 0.35 },
    { x: 500, y: 170, size: 34, dur: '6.7s', delay: '0.9s', tilt: -5,  opacity: 0.50 },
  ]

  return (
    <svg
      className={styles.illustration}
      viewBox="0 0 560 360"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Floating question marks invite questions"
    >
      <defs>
        <linearGradient id="qmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="var(--accent)" />
          <stop offset="50%"  stopColor="#67E8C9" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <radialGradient id="qmHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="var(--accent)" stopOpacity="0.45" />
          <stop offset="55%"  stopColor="var(--accent)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo behind main "?" */}
      <circle cx="280" cy="170" r="150" fill="url(#qmHalo)" className={styles.halo} />

      {/* Orbiting sparkle dots */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        const r = 130
        return (
          <circle
            key={`spark-${i}`}
            cx={280 + Math.cos(rad) * r}
            cy={170 + Math.sin(rad) * r}
            r={i % 2 === 0 ? 2.5 : 1.6}
            fill="var(--accent)"
            className={`${styles.spark} ${styles[`spark${i}`]}`}
          />
        )
      })}

      {/* Floating smaller "?" companions */}
      {companions.map((c, i) => (
        <text
          key={`qc-${i}`}
          x={c.x}
          y={c.y}
          fontSize={c.size}
          fontWeight="800"
          fill="url(#qmGrad)"
          opacity={c.opacity}
          textAnchor="middle"
          fontFamily="'Segoe UI', system-ui, -apple-system, sans-serif"
          className={`${styles.companion} ${styles[`companion${i}`]}`}
          style={{
            animationDuration: c.dur,
            animationDelay: c.delay,
            transform: `rotate(${c.tilt}deg)`,
            transformOrigin: `${c.x}px ${c.y}px`,
          }}
        >
          ?
        </text>
      ))}

      {/* Main "?" with gradient fill + glow */}
      <g className={styles.mainGroup}>
        <text
          x="280"
          y="240"
          fontSize="220"
          fontWeight="900"
          fill="url(#qmGrad)"
          textAnchor="middle"
          fontFamily="'Segoe UI', system-ui, -apple-system, sans-serif"
          className={styles.mainQ}
        >
          ?
        </text>
      </g>
    </svg>
  )
}

export default function ThankYouSlide({ index }) {
  return (
    <Slide index={index} className={styles.thankYou}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <section className={styles.copy}>
          <Editable as="p" id="thankYou.eyebrow" className={styles.eyebrow}>
            End of briefing
          </Editable>

          <Editable as="h1" id="thankYou.title" className={styles.title}>
            Thank you.
          </Editable>

          <p className={styles.subtitle}>
            <Editable as="span" id="thankYou.subtitleA" className={styles.subtitleA}>
              Please share
            </Editable>{' '}
            <Editable as="span" id="thankYou.subtitleB" className={styles.subtitleB}>
              your questions.
            </Editable>
          </p>

          <div className={styles.signature}>
            <Editable as="span" id="thankYou.presenterName" className={styles.signatureName}>
              Aram Smith
            </Editable>
            <span className={styles.signatureSep}>·</span>
            <Editable as="span" id="thankYou.presenterRole" className={styles.signatureRole}>
              Sr. Solution Architect, Cloud &amp; AI Platform · Microsoft
            </Editable>
          </div>
        </section>

        <aside className={styles.visual}>
          <QuestionMarksIllustration />
        </aside>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="thankYou.footer">Enterprise Resilience · Q &amp; A</Editable>} />
    </Slide>
  )
}
