import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './BccIntroSlide.module.css'

const CAPABILITIES = [
  {
    id: 'pane',
    title: 'Single pane of glass',
    body: 'BCDR posture across subscriptions, regions, vaults, and Lighthouse tenants — without hopping service blades.',
  },
  {
    id: 'gaps',
    title: 'Protected vs unprotected',
    body: 'Instantly separate covered workloads from exposure gaps that need owner action.',
  },
  {
    id: 'security',
    title: 'Security & compliance posture',
    body: 'Track soft-delete, immutability, MUA, CMK, private endpoints + Azure Policy compliance for BCDR.',
  },
  {
    id: 'action',
    title: 'At-scale action center',
    body: 'Configure protection, trigger recovery, monitor jobs, alerts and reports — across solutions, from one place.',
  },
]

export default function BccIntroSlide({ index }) {
  return (
    <Slide index={index} className={styles.bccIntro}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <Editable as="p" id="bccIntro.eyebrow" className={styles.eyebrow}>
            Azure Business Continuity Center
          </Editable>
          <Editable as="h2" id="bccIntro.title" className={styles.title}>
            A single cockpit for resilience operations
          </Editable>
          <p className={styles.lead}>
            <Editable as="span" id="bccIntro.leadA" className={styles.leadA}>
              BCDR scattered across vault blades is unmanageable at scale.
            </Editable>{' '}
            <Editable as="span" id="bccIntro.leadB" className={styles.leadB}>
              BCC unifies it — and now expands to Zone Resiliency, HA, Backup &amp; DR, and Ransomware Protection.
            </Editable>
          </p>
        </header>

        <div className={styles.stage}>
          <figure className={styles.shotFrame}>
            <div className={styles.shotChrome}>
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.chromeLabel}>Azure portal · Resiliency · Overview</span>
            </div>
            <img
              src={`${import.meta.env.BASE_URL}bcc-dashboard.png`}
              alt=""
              aria-hidden="true"
              className={styles.shot}
            />
          </figure>

          <EditableList
            id="bccIntro.capabilities"
            items={CAPABILITIES}
            keyOf={(i) => i.id}
            className={styles.cards}
            itemClassName={styles.card}
          >
            {(i) => (
              <>
                <Editable as="h3" id={`bccIntro.capabilities.${i.id}.title`} className={styles.cardTitle}>
                  {i.title}
                </Editable>
                <Editable as="p" id={`bccIntro.capabilities.${i.id}.body`} multiline className={styles.cardBody}>
                  {i.body}
                </Editable>
              </>
            )}
          </EditableList>
        </div>

        <div className={styles.callout}>
          <Editable as="span" id="bccIntro.callout.label" className={styles.calloutLabel}>
            New name · same cockpit
          </Editable>
          <Editable as="p" id="bccIntro.callout.body" multiline className={styles.calloutBody}>
            BCC is now branded <strong>Resiliency in Azure</strong>. The next two slides deep-dive Azure Backup and Azure Site Recovery surfaced through it.
          </Editable>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="bccIntro.footer">Enterprise Resilience · Business Continuity Center</Editable>} />
    </Slide>
  )
}
