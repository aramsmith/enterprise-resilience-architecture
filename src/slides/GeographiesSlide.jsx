import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import Globe3D from '../components/Globe3D.jsx'
import styles from './GeographiesSlide.module.css'

const REGIONS = [
  {
    id: 'west-europe',
    name: 'West Europe',
    role: 'Primary deployment unit',
    zones: [
      { id: 'zone-1', label: 'Zone 1' },
      { id: 'zone-2', label: 'Zone 2' },
      { id: 'zone-3', label: 'Zone 3' },
    ],
  },
  {
    id: 'north-europe',
    name: 'North Europe',
    role: 'Paired region for DR',
    zones: [
      { id: 'zone-1', label: 'Zone 1' },
      { id: 'zone-2', label: 'Zone 2' },
      { id: 'zone-3', label: 'Zone 3' },
    ],
  },
]

export default function GeographiesSlide({ index }) {
  return (
    <Slide index={index} className={styles.geographies}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <section className={styles.copy}>
          <Editable as="p" id="geographies.eyebrow" className={styles.eyebrow}>
            Azure geography model
          </Editable>
          <Editable as="h2" id="geographies.title" className={styles.title}>
            Three nested levels of geographic redundancy
          </Editable>
          <Editable as="p" id="geographies.lead" multiline className={styles.lead}>
            Three choices per workload: HA inside a region, DR across regions, or residency within a geography.
          </Editable>
          <div className={styles.takeaway}>
            <Editable as="span" id="geographies.takeawayLabel" className={styles.takeawayLabel}>
              Key takeaway
            </Editable>
            <Editable as="p" id="geographies.takeawayIntro" multiline className={styles.takeawayIntro}>
              Pick the redundancy level per workload tier — driven by RTO, RPO, compliance, and cost.
            </Editable>
            <ul className={styles.takeawayList}>
              <li className={styles.takeawayBullet}>
                <Editable as="span" id="geographies.takeaway.zoneLabel" className={styles.takeawayBulletLabel}>Zone</Editable>
                <Editable as="span" id="geographies.takeaway.zoneText" className={styles.takeawayBulletText}>HA within a region</Editable>
              </li>
              <li className={styles.takeawayBullet}>
                <Editable as="span" id="geographies.takeaway.regionLabel" className={styles.takeawayBulletLabel}>Region pair / flexibility</Editable>
                <Editable as="span" id="geographies.takeaway.regionText" className={styles.takeawayBulletText}>Cross-region DR within a geography</Editable>
              </li>
              <li className={styles.takeawayBullet}>
                <Editable as="span" id="geographies.takeaway.geoLabel" className={styles.takeawayBulletLabel}>Geography</Editable>
                <Editable as="span" id="geographies.takeaway.geoText" className={styles.takeawayBulletText}>Data residency & compliance boundary</Editable>
              </li>
            </ul>
          </div>
          <div className={styles.statsRow}>
            <div className={styles.stats}>
              <div className={styles.statCard}>
                <Editable as="span" id="geographies.stats.regions.number" className={styles.statNumber}>80</Editable>
                <Editable as="span" id="geographies.stats.regions.label" className={styles.statLabel}>Azure regions</Editable>
              </div>
              <div className={styles.statCard}>
                <Editable as="span" id="geographies.stats.datacenters.number" className={styles.statNumber}>400+</Editable>
                <Editable as="span" id="geographies.stats.datacenters.label" className={styles.statLabel}>datacenters</Editable>
              </div>
              <div className={styles.statCard}>
                <Editable as="span" id="geographies.stats.countries.number" className={styles.statNumber}>30+</Editable>
                <Editable as="span" id="geographies.stats.countries.label" className={styles.statLabel}>countries</Editable>
              </div>
              <div className={styles.statCard}>
                <Editable as="span" id="geographies.stats.fiber.number" className={styles.statNumber}>800k+</Editable>
                <Editable as="span" id="geographies.stats.fiber.label" className={styles.statLabel}>km of fiber</Editable>
              </div>
            </div>
            <figure className={styles.globe}>
              <div className={styles.globeFrame}>
                <Globe3D size={124} />
              </div>
              <Editable as="figcaption" id="geographies.globe.caption" className={styles.globeCaption}>
                190+ edge locations
              </Editable>
            </figure>
          </div>
        </section>

        <section className={styles.schematic}>
          <div className={styles.geographyBox}>
            <div className={styles.layerHeader}>
              <Editable as="span" id="geographies.geography.label" className={styles.layerLabel}>
                Geography
              </Editable>
              <Editable as="span" id="geographies.geography.example" className={styles.layerExample}>
                Europe
              </Editable>
            </div>
            <Editable as="p" id="geographies.geography.description" multiline className={styles.layerDescription}>
              Data residency boundary · compliance scope · contains one or more regions
            </Editable>

            <div className={styles.regionShell}>
              <div className={styles.regionShellHeader}>
                <Editable as="span" id="geographies.region.label" className={styles.layerLabel}>
                  Regions
                </Editable>
                <Editable as="span" id="geographies.region.description" className={styles.layerDescriptionShort}>
                  Independent deployment units, paired for disaster recovery
                </Editable>
              </div>

              <EditableList
                id="geographies.regions"
                items={REGIONS}
                keyOf={(i) => i.id}
                className={styles.regionGrid}
                itemClassName={styles.regionCard}
              >
                {(region) => (
                  <>
                    <Editable as="h3" id={`geographies.regions.${region.id}.name`} className={styles.regionName}>
                      {region.name}
                    </Editable>
                    <Editable as="p" id={`geographies.regions.${region.id}.role`} className={styles.regionRole}>
                      {region.role}
                    </Editable>

                    <div className={styles.zoneSection}>
                      <Editable as="span" id={`geographies.regions.${region.id}.zoneLabel`} className={styles.zoneSectionLabel}>
                        Availability Zones
                      </Editable>
                      <EditableList
                        id={`geographies.regions.${region.id}.zones`}
                        items={region.zones}
                        keyOf={(i) => i.id}
                        className={styles.zoneGrid}
                        itemClassName={styles.zone}
                      >
                        {(zone) => (
                          <Editable as="span" id={`geographies.regions.${region.id}.zones.${zone.id}.label`}>
                            {zone.label}
                          </Editable>
                        )}
                      </EditableList>
                      <Editable as="p" id={`geographies.regions.${region.id}.zoneNote`} className={styles.zoneNote}>
                        Independent power · network · cooling
                      </Editable>
                    </div>
                  </>
                )}
              </EditableList>

              <div className={styles.pairCallout}>
                <div className={styles.pairMode}>
                  <span className={styles.pairArrow} aria-hidden="true">↔</span>
                  <div className={styles.pairText}>
                    <Editable as="span" id="geographies.pairing.fixed.label" className={styles.pairLabel}>
                      Microsoft-defined pair
                    </Editable>
                    <Editable as="span" id="geographies.pairing.fixed.description" className={styles.pairDescription}>
                      Legacy regions · e.g., West Europe ↔ North Europe
                    </Editable>
                  </div>
                </div>
                <div className={styles.pairDivider} aria-hidden="true" />
                <div className={styles.pairMode}>
                  <span className={styles.pairArrow} aria-hidden="true">⇄</span>
                  <div className={styles.pairText}>
                    <Editable as="span" id="geographies.pairing.flexible.label" className={styles.pairLabel}>
                      Region flexibility
                    </Editable>
                    <Editable as="span" id="geographies.pairing.flexible.description" className={styles.pairDescription}>
                      Newer regions · you choose the secondary (e.g., Sweden Central, Italy North)
                    </Editable>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.legend}>
              <Editable as="span" id="geographies.legend.geography">Geography = residency</Editable>
              <Editable as="span" id="geographies.legend.region">Region = deployment</Editable>
              <Editable as="span" id="geographies.legend.zone">Zone = sub-region HA</Editable>
            </div>
          </div>
        </section>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="geographies.footer">Enterprise Resilience · Geographies, regions & zones</Editable>} />
    </Slide>
  )
}
