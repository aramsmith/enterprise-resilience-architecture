import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './MvcSlide.module.css'

const MVC_CARDS = [
  {
    id: 'people',
    label: 'People',
    summary: 'Roles that must remain reachable, with out-of-band communications, decision authority, and succession.',
    mustHave: 'Incident command · Executive sponsor · Safety lead · Business process owners',
  },
  {
    id: 'processes',
    label: 'Processes',
    summary: 'Non-negotiable business processes that continue even when normal operations are degraded.',
    mustHave: 'Safety-critical operations · Customer support · Payments · Regulated reporting',
  },
  {
    id: 'technology',
    label: 'Technology',
    summary: 'Tiered systems mapped to those processes: Tier-0 is the MVC and recovers first. From that foundation, the rest of the organization is rebuilt.',
    mustHave: 'Tier-0 first · Tier-1/2 later · Known dependencies · Tested runbooks',
  },
  {
    id: 'data',
    label: 'Data',
    summary: 'Datasets whose integrity must be preserved, including the minimum recoverable state.',
    mustHave: 'Golden records · Recovery points · Immutable copies · Integrity validation',
  },
  {
    id: 'financial',
    label: 'Financial & Strategic Continuity',
    summary: 'Preserves financial stability and strategic direction through the disruption.',
    mustHave: 'Cash position · Insurance triggers · Stakeholder & board comms · Regulator reporting',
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
            src="/mvc-shield.png"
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
              <Editable as="p" id={`mvc.cards.${item.id}.summary`} multiline className={styles.cardSummary}>
                {item.summary}
              </Editable>
              <div className={styles.cardMustHaveBlock}>
                <span className={styles.cardMustHaveLabel} aria-hidden="true">Must include</span>
                <Editable as="p" id={`mvc.cards.${item.id}.mustHave`} multiline className={styles.cardMustHave}>
                  {item.mustHave}
                </Editable>
              </div>
            </>
          )}
        </EditableList>

        <Editable as="p" id="mvc.footerLine" className={styles.footerLine}>
          Defined by the business; engineered by IT.
        </Editable>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="mvc.footer">Enterprise Resilience · Minimum Viable Company</Editable>} />
    </Slide>
  )
}
