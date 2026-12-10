import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './ContainmentTiersSlide.module.css'

const TIERS = [
  {
    id: 'tier1',
    tier: 'Tier 1',
    mode: 'Autonomous',
    rule: 'Act now. Tell people after.',
    actions: [
      { id: 'disable', text: 'Disable a compromised account' },
      { id: 'revoke', text: 'Revoke sessions and tokens' },
      { id: 'endpoint', text: 'Isolate one endpoint' },
    ],
    decider: 'Automation · seconds',
  },
  {
    id: 'tier2',
    tier: 'Tier 2',
    mode: 'Notify and veto',
    rule: 'Act unless a human says stop.',
    actions: [
      { id: 'segment', text: 'Isolate a network segment' },
      { id: 'veto', text: 'On-call engineer can veto in a fixed window' },
    ],
    decider: 'On-call engineer · minutes',
  },
  {
    id: 'tier3',
    tier: 'Tier 3',
    mode: 'Named approver',
    rule: 'A human decides, with a time-boxed default.',
    actions: [
      { id: 'failover', text: 'Fail over a business service' },
      { id: 'shutdown', text: 'Shut down a service with MTPD impact' },
    ],
    decider: 'Named business owner · default applies when time runs out',
  },
]

const BLOCKS = [
  { id: 'xdr', name: 'Defender XDR', detail: 'Automatic attack disruption' },
  { id: 'sentinel', name: 'Microsoft Sentinel', detail: 'Automation rules + Logic Apps playbooks' },
  { id: 'sre', name: 'Azure SRE Agent', detail: 'Runs inside the tier guardrails' },
]

export default function ContainmentTiersSlide({ index }) {
  return (
    <Slide index={index} className={styles.containment}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.headText}>
            <Editable as="p" id="containment.eyebrow" className={styles.eyebrow}>
              Respond · Pre-authorised containment
            </Editable>
            <Editable as="h2" id="containment.title" className={styles.title}>
              Decide the containment before the incident
            </Editable>
            <p className={styles.lead}>
              <Editable as="span" id="containment.leadA" className={styles.leadA}>
                The board approves these tiers like risk appetite.
              </Editable>{' '}
              <Editable as="span" id="containment.leadB" className={styles.leadB}>
                At 02:00 the SOC acts, with no meeting.
              </Editable>
            </p>
          </div>
          <figure className={styles.quote}>
            <Editable as="blockquote" id="containment.quote" multiline className={styles.quoteText}>
              “An alert can arrive in seconds. The decision to take a production system offline can still take an hour.”
            </Editable>
            <Editable as="figcaption" id="containment.quoteBy" className={styles.quoteBy}>
              — Florian Roth
            </Editable>
          </figure>
        </header>

        <div className={styles.scale} aria-hidden="true">
          <span>Faster · smaller blast radius</span>
          <span className={styles.scaleLine} />
          <span>Slower · bigger business impact</span>
        </div>

        <EditableList
          id="containment.tiers"
          items={TIERS}
          keyOf={(t) => t.id}
          className={styles.tiers}
          itemClassName={styles.tier}
        >
          {(t) => (
            <>
              <div className={styles.tierHead}>
                <Editable as="span" id={`containment.tiers.${t.id}.tier`} className={styles.tierBadge}>
                  {t.tier}
                </Editable>
                <Editable as="h3" id={`containment.tiers.${t.id}.mode`} className={styles.tierMode}>
                  {t.mode}
                </Editable>
              </div>
              <Editable as="p" id={`containment.tiers.${t.id}.rule`} className={styles.tierRule}>
                {t.rule}
              </Editable>
              <ul className={styles.actions}>
                {t.actions.map((a) => (
                  <li key={a.id} className={styles.action}>
                    <Editable as="span" id={`containment.tiers.${t.id}.actions.${a.id}`}>{a.text}</Editable>
                  </li>
                ))}
              </ul>
              <Editable as="p" id={`containment.tiers.${t.id}.decider`} className={styles.decider}>
                {t.decider}
              </Editable>
            </>
          )}
        </EditableList>

        <div className={styles.bottom}>
          <div className={styles.azure}>
            <div className={styles.azureHead}>
              <Editable as="p" id="containment.azure.heading" className={styles.panelLabel}>
                Azure building blocks
              </Editable>
              <Editable as="p" id="containment.azure.principle" className={styles.principle}>
                Deterministic automation first. AI where it adds value.
              </Editable>
            </div>
            <EditableList
              id="containment.azure.blocks"
              items={BLOCKS}
              keyOf={(b) => b.id}
              className={styles.blocks}
              itemClassName={styles.block}
            >
              {(b) => (
                <>
                  <Editable as="span" id={`containment.azure.blocks.${b.id}.name`} className={styles.blockName}>
                    {b.name}
                  </Editable>
                  <Editable as="span" id={`containment.azure.blocks.${b.id}.detail`} className={styles.blockDetail}>
                    {b.detail}
                  </Editable>
                </>
              )}
            </EditableList>
          </div>

          <div className={styles.warning}>
            <Editable as="p" id="containment.warning.label" className={styles.warningLabel}>
              Warning
            </Editable>
            <Editable as="p" id="containment.warning.text" multiline className={styles.warningText}>
              Fast but wrong containment causes its own outage. Tier rules need an accurate inventory: the MVC dependency map.
            </Editable>
          </div>
        </div>

        <Editable as="p" id="containment.source" className={styles.source}>
          Sources: Capgemini, “Speed is the new perimeter” (“AI last”); Florian Roth, “The Age of Defensive Minimalism”.
        </Editable>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="containment.footer">Enterprise Resilience · Respond · Containment tiers</Editable>} />
    </Slide>
  )
}
