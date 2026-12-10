import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import SlideCounter from '../components/SlideCounter.jsx'
import Reveal from '../components/Reveal.jsx'
import styles from './SourcesSlide.module.css'

const GROUPS = [
  {
    id: 'reports',
    heading: 'Threat intelligence reports',
    items: [
      {
        id: 'mandiant',
        publisher: 'Mandiant (Google Cloud)',
        title: 'M-Trends 2026',
        url: 'https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026',
        short: 'cloud.google.com/…/m-trends-2026',
      },
      {
        id: 'crowdstrike',
        publisher: 'CrowdStrike',
        title: '2026 Global Threat Report',
        url: 'https://www.crowdstrike.com/en-us/press-releases/2026-crowdstrike-global-threat-report/',
        short: 'crowdstrike.com/…/2026-crowdstrike-global-threat-report',
      },
      {
        id: 'sophos',
        publisher: 'Sophos',
        title: 'Active Adversary Report 2026',
        url: 'https://www.sophos.com/en-us/press/press-releases/sophos-active-adversary-report-2026-identity-attacks-dominate-as-threat-groups-proliferate',
        short: 'sophos.com/…/sophos-active-adversary-report-2026',
      },
      {
        id: 'aws',
        publisher: 'AWS',
        title: 'MadPot AI threat intelligence · 3 Dec 2026',
        url: 'https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence',
        short: 'aboutamazon.com/…/aws-madpot-ai-threat-intelligence',
      },
      {
        id: 'veeam',
        publisher: 'Veeam',
        title: 'From Risk to Resilience: 2025 Ransomware Trends and Proactive Strategies',
        url: 'https://www.veeam.com/analyst-reports/ransomware-trends_wp.pdf',
        short: 'veeam.com/analyst-reports/ransomware-trends_wp.pdf',
      },
    ],
  },
  {
    id: 'government',
    heading: 'Government advisories',
    items: [
      {
        id: 'fbi',
        publisher: 'FBI (IC3)',
        title: 'Cybersecurity advisory on ARTEX · 13 Nov 2026',
        url: 'https://www.ic3.gov/CSA/2026/261113.pdf',
        short: 'ic3.gov/CSA/2026/261113.pdf',
      },
      {
        id: 'cisa',
        publisher: 'CISA',
        title: 'Defending against malicious use of agentic offensive frameworks · 30 Nov 2026',
        url: 'https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks',
        short: 'cisa.gov/…/2026/11/30/…',
      },
      {
        id: 'ncsc',
        publisher: 'NCSC-UK',
        title: 'Familiar weaknesses, exploited faster',
        url: 'https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks',
        short: 'ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster…',
      },
    ],
  },
  {
    id: 'vendor',
    heading: 'Vendor research',
    items: [
      {
        id: 'microsoft',
        publisher: 'Microsoft Security blog',
        title: 'Threat actors use agentic AI tooling to find and abuse exposed secrets · 5 Nov 2026',
        url: 'https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/',
        short: 'microsoft.com/en-us/security/blog/2026/11/05/…',
      },
      {
        id: 'datadog',
        publisher: 'Datadog Security Labs',
        title: 'Introducing Mitigeddon · 2026',
        url: 'https://securitylabs.datadoghq.com/articles/introducing-mitigeddon/',
        short: 'securitylabs.datadoghq.com/articles/introducing-mitigeddon',
      },
      {
        id: 'workos',
        publisher: 'WorkOS',
        title: 'Security bulletin: update for the 30 Oct 2026 incident · 6 Nov 2026',
        url: 'https://workos.com/security/bulletins/update-for-october-30th-2026-data-security-incident',
        short: 'workos.com/security/bulletins/…',
      },
    ],
  },
  {
    id: 'articles',
    heading: 'Articles',
    items: [
      {
        id: 'cyberfortress',
        publisher: 'CyberFortress',
        title: 'The 22-second window: what AI has done to the ransomware clock',
        url: 'https://cyberfortress.com/blog/the-22-second-window-what-ai-has-done-to-the-ransomware-clock/',
        short: 'cyberfortress.com/blog/the-22-second-window…',
      },
      {
        id: 'forbes',
        publisher: 'Forbes · Tim Keary',
        title: "Amazon's CSO warns about AI agent attacks that take just minutes · 25 Nov 2026",
        url: 'https://www.forbes.com/sites/timkeary/2026/11/25/amazons-cso-warns-about-ai-agent-attacks-that-take-just-minutes/',
        short: 'forbes.com/sites/timkeary/2026/11/25/…',
      },
      {
        id: 'capgemini',
        publisher: 'Capgemini · Marco Pereira',
        title: 'Speed is the new perimeter',
        url: 'https://www.capgemini.com/insights/expert-perspectives/speed-is-the-new-perimeter-for-the-next-generation-of-cybersecurity/',
        short: 'capgemini.com/…/speed-is-the-new-perimeter…',
      },
      {
        id: 'roth',
        publisher: 'Florian Roth (Medium)',
        title: 'The age of defensive minimalism',
        url: 'https://cyb3rops.medium.com/the-age-of-defensive-minimalism-b882c2c7144c',
        short: 'cyb3rops.medium.com/the-age-of-defensive-minimalism',
      },
    ],
  },
]

function SourceGroup({ group }) {
  return (
    <section className={styles.group}>
      <Editable as="h3" id={`sources.${group.id}.heading`} className={styles.groupTitle}>
        {group.heading}
      </Editable>
      <EditableList
        id={`sources.${group.id}.items`}
        items={group.items}
        keyOf={(i) => i.id}
        className={styles.list}
        itemClassName={styles.item}
      >
        {(item) => (
          <>
            <Editable as="span" id={`sources.${group.id}.${item.id}.publisher`} className={styles.publisher}>
              {item.publisher}
            </Editable>
            <Editable as="span" id={`sources.${group.id}.${item.id}.title`} className={styles.itemTitle}>
              {item.title}
            </Editable>
            <a className={styles.link} href={item.url} target="_blank" rel="noreferrer">
              {item.short}
            </a>
          </>
        )}
      </EditableList>
    </section>
  )
}

const byId = Object.fromEntries(GROUPS.map((g) => [g.id, g]))
const COLUMNS = [[byId.reports], [byId.government, byId.vendor], [byId.articles]]

export default function SourcesSlide({ index }) {
  return (
    <Slide index={index} className={styles.sources}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Reveal index={index} as="header" className={styles.header}>
          <Editable as="p" id="sources.eyebrow" className={styles.eyebrow}>
            Sources
          </Editable>
          <Editable as="h2" id="sources.title" className={styles.title}>
            Where the numbers come from
          </Editable>
        </Reveal>

        <div className={styles.columns}>
          {COLUMNS.map((col, ci) => (
            <Reveal key={ci} index={index} delay={140 + ci * 110} className={styles.column}>
              {col.map((g) => (
                <SourceGroup key={g.id} group={g} />
              ))}
            </Reveal>
          ))}
        </div>

        <Reveal index={index} delay={520} className={styles.note}>
          <Editable as="p" id="sources.note" className={styles.noteText}>
            Figures are quoted from the sources; the AWS 12.7-minute run was against a honeypot.
          </Editable>
        </Reveal>
      </div>

      <SlideCounter />

      <BottomBar text={<Editable as="span" id="sources.footer">Enterprise Resilience · Sources</Editable>} />
    </Slide>
  )
}
