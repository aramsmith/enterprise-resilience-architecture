import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import styles from './SharedResponsibilitySlide.module.css'

const RESPONSIBILITIES = [
  {
    id: 'microsoft',
    label: 'Microsoft',
    scope: 'Platform foundation',
    items: [
      { id: 'physical-infra', text: 'Physical infrastructure' },
      { id: 'availability-zones', text: 'Availability zones' },
      { id: 'region-pairs', text: 'Region-pair design' },
      { id: 'platform-slas', text: 'Platform uptime SLAs' },
      { id: 'health-telemetry', text: 'Platform health telemetry' },
      { id: 'hardware-refresh', text: 'Hardware refresh' },
    ],
  },
  {
    id: 'customer',
    label: 'Customer architecture & ops',
    scope: 'Cloud operating model',
    items: [
      { id: 'region-selection', text: 'Region selection' },
      { id: 'hadr-patterns', text: 'HA/DR pattern choices' },
      { id: 'network-topology', text: 'Network topology' },
      { id: 'identity-model', text: 'Identity model' },
      { id: 'backup-retention', text: 'Backup & retention policy' },
      { id: 'runbooks-drills', text: 'Runbooks, drills, posture management' },
    ],
  },
  {
    id: 'app-teams',
    label: 'App teams',
    scope: 'Code, data, and behavior',
    items: [
      { id: 'retries-timeouts', text: 'Retries, timeouts, circuit breakers' },
      { id: 'idempotency', text: 'Idempotency' },
      { id: 'data-integrity', text: 'Data integrity' },
      { id: 'observability', text: 'Observability' },
      { id: 'graceful-degradation', text: 'Graceful degradation' },
      { id: 'chaos-testing', text: 'Chaos testing' },
    ],
  },
]

export default function SharedResponsibilitySlide({ index }) {
  return (
    <Slide index={index} className={styles.sharedResponsibility}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Editable as="p" id="sharedResponsibility.eyebrow" className={styles.eyebrow}>
          Shared responsibility model
        </Editable>
        <Editable as="h2" id="sharedResponsibility.title" className={styles.title}>
          Reliable systems require three owners working together
        </Editable>
        <Editable as="p" id="sharedResponsibility.lead" multiline className={styles.lead}>
          Reliability is shared between Microsoft, the customer, and app teams — no single party can deliver it alone.
        </Editable>

        <EditableList
          id="sharedResponsibility.columns"
          items={RESPONSIBILITIES}
          keyOf={(r) => r.id}
          className={styles.columns}
          itemClassName={styles.column}
        >
          {(r) => (
            <>
              <Editable as="span" id={`sharedResponsibility.columns.${r.id}.label`} className={styles.columnLabel}>
                {r.label}
              </Editable>
              <Editable as="p" id={`sharedResponsibility.columns.${r.id}.scope`} className={styles.columnScope}>
                {r.scope}
              </Editable>
              <EditableList
                id={`sharedResponsibility.columns.${r.id}.items`}
                items={r.items}
                keyOf={(i) => i.id}
                className={styles.bullets}
                itemClassName={styles.bullet}
              >
                {(i) => (
                  <Editable as="span" id={`sharedResponsibility.columns.${r.id}.items.${i.id}.text`}>
                    {i.text}
                  </Editable>
                )}
              </EditableList>
            </>
          )}
        </EditableList>

        <div className={styles.callout}>
          <Editable as="p" id="sharedResponsibility.callout" multiline className={styles.calloutText}>
            Microsoft is responsible for reliability OF the cloud; you are responsible for reliability IN the cloud.
          </Editable>
        </div>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="sharedResponsibility.footer">Enterprise Resilience · Shared responsibility</Editable>} />
    </Slide>
  )
}
