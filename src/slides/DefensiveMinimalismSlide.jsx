import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './DefensiveMinimalismSlide.module.css'

const REGISTER = [
  { id: 'api', exposure: 'Public API · orders', owner: 'Payments team', reason: 'Partner orders', expiry: '31 Mar 2027', status: 'keep', statusLabel: 'Renewed' },
  { id: 'storage', exposure: 'Storage account · exports', owner: 'Data platform', reason: 'Finance export', expiry: '15 Jan 2027', status: 'due', statusLabel: 'Review due' },
  { id: 'webhook', exposure: 'SaaS webhook · campaigns', owner: 'Marketing ops', reason: 'Lead sync', expiry: '28 Feb 2027', status: 'keep', statusLabel: 'Renewed' },
  { id: 'secret', exposure: 'App secret · legacy CRM', owner: 'No owner', reason: 'Unknown', expiry: 'Expired', status: 'remove', statusLabel: 'Remove' },
  { id: 'rdp', exposure: 'VM · RDP port 3389', owner: 'No owner', reason: '“Temporary”', expiry: 'None set', status: 'remove', statusLabel: 'Remove' },
]

const BLOCKS = [
  { id: 'private-link', name: 'Private Link & private endpoints', desc: 'Keep PaaS traffic off the public internet.' },
  { id: 'waf', name: 'Front Door or App Gateway WAF', desc: 'One guarded front door for what must stay public.' },
  { id: 'easm', name: 'Defender External Attack Surface Management', desc: 'See our surface the way an attacker sees it.' },
  { id: 'policy', name: 'Azure Policy', desc: 'Deny public network access by default.' },
]

const QUOTES = [
  { id: 'elze', text: 'Limited attacker attention was never a control.', by: 'Justin Elze, TrustedSec (quoted by Florian Roth)' },
  { id: 'roth', text: 'The limit on deep attention used to be human time. Now it’s compute.', by: 'Florian Roth' },
]

export default function DefensiveMinimalismSlide({ index }) {
  return (
    <Slide index={index} className={styles.minimalism}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Editable as="p" id="minimalism.eyebrow" className={styles.eyebrow}>
          Defensive minimalism
        </Editable>
        <Editable as="h2" id="minimalism.title" className={styles.title}>
          The Minimum Viable Company is also the smallest surface we defend
        </Editable>

        <div className={styles.rule}>
          <Editable as="span" id="minimalism.rule.label" className={styles.ruleLabel}>
            The rule
          </Editable>
          <Editable as="p" id="minimalism.rule.text" multiline className={styles.ruleText}>
            Every exposed endpoint, secret and integration needs an owner, a reason and an expiry date.
          </Editable>
          <Editable as="p" id="minimalism.rule.punch" className={styles.rulePunch}>
            No renewal means removal.
          </Editable>
        </div>

        <div className={styles.grid}>
          <div className={styles.register}>
            <div className={styles.panelHead}>
              <Editable as="span" id="minimalism.register.title" className={styles.panelLabel}>
                Exposure register · example
              </Editable>
            </div>
            <div className={`${styles.row} ${styles.headRow}`} aria-hidden="true">
              <span>Exposure</span>
              <span>Owner</span>
              <span>Reason</span>
              <span>Expires</span>
              <span>Status</span>
            </div>
            <EditableList
              id="minimalism.register.rows"
              items={REGISTER}
              keyOf={(r) => r.id}
              className={styles.rows}
              itemClassName={styles.rowItem}
            >
              {(r) => (
                <div className={`${styles.row} ${r.status === 'remove' ? styles.rowRemove : ''}`}>
                  <Editable as="span" id={`minimalism.register.rows.${r.id}.exposure`} className={styles.cellExposure}>
                    {r.exposure}
                  </Editable>
                  <Editable as="span" id={`minimalism.register.rows.${r.id}.owner`} className={r.status === 'remove' ? styles.cellMissing : styles.cell}>
                    {r.owner}
                  </Editable>
                  <Editable as="span" id={`minimalism.register.rows.${r.id}.reason`} className={r.status === 'remove' ? styles.cellMissing : styles.cell}>
                    {r.reason}
                  </Editable>
                  <Editable as="span" id={`minimalism.register.rows.${r.id}.expiry`} className={r.status === 'remove' ? styles.cellMissing : styles.cellDate}>
                    {r.expiry}
                  </Editable>
                  <Editable as="span" id={`minimalism.register.rows.${r.id}.status`} className={`${styles.badge} ${styles[`badge_${r.status}`]}`}>
                    {r.statusLabel}
                  </Editable>
                </div>
              )}
            </EditableList>
          </div>

          <div className={styles.blocks}>
            <div className={styles.panelHead}>
              <Editable as="span" id="minimalism.blocks.title" className={styles.panelLabel}>
                Azure building blocks
              </Editable>
            </div>
            <EditableList
              id="minimalism.blocks.items"
              items={BLOCKS}
              keyOf={(b) => b.id}
              className={styles.blockList}
              itemClassName={styles.block}
            >
              {(b) => (
                <>
                  <Editable as="span" id={`minimalism.blocks.items.${b.id}.name`} className={styles.blockName}>
                    {b.name}
                  </Editable>
                  <Editable as="p" id={`minimalism.blocks.items.${b.id}.desc`} className={styles.blockDesc}>
                    {b.desc}
                  </Editable>
                </>
              )}
            </EditableList>
          </div>
        </div>

        <EditableList
          id="minimalism.quotes"
          items={QUOTES}
          keyOf={(q) => q.id}
          className={styles.quotes}
          itemClassName={styles.quote}
        >
          {(q) => (
            <>
              <Editable as="p" id={`minimalism.quotes.${q.id}.text`} multiline className={styles.quoteText}>
                {`“${q.text}”`}
              </Editable>
              <Editable as="span" id={`minimalism.quotes.${q.id}.by`} className={styles.quoteBy}>
                {`— ${q.by}`}
              </Editable>
            </>
          )}
        </EditableList>

        <Editable as="p" id="minimalism.source" className={styles.source}>
          Source: Florian Roth, “The Age of Defensive Minimalism” (2026). Register rows are illustrative.
        </Editable>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="minimalism.footer">Enterprise Resilience · Defensive minimalism</Editable>} />
    </Slide>
  )
}
