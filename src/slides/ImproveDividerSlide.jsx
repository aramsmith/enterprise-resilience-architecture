import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import Reveal from '../components/Reveal.jsx'
import styles from './SectionDividerSlide.module.css'

/**
 * IMPROVE — Flywheel cycle animation.
 * Four phases (Detect · Diagnose · Repair · Learn) rotate around the wheel
 * while a rising trend curve grows on the right showing learning over time.
 */
export default function ImproveDividerSlide({ index }) {
  const phases = [
    { id: 'detect',  label: 'DETECT' },
    { id: 'diag',    label: 'DIAGNOSE' },
    { id: 'repair',  label: 'REPAIR' },
    { id: 'learn',   label: 'LEARN' },
  ]

  return (
    <Slide index={index} className={`${styles.divider} ${styles.improve}`}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orbA}`} />
      <div className={`orb ${styles.orbB}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.heroWrap}>
          <svg className={styles.hero} viewBox="0 0 720 460" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <linearGradient id="flywheelStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="var(--cyan)" />
              </linearGradient>
              <linearGradient id="trendStroke" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="var(--green)" />
              </linearGradient>
              <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.85" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Flywheel on the left */}
            <g transform="translate(220 230)" className={styles.flywheel}>
              <circle r="160" fill="url(#hubGlow)" opacity="0.45" />
              <g className={styles.flywheelSpin}>
                <circle r="120" fill="none" stroke="url(#flywheelStroke)" strokeWidth="2" strokeOpacity="0.7" />
                <circle r="100" fill="none" stroke="var(--accent)" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="3 6" />
                {phases.map((p, i) => {
                  const angle = (i * 90 - 90) * (Math.PI / 180)
                  const x = Math.cos(angle) * 120
                  const y = Math.sin(angle) * 120
                  return (
                    <g key={p.id} transform={`translate(${x} ${y})`}>
                      <circle r="22" fill="var(--background)" stroke="var(--accent)" strokeWidth="1.6" />
                      <circle r="22" fill="var(--accent)" fillOpacity="0.18" className={styles.flywheelNodePulse} style={{ animationDelay: `${i * 0.6}s` }} />
                    </g>
                  )
                })}
              </g>
              {/* Static labels (don't spin) */}
              {phases.map((p, i) => {
                const angle = (i * 90 - 90) * (Math.PI / 180)
                const x = Math.cos(angle) * 120
                const y = Math.sin(angle) * 120
                return (
                  <text key={p.id} x={x} y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="800" letterSpacing="1.4" fill="var(--accent)">
                    {p.label}
                  </text>
                )
              })}
              {/* Central hub */}
              <circle r="40" fill="var(--accent)" fillOpacity="0.22" stroke="url(#flywheelStroke)" strokeWidth="1.6" />
              <text y="-2" textAnchor="middle" fontSize="9" letterSpacing="2.2" fontWeight="700" fill="var(--foreground)" opacity="0.78">AIOPS</text>
              <text y="12" textAnchor="middle" fontSize="9" letterSpacing="2.2" fontWeight="700" fill="var(--foreground)" opacity="0.78">LOOP</text>

              {/* Rotating arrow indicating direction */}
              <g className={styles.flywheelArrow} stroke="var(--cyan)" strokeWidth="2.4" strokeLinecap="round" fill="none">
                <path d="M -150 0 A 150 150 0 0 1 -135 -65" />
                <path d="M -135 -65 L -148 -54 M -135 -65 L -120 -68" />
              </g>
            </g>

            {/* Signal lines feeding into the wheel */}
            <g className={styles.signalFeed}>
              {[120, 170, 220, 270, 320].map((y, i) => (
                <line key={y} x1="40" y1={y} x2="80" y2={y}
                  stroke="var(--accent)" strokeWidth="1.4" strokeOpacity="0.5"
                  strokeDasharray="6 6" style={{ animationDelay: `${i * 0.25}s` }} />
              ))}
              <text x="40" y="100" fontSize="9" letterSpacing="2" fontWeight="700" fill="var(--foreground)" opacity="0.6">SIGNALS</text>
            </g>

            {/* Rising trend curve on the right */}
            <g transform="translate(420 80)">
              <rect x="0" y="0" width="280" height="300" rx="14" fill="var(--secondary)" fillOpacity="0.7" stroke="var(--border)" strokeWidth="1" />
              <text x="20" y="32" fontSize="10" letterSpacing="2.4" fontWeight="800" fill="var(--accent)">MTTR · IMPROVING</text>

              {/* gridlines */}
              {[80, 130, 180, 230].map((y) => (
                <line key={y} x1="20" y1={y} x2="260" y2={y} stroke="var(--border)" strokeOpacity="0.5" />
              ))}

              {/* baseline (high MTTR) - dashed */}
              <path d="M 20 90 L 260 90" stroke="var(--pink)" strokeOpacity="0.7" strokeDasharray="4 4" strokeWidth="1.2" />
              <text x="252" y="84" fontSize="8" textAnchor="end" fill="var(--pink)" opacity="0.8" fontWeight="700">BASELINE</text>

              {/* Improvement curve - drops over time */}
              <path
                id="trendCurve"
                d="M 20 100 C 60 110, 100 125, 140 165 S 200 240, 260 260"
                fill="none"
                stroke="url(#trendStroke)"
                strokeWidth="3"
                strokeLinecap="round"
                className={styles.trendCurve}
              />

              {/* Area fill under curve */}
              <path
                d="M 20 100 C 60 110, 100 125, 140 165 S 200 240, 260 260 L 260 270 L 20 270 Z"
                fill="url(#trendStroke)"
                opacity="0.12"
                className={styles.trendFill}
              />

              {/* Pulse riding the curve */}
              <circle r="5.5" fill="var(--green)" className={styles.trendPulse}>
                <animateMotion dur="3.6s" repeatCount="indefinite">
                  <mpath href="#trendCurve" />
                </animateMotion>
              </circle>

              {/* Axis labels */}
              <text x="20" y="290" fontSize="9" letterSpacing="1.4" fontWeight="700" fill="var(--foreground)" opacity="0.55">CYCLE 1</text>
              <text x="260" y="290" textAnchor="end" fontSize="9" letterSpacing="1.4" fontWeight="700" fill="var(--foreground)" opacity="0.55">CYCLE N</text>
            </g>
          </svg>
        </div>

        <div className={styles.textBlock}>
          <Reveal index={index} delay={120} from="up">
            <Editable as="p" id="improveDivider.kicker" className={styles.kicker}>
              Phase 03
            </Editable>
          </Reveal>
          <Reveal index={index} delay={240} from="up">
            <h2 className={styles.statement}>
              <Editable as="span" id="improveDivider.titleA" className={styles.statementA}>
                Improve
              </Editable>{' '}
              <Editable as="span" id="improveDivider.titleB" className={styles.statementB}>
                every cycle.
              </Editable>
            </h2>
          </Reveal>
          <Reveal index={index} delay={380} from="up">
            <Editable as="p" id="improveDivider.sub" className={styles.statementSub}>
              AIOps catches it sooner. Postmortems turn it into muscle.
            </Editable>
          </Reveal>
        </div>
      </div>

      <SlideCounter />
      <BottomBar text={<Editable as="span" id="improveDivider.footer">Enterprise Resilience · Phase 3 of 3</Editable>} />
    </Slide>
  )
}
