import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import Reveal from '../components/Reveal.jsx'
import styles from './SectionDividerSlide.module.css'

/**
 * RECOVER — Live failover animation.
 * Primary region serves traffic, fails, then traffic routes to secondary
 * and that region wakes up and starts serving. Loops continuously.
 */
export default function RecoverDividerSlide({ index }) {
  return (
    <Slide index={index} className={`${styles.divider} ${styles.recover}`}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orbA}`} />
      <div className={`orb ${styles.orbB}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.heroWrap}>
          <svg className={styles.hero} viewBox="0 0 720 460" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <linearGradient id="recoverPipe" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--cyan)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
              <linearGradient id="primaryCard" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--green)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--secondary)" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="secondaryCard" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--cyan)" stopOpacity="0.22" />
                <stop offset="100%" stopColor="var(--secondary)" stopOpacity="1" />
              </linearGradient>
            </defs>

            {/* Cloud users source */}
            <g transform="translate(360 60)" className={styles.users}>
              <ellipse cx="0" cy="0" rx="86" ry="26" fill="var(--secondary)" stroke="var(--border)" strokeWidth="1" />
              <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--foreground)" opacity="0.8">USERS</text>
            </g>

            {/* Connection lines (users -> traffic switch) */}
            <path d="M 360 86 V 150" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="4 4" />

            {/* Traffic switch (router) */}
            <g transform="translate(360 170)">
              <rect x="-40" y="-18" width="80" height="36" rx="6" fill="var(--secondary)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="0" y="5" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="2" fill="var(--accent)">TRAFFIC</text>
            </g>

            {/* Primary region card */}
            <g transform="translate(140 320)" className={`${styles.region} ${styles.regionPrimary}`}>
              <rect x="-100" y="-70" width="200" height="140" rx="14" fill="url(#primaryCard)" stroke="var(--green)" strokeWidth="1.6" />
              <text x="0" y="-44" textAnchor="middle" fontSize="10" letterSpacing="2.4" fontWeight="700" fill="var(--green)">PRIMARY · WEST</text>
              <g className={styles.regionStatus}>
                <circle cx="-78" cy="-44" r="5" fill="var(--green)" className={styles.statusDotGreen} />
              </g>
              {/* mini service tiles */}
              <g className={styles.svcTilesPrimary} fill="var(--green)" fillOpacity="0.18" stroke="var(--green)" strokeOpacity="0.5">
                <rect x="-78" y="-22" width="50" height="22" rx="4" />
                <rect x="-22" y="-22" width="50" height="22" rx="4" />
                <rect x="34"  y="-22" width="50" height="22" rx="4" />
                <rect x="-78" y="8"  width="50" height="22" rx="4" />
                <rect x="-22" y="8"  width="50" height="22" rx="4" />
                <rect x="34"  y="8"  width="50" height="22" rx="4" />
              </g>
              {/* Failure X overlay (animates in) */}
              <g className={styles.failureMark} stroke="var(--pink)" strokeWidth="3" strokeLinecap="round" fill="none">
                <line x1="-30" y1="32" x2="30" y2="62" />
                <line x1="30" y1="32" x2="-30" y2="62" />
              </g>
            </g>

            {/* Secondary region card */}
            <g transform="translate(580 320)" className={`${styles.region} ${styles.regionSecondary}`}>
              <rect x="-100" y="-70" width="200" height="140" rx="14" fill="url(#secondaryCard)" stroke="var(--cyan)" strokeWidth="1.6" />
              <text x="0" y="-44" textAnchor="middle" fontSize="10" letterSpacing="2.4" fontWeight="700" fill="var(--cyan)">SECONDARY · EAST</text>
              <g className={styles.regionStatus}>
                <circle cx="-78" cy="-44" r="5" fill="var(--cyan)" className={styles.statusDotCyan} />
              </g>
              <g className={styles.svcTilesSecondary} fill="var(--cyan)" fillOpacity="0.18" stroke="var(--cyan)" strokeOpacity="0.5">
                <rect x="-78" y="-22" width="50" height="22" rx="4" />
                <rect x="-22" y="-22" width="50" height="22" rx="4" />
                <rect x="34"  y="-22" width="50" height="22" rx="4" />
                <rect x="-78" y="8"  width="50" height="22" rx="4" />
                <rect x="-22" y="8"  width="50" height="22" rx="4" />
                <rect x="34"  y="8"  width="50" height="22" rx="4" />
              </g>
            </g>

            {/* Traffic pipes from switch to each region */}
            <path id="pipeToPrimary" d="M 340 188 Q 240 240 140 250" stroke="url(#recoverPipe)" strokeWidth="2.5" fill="none" strokeOpacity="0.5" />
            <path id="pipeToSecondary" d="M 380 188 Q 480 240 580 250" stroke="url(#recoverPipe)" strokeWidth="2.5" fill="none" strokeOpacity="0.5" />

            {/* Traffic packets */}
            <circle r="4.5" fill="var(--green)" className={styles.packetPrimary}>
              <animateMotion dur="6s" repeatCount="indefinite" keyTimes="0;0.45;0.5;1" keyPoints="0;1;0;0" calcMode="linear">
                <mpath href="#pipeToPrimary" />
              </animateMotion>
            </circle>
            <circle r="4.5" fill="var(--cyan)" className={styles.packetSecondary}>
              <animateMotion dur="6s" begin="3s" repeatCount="indefinite" keyTimes="0;0.5;0.55;1" keyPoints="0;0;1;1" calcMode="linear">
                <mpath href="#pipeToSecondary" />
              </animateMotion>
            </circle>

            {/* RTO indicator */}
            <g transform="translate(360 410)" className={styles.rtoChip}>
              <rect x="-70" y="-16" width="140" height="32" rx="16" fill="var(--accent)" fillOpacity="0.18" stroke="var(--accent)" strokeWidth="1" />
              <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="800" letterSpacing="1.5" fill="var(--accent)">RTO &lt; 4h · MET</text>
            </g>
          </svg>
        </div>

        <div className={styles.textBlock}>
          <Reveal index={index} delay={120} from="up">
            <Editable as="p" id="recoverDivider.kicker" className={styles.kicker}>
              Phase 02
            </Editable>
          </Reveal>
          <Reveal index={index} delay={240} from="up">
            <h2 className={styles.statement}>
              <Editable as="span" id="recoverDivider.titleA" className={styles.statementA}>
                Recover
              </Editable>{' '}
              <Editable as="span" id="recoverDivider.titleB" className={styles.statementB}>
                under pressure.
              </Editable>
            </h2>
          </Reveal>
          <Reveal index={index} delay={380} from="up">
            <Editable as="p" id="recoverDivider.sub" className={styles.statementSub}>
              Patterns over plans. Drills over docs. Geographies that hold.
            </Editable>
          </Reveal>
        </div>
      </div>

      <SlideCounter />
      <BottomBar text={<Editable as="span" id="recoverDivider.footer">Enterprise Resilience · Phase 2 of 3</Editable>} />
    </Slide>
  )
}
