import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './MvcSlide.module.css'

const MVC_CARDS = [
  {
    id: 'people',
    label: 'People',
    summary: [
      { id: 's1', text: 'Roles that must stay reachable' },
      { id: 's2', text: 'Out-of-band comms & succession' },
    ],
    mustHave: [
      { id: 'm1', text: 'Incident command' },
      { id: 'm2', text: 'Executive sponsor' },
      { id: 'm3', text: 'Safety lead' },
      { id: 'm4', text: 'Process owners' },
    ],
  },
  {
    id: 'processes',
    label: 'Processes',
    summary: [
      { id: 's1', text: 'Non-negotiable business flows' },
      { id: 's2', text: 'Run even when degraded' },
    ],
    mustHave: [
      { id: 'm1', text: 'Safety-critical ops' },
      { id: 'm2', text: 'Customer support' },
      { id: 'm3', text: 'Payments' },
      { id: 'm4', text: 'Regulated reporting' },
    ],
  },
  {
    id: 'technology',
    label: 'Technology',
    summary: [
      { id: 's1', text: 'Tiered systems mapped to processes' },
      { id: 's2', text: 'Tier-0 recovers first; rest follows' },
    ],
    mustHave: [
      { id: 'm1', text: 'Tier-0 first' },
      { id: 'm2', text: 'Tier-1/2 later' },
      { id: 'm3', text: 'Known dependencies' },
      { id: 'm4', text: 'Tested runbooks' },
    ],
  },
  {
    id: 'data',
    label: 'Data',
    summary: [
      { id: 's1', text: 'Datasets whose integrity must hold' },
      { id: 's2', text: 'Minimum recoverable state' },
    ],
    mustHave: [
      { id: 'm1', text: 'Golden records' },
      { id: 'm2', text: 'Recovery points' },
      { id: 'm3', text: 'Immutable copies' },
      { id: 'm4', text: 'Integrity validation' },
    ],
  },
  {
    id: 'financial',
    label: 'Financial & Strategic',
    summary: [
      { id: 's1', text: 'Preserve financial stability' },
      { id: 's2', text: 'Hold strategic direction' },
    ],
    mustHave: [
      { id: 'm1', text: 'Cash position' },
      { id: 'm2', text: 'Insurance triggers' },
      { id: 'm3', text: 'Board & stakeholder comms' },
      { id: 'm4', text: 'Regulator reporting' },
    ],
  },
]

export default function MvcSlide({ index }) {
  return (
    <Slide index={index} className={styles.mvc}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.topRow}>
          <div className={styles.topLeft}>
            <Editable as="p" id="mvc.eyebrow" className={styles.eyebrow}>
              Minimum Viable Company
            </Editable>
            <Editable as="h2" id="mvc.title" className={styles.title}>
              The operating core that must survive
            </Editable>
            <Editable as="p" id="mvc.definition" multiline className={styles.definition}>
              The smallest version of the company that can keep serving customers and stay financially, operationally, and strategically viable through a major disruption — running only what is essential until full recovery.
            </Editable>
          </div>
          <img
            src={`${import.meta.env.BASE_URL}mvc-shield.png`}
            alt=""
            aria-hidden="true"
            className={styles.hero}
          />
        </div>

        <EditableList
          id="mvc.cards"
          items={MVC_CARDS}
          keyOf={(i) => i.id}
          className={styles.cards}
          itemClassName={styles.card}
        >
          {(item) => (
            <>
              <Editable as="span" id={`mvc.cards.${item.id}.label`} className={styles.cardLabel}>
                {item.label}
              </Editable>

              <ul className={styles.cardSummary}>
                {item.summary.map((b) => (
                  <li key={b.id} className={styles.cardSummaryItem}>
                    <Editable as="span" id={`mvc.cards.${item.id}.summary.${b.id}`}>
                      {b.text}
                    </Editable>
                  </li>
                ))}
              </ul>

              <div className={styles.cardMustHaveBlock}>
                <span className={styles.cardMustHaveLabel} aria-hidden="true">Must include</span>
                <ul className={styles.cardMustHave}>
                  {item.mustHave.map((b) => (
                    <li key={b.id} className={styles.cardMustHaveItem}>
                      <Editable as="span" id={`mvc.cards.${item.id}.mustHave.${b.id}`}>
                        {b.text}
                      </Editable>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </EditableList>

        <div className={styles.footerBanner}>
          <span className={styles.footerBannerLine} aria-hidden="true" />
          <p className={styles.footerLine}>
            <Editable as="span" id="mvc.footerLineA" className={styles.footerLineMuted}>Defined by</Editable>{' '}
            <Editable as="span" id="mvc.footerLineB" className={styles.footerLineKey}>the business</Editable>
            <Editable as="span" id="mvc.footerLineC" className={styles.footerLineMuted}>; engineered by</Editable>{' '}
            <Editable as="span" id="mvc.footerLineD" className={styles.footerLineKey}>IT</Editable>
            <Editable as="span" id="mvc.footerLineE" className={styles.footerLineMuted}>.</Editable>
          </p>
          <span className={styles.footerBannerLine} aria-hidden="true" />
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="mvc.footer">Enterprise Resilience · Minimum Viable Company</Editable>} />
    </Slide>
  )
}
