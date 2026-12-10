import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import Reveal from '../components/Reveal.jsx'
import styles from './SectionDividerSlide.module.css'

/**
 * PROTECT — Layered defense animation.
 * Centered data asset with concentric protective rings snapping into place.
 * Each ring carries one defense pillar (Identity · Encryption · Backup · Monitor).
 */
export default function ProtectDividerSlide({ index }) {
  return (
    <Slide index={index} className={`${styles.divider} ${styles.protect}`}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orbA}`} />
      <div className={`orb ${styles.orbB}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.heroWrap}>
          <svg className={styles.hero} viewBox="0 0 720 460" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <radialGradient id="protectCenter" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--green)" stopOpacity="0.85" />
                <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.55" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="protectCube" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--green)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
              <linearGradient id="protectRing" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="var(--cyan)" />
              </linearGradient>
            </defs>

            {/* Halo glow */}
            <circle cx="360" cy="230" r="200" fill="url(#protectCenter)" className={styles.protectHalo} />

            {/* Outer ring: Monitoring */}
            <g className={`${styles.ring} ${styles.ringMon}`}>
              <circle cx="360" cy="230" r="190" fill="none" stroke="url(#protectRing)" strokeWidth="1.4" strokeOpacity="0.6" strokeDasharray="3 7" />
              <RingNode cx={360} cy={40} label="MONITOR" iconKind="eye" />
              <RingNode cx={550} cy={230} label="MONITOR" iconKind="eye" />
              <RingNode cx={360} cy={420} label="MONITOR" iconKind="eye" />
              <RingNode cx={170} cy={230} label="MONITOR" iconKind="eye" />
            </g>

            {/* Mid ring: Backup */}
            <g className={`${styles.ring} ${styles.ringBackup}`}>
              <circle cx="360" cy="230" r="150" fill="none" stroke="url(#protectRing)" strokeWidth="1.6" strokeOpacity="0.7" />
              <RingNode cx={465} cy={125} label="BACKUP" iconKind="disk" />
              <RingNode cx={465} cy={335} label="BACKUP" iconKind="disk" />
              <RingNode cx={255} cy={125} label="BACKUP" iconKind="disk" />
              <RingNode cx={255} cy={335} label="BACKUP" iconKind="disk" />
            </g>

            {/* Inner ring: Encryption */}
            <g className={`${styles.ring} ${styles.ringEnc}`}>
              <circle cx="360" cy="230" r="110" fill="none" stroke="url(#protectRing)" strokeWidth="1.8" strokeOpacity="0.85" />
              <RingNode cx={360} cy={120} label="ENC" iconKind="shield" />
              <RingNode cx={470} cy={230} label="ENC" iconKind="shield" />
              <RingNode cx={360} cy={340} label="ENC" iconKind="shield" />
              <RingNode cx={250} cy={230} label="ENC" iconKind="shield" />
            </g>

            {/* Identity inner-most arc */}
            <g className={`${styles.ring} ${styles.ringIdent}`}>
              <circle cx="360" cy="230" r="72" fill="none" stroke="var(--green)" strokeWidth="2" strokeOpacity="0.9" />
              <RingNode cx={360} cy={158} label="ID" iconKind="lock" />
              <RingNode cx={432} cy={230} label="ID" iconKind="lock" />
              <RingNode cx={360} cy={302} label="ID" iconKind="lock" />
              <RingNode cx={288} cy={230} label="ID" iconKind="lock" />
            </g>

            {/* Central data asset (cube) */}
            <g className={styles.protectCubeWrap} transform="translate(360 230)">
              <polygon className={styles.protectCubeFace} points="-32,-18 0,-36 32,-18 0,0" fill="url(#protectCube)" opacity="0.95" />
              <polygon className={styles.protectCubeFace} points="-32,-18 -32,22 0,40 0,0" fill="var(--accent)" opacity="0.75" />
              <polygon className={styles.protectCubeFace} points="32,-18 32,22 0,40 0,0" fill="var(--green)" opacity="0.85" />
            </g>

            {/* Pulsating outer protection wave */}
            <circle cx="360" cy="230" r="60" fill="none" stroke="var(--green)" strokeWidth="2" className={styles.protectWave} />
            <circle cx="360" cy="230" r="60" fill="none" stroke="var(--accent)" strokeWidth="2" className={styles.protectWave} style={{ animationDelay: '1.4s' }} />
          </svg>

          {/* Pillar labels around the diagram */}
          <div className={styles.pillarLabels} aria-hidden="true">
            <span className={`${styles.pillarLabel} ${styles.pillarTop}`}>Monitor</span>
            <span className={`${styles.pillarLabel} ${styles.pillarRight}`}>Backup</span>
            <span className={`${styles.pillarLabel} ${styles.pillarBottom}`}>Encrypt</span>
            <span className={`${styles.pillarLabel} ${styles.pillarLeft}`}>Identity</span>
          </div>
        </div>

        <div className={styles.textBlock}>
          <Reveal index={index} delay={120} from="up">
            <Editable as="p" id="protectDivider.kicker" className={styles.kicker}>
              Phase 01
            </Editable>
          </Reveal>
          <Reveal index={index} delay={240} from="up">
            <h2 className={styles.statement}>
              <Editable as="span" id="protectDivider.titleA" className={styles.statementA}>
                Protect
              </Editable>{' '}
              <Editable as="span" id="protectDivider.titleB" className={styles.statementB}>
                what matters.
              </Editable>
            </h2>
          </Reveal>
          <Reveal index={index} delay={380} from="up">
            <Editable as="p" id="protectDivider.sub" className={styles.statementSub}>
              Define MVC. Map dependencies. Layer the defenses.
            </Editable>
          </Reveal>
        </div>
      </div>

      <SlideCounter />
      <BottomBar text={<Editable as="span" id="protectDivider.footer">Enterprise Resilience · Phase 1 of 4</Editable>} />
    </Slide>
  )
}

function RingNode({ cx, cy, iconKind }) {
  return (
    <g transform={`translate(${cx} ${cy})`} className={styles.ringNode}>
      <circle r="11" fill="var(--background)" stroke="var(--accent)" strokeWidth="1.4" />
      <Icon kind={iconKind} />
    </g>
  )
}

function Icon({ kind }) {
  const stroke = 'var(--accent)'
  if (kind === 'lock') {
    return (
      <g stroke={stroke} strokeWidth="1.2" fill="none" strokeLinecap="round">
        <rect x="-3.5" y="-1.5" width="7" height="6" rx="1" fill="var(--accent)" fillOpacity="0.35" />
        <path d="M-2.5 -1.5 V -3 a 2.5 2.5 0 0 1 5 0 V -1.5" />
      </g>
    )
  }
  if (kind === 'shield') {
    return (
      <path d="M0 -5 L4.2 -3 V 1 C 4.2 3.5 2.2 4.6 0 5 C -2.2 4.6 -4.2 3.5 -4.2 1 V -3 Z"
        fill="var(--accent)" fillOpacity="0.4" stroke={stroke} strokeWidth="1.1" />
    )
  }
  if (kind === 'disk') {
    return (
      <g stroke={stroke} strokeWidth="1.1" fill="var(--accent)" fillOpacity="0.35">
        <ellipse cx="0" cy="-2.5" rx="4.5" ry="1.4" />
        <path d="M-4.5 -2.5 V 2.5 a 4.5 1.4 0 0 0 9 0 V -2.5" fill="none" />
      </g>
    )
  }
  // eye
  return (
    <g stroke={stroke} strokeWidth="1.1" fill="none" strokeLinecap="round">
      <path d="M-4.5 0 C -3 -3 3 -3 4.5 0 C 3 3 -3 3 -4.5 0 Z" fill="var(--accent)" fillOpacity="0.3" />
      <circle cx="0" cy="0" r="1.4" fill="var(--green)" />
    </g>
  )
}
