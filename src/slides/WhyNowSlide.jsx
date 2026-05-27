import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './WhyNowSlide.module.css'

const POINTS = [
  {
    id: 'mvc',
    body: 'Enterprise Recovery keeps the business running as a Minimum Viable Company (MVC) when the worst happens.',
  },
  {
    id: 'risk',
    body: 'Ransomware, regulatory pressure, and geopolitical shocks no longer arrive one at a time — they converge on the same Azure footprint.',
  },
  {
    id: 'survival',
    body: 'Sustaining critical functions is operational, financial, and strategic survival — not an IT concern.',
  },
]

export default function WhyNowSlide({ index }) {
  return (
    <Slide index={index} className={styles.whyNow}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Editable as="p" id="whyNow.eyebrow" className={styles.eyebrow}>
          Why now
        </Editable>
        <Editable as="h2" id="whyNow.title" className={styles.title}>
          Why Resiliency matters
        </Editable>
        <p className={styles.subtitle}>
          <Editable as="span" id="whyNow.subtitleA" className={styles.subtitleA}>
            Disruption is inevitable.
          </Editable>{' '}
          <Editable as="span" id="whyNow.subtitleB" className={styles.subtitleB}>
            Resilience must be intentional.
          </Editable>
        </p>

        <EditableList
          id="whyNow.points"
          items={POINTS}
          keyOf={(p) => p.id}
          className={styles.points}
          itemClassName={styles.point}
        >
          {(p, i) => (
            <>
              <span className={styles.pointNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <Editable as="p" id={`whyNow.points.${p.id}.body`} multiline className={styles.pointBody}>
                {p.body}
              </Editable>
            </>
          )}
        </EditableList>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="whyNow.footer">Enterprise Resilience · Why it matters</Editable>} />
    </Slide>
  )
}
