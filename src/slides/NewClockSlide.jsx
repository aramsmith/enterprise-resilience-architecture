import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './NewClockSlide.module.css'

const MEASURES = [
  {
    id: 'dwell',
    name: 'Dwell time',
    definition: 'How long an intruder stays inside before you detect them.',
    metric: 'Measure your own',
    source: 'Your detection controls this clock',
  },
  {
    id: 'breakout',
    name: 'Breakout time',
    definition: 'From first foothold to moving to a second system.',
    metric: '29 min avg · 27 s fastest',
    source: 'CrowdStrike GTR 2026',
  },
  {
    id: 'handoff',
    name: 'Hand-off time',
    definition: 'From initial access to a second attacker group taking over.',
    metric: '22 s median',
    source: 'Mandiant M-Trends 2026',
  },
  {
    id: 'encrypt',
    name: 'Time-to-encrypt',
    definition: 'From first access until the ransomware payload runs.',
    metric: 'Key step: 3.4 h to AD',
    source: 'Median · Sophos Active Adversary 2026',
  },
]

// Log scale from 10 seconds to 60 days.
const MIN_SEC = 10
const MAX_SEC = 60 * 24 * 3600
const pos = (sec) =>
  ((Math.log10(sec) - Math.log10(MIN_SEC)) / (Math.log10(MAX_SEC) - Math.log10(MIN_SEC))) * 100

const TICKS = [
  { id: 't10s', sec: 10, label: '10 s' },
  { id: 't1m', sec: 60, label: '1 min' },
  { id: 't10m', sec: 600, label: '10 min' },
  { id: 't1h', sec: 3600, label: '1 h' },
  { id: 't1d', sec: 86400, label: '1 day' },
  { id: 't1w', sec: 604800, label: '1 week' },
]

const MARKERS = [
  { id: 'handoff', sec: 22, side: 'top', align: 'start', value: '22 s', label: 'Median hand-off (Mandiant)' },
  { id: 'fastest', sec: 27, side: 'bottom', align: 'start', value: '27 s', label: 'Fastest breakout (CrowdStrike)' },
  { id: 'agent', sec: 12.7 * 60, side: 'top', align: 'start', value: '12.7 min · 94 steps', label: 'AI agent vs AWS honeypot*' },
  { id: 'breakout', sec: 29 * 60, side: 'bottom', align: 'start', value: '29 min', label: 'Average breakout (CrowdStrike)' },
  { id: 'ad', sec: 3.4 * 3600, side: 'top', align: 'start', value: '3.4 h', label: 'Median to Active Directory (Sophos)' },
  { id: 'exploit', sec: 33 * 86400, side: 'bottom', align: 'end', value: '33 days', label: 'Median disclosure → exploitation (Datadog)', counter: true },
]

export default function NewClockSlide({ index }) {
  return (
    <Slide index={index} className={styles.newClock}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <Editable as="p" id="newClock.eyebrow" className={styles.eyebrow}>
            The new clock
          </Editable>
          <Editable as="h2" id="newClock.title" className={styles.title}>
            Four clocks, measured in seconds to days
          </Editable>
          <Editable as="p" id="newClock.lead" multiline className={styles.lead}>
            Reports measure different things. Know which clock a number belongs to before you act on it.
          </Editable>
        </header>

        <EditableList
          id="newClock.measures"
          items={MEASURES}
          keyOf={(m) => m.id}
          className={styles.measures}
          itemClassName={styles.measure}
        >
          {(m) => (
            <>
              <Editable as="span" id={`newClock.measures.${m.id}.name`} className={styles.measureName}>
                {m.name}
              </Editable>
              <Editable as="p" id={`newClock.measures.${m.id}.definition`} multiline className={styles.measureDef}>
                {m.definition}
              </Editable>
              <Editable as="span" id={`newClock.measures.${m.id}.metric`} className={styles.measureMetric}>
                {m.metric}
              </Editable>
              <Editable as="span" id={`newClock.measures.${m.id}.source`} className={styles.measureSource}>
                {m.source}
              </Editable>
            </>
          )}
        </EditableList>

        <section className={styles.timeline} aria-label="Attack speeds on a logarithmic time scale">
          <div className={styles.timelineHead}>
            <Editable as="span" id="newClock.timeline.label" className={styles.timelineLabel}>
              Observed speeds · log scale
            </Editable>
            <span className={styles.legend}>
              <span className={styles.legendEdge} aria-hidden="true" />
              <Editable as="span" id="newClock.timeline.legendEdge">Leading edge</Editable>
              <span className={styles.legendMedian} aria-hidden="true" />
              <Editable as="span" id="newClock.timeline.legendMedian">Counterweight</Editable>
            </span>
          </div>

          <div className={styles.track}>
            <div className={styles.rail} aria-hidden="true">
              <span className={styles.railFill} />
            </div>
            <span className={styles.zoneEdge} style={{ width: `${pos(3600)}%` }} aria-hidden="true" />

            {TICKS.map((t) => (
              <span key={t.id} className={`${styles.tick} ${t.sec === MIN_SEC ? styles.tickFirst : ''}`} style={{ left: `${pos(t.sec)}%` }} aria-hidden="true">
                <span className={styles.tickLabel}>{t.label}</span>
              </span>
            ))}

            {MARKERS.map((m, i) => (
              <div
                key={m.id}
                className={[
                  styles.marker,
                  m.side === 'top' ? styles.markerTop : styles.markerBottom,
                  m.align === 'end' ? styles.markerEnd : '',
                  m.counter ? styles.markerCounter : '',
                ].join(' ')}
                style={{ left: `${pos(m.sec)}%`, '--i': i }}
              >
                <span className={styles.markerDot} aria-hidden="true" />
                <span className={styles.markerStem} aria-hidden="true" />
                <span className={styles.markerText}>
                  <Editable as="span" id={`newClock.markers.${m.id}.value`} className={styles.markerValue}>
                    {m.value}
                  </Editable>
                  <Editable as="span" id={`newClock.markers.${m.id}.label`} className={styles.markerLabel}>
                    {m.label}
                  </Editable>
                </span>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.counterweight}>
          <div className={styles.cwStat}>
            <Editable as="span" id="newClock.counter.eyebrow" className={styles.cwEyebrow}>
              Counterweight
            </Editable>
            <Editable as="span" id="newClock.counter.value" className={styles.cwValue}>
              33 days
            </Editable>
            <Editable as="span" id="newClock.counter.label" multiline className={styles.cwLabel}>
              median from disclosure to exploitation (Datadog Mitigeddon 2026)
            </Editable>
          </div>
          <div className={styles.cwMessage}>
            <Editable as="p" id="newClock.headline" className={styles.headline}>
              Minutes is the leading edge, not the median.
            </Editable>
            <Editable as="p" id="newClock.headlineSub" multiline className={styles.headlineSub}>
              Plan for both: contain in minutes when the fast case hits, and keep patching and hardening on a steady cycle.
            </Editable>
          </div>
        </div>

        <Editable as="p" id="newClock.sources" multiline className={styles.sources}>
          Sources: Mandiant M-Trends 2026 · CrowdStrike Global Threat Report 2026 · AWS MadPot, Dec 2026 · Sophos Active Adversary Report 2026 · Datadog Mitigeddon 2026. *Honeypot run, not a real breach; AWS has moderate confidence the agent was autonomous.
        </Editable>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="newClock.footer">Enterprise Resilience · The new clock</Editable>} />
    </Slide>
  )
}
