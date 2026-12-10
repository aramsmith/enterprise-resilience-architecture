# Enterprise Resilience — It Matters Now More Than Ever

A presentation deck that makes the business and architectural case for **enterprise
resilience and recovery on Azure**, structured around a simple, memorable arc:
**Protect → Respond → Recover → Improve.**

It is the curated, narrative companion to the broader
[`enterprise-resilience-capability-catalog`](https://github.com/aramsmith/enterprise-resilience-capability-catalog)
reference deck — where the catalog is the complete encyclopedia of capabilities, this deck
tells a focused, presentable story.

> **▶ Live deck:** https://aramsmith.github.io/enterprise-resilience-architecture/

The December 2026 update responds to AI-speed attacks: attackers now hand off access in
seconds and attack backups and identity first. The architecture response is written up as
seven TOGAF-style principles in
[`docs/architecture-principles-ai-speed-threats.md`](docs/architecture-principles-ai-speed-threats.md).

---

## The story

| Phase | Slide | Point |
|-------|-------|-------|
| — | **Cover** | Live counter of 22-second hand-off windows (Mandiant M-Trends 2026) |
| | **Why now** | Verified 2026 threat figures and what they mean for the Minimum Viable Company |
| | **The new clock** | Dwell, breakout, hand-off and time-to-encrypt — minutes is the leading edge, not the median |
| **Protect** | Failure scenarios | Ransomware as "recovery denial", region outage, identity compromise |
| | Five pillars of resilience | Govern · Prevent · Detect · Withstand · Recover |
| | Minimum Viable Company (MVC) | The operating core that must survive |
| | Defensive minimalism | The MVC is the smallest surface we defend — every exposure has an owner, a reason and an expiry date |
| | Shared responsibility | Three owners working together for reliable systems |
| | MIRP | RTO/RPO/MTPD plus four clocks: detect → isolate → restore → verify |
| **Respond** | Speed is the new perimeter | Chapter divider |
| | Pre-authorised containment | Three board-approved tiers: autonomous, notify-and-veto, named approver |
| | Secure the defenders' AI | Agents and MCP tools are privileged identities and untrusted code |
| | Attack yourself | Weekly agentic self-test and a 02:00 Sunday restore drill |
| **Recover** | Geographic redundancy | Three nested levels: zones, regions, geographies |
| | HA vs DR patterns | Complementary, not interchangeable |
| | Objectives → capability | Bridging recovery targets to Azure services |
| | Well-Architected Framework | How every pillar contributes, incl. attack-surface reduction |
| | Business Continuity Center | A single cockpit for resilience operations |
| | Immutable backups | Identity-isolated recovery plane, Multi-User Authorization, clean-room restore |
| | Azure Site Recovery | Orchestrated failover — and why replication alone is no ransomware answer |
| | Identity resilience | Workload identities, no long-lived secrets, the "company in a box" recovery tenant |
| | Azure SRE Agent | AI joins the on-call rotation, inside approval guardrails |
| **Improve** | Detect fast to recover fast | AIOps and machine-speed security response |
| | Closing | Measure your four clocks, approve containment tiers, rehearse |
| — | Sources | Every figure in the deck, with its source |

A presenter **switchboard** (hidden tool slide) lets you toggle slides on/off for different
audiences.

### Classic slides and the `v1-classic` tag

The previous version of the deck is kept in two ways:

- **Classic variants in the deck.** Every slide that changed substantially in the December
  2026 update still exists as a "(classic)" slide, placed right after its new version. Classic
  slides are hidden by default. Turn them on per audience in the switchboard. The
  switchboard's **Defaults** button hides them again.
- **Git tag.** The tag `v1-classic` marks the complete deck before the update. To run it:

  ```bash
  git checkout v1-classic
  npm install
  npm run dev
  ```

  Return to the current deck with `git checkout main`.

---
## Tech

Built with [DECKIO](https://deckio.art) — slides are React/JSX components rendered by
`@deckio/deck-engine` and bundled with Vite. Dark theme, accent `#49C5B1`, with custom SVG
illustrations and a chapter progress tracker.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:5173. Navigate with the on-screen arrows or the ← / → keys.

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build
```

## Editing

Slides live in `src/slides/` and are registered/ordered in `deck.config.js`. Keep `src/lib/slideRegistry.js` in the same order: it drives the switchboard, the chapter tracker, the chapter colours and which slides are hidden by default. Most on-slide
text is wrapped in `<Editable>` so it can be edited inline in dev mode. This repo is set up so
GitHub Copilot can author and refine slides for you — see `AGENTS.md`.

## Deployment

The deck auto-deploys to GitHub Pages on every push to `main` via
[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

---

## References

Figures in the deck come only from these sources. The AWS 12.7-minute run was against a
honeypot, not a real breach.

- Mandiant M-Trends 2026 — https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026
- CrowdStrike Global Threat Report 2026 — https://www.crowdstrike.com/en-us/press-releases/2026-crowdstrike-global-threat-report/
- Sophos Active Adversary Report 2026 — https://www.sophos.com/en-us/press/press-releases/sophos-active-adversary-report-2026-identity-attacks-dominate-as-threat-groups-proliferate
- AWS MadPot (3 Dec 2026) — https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence
- Forbes, Amazon CSO Steve Schmidt (25 Nov 2026) — https://www.forbes.com/sites/timkeary/2026/11/25/amazons-cso-warns-about-ai-agent-attacks-that-take-just-minutes/
- FBI advisory (13 Nov 2026) — https://www.ic3.gov/CSA/2026/261113.pdf
- CISA alert (30 Nov 2026) — https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks
- NCSC-UK, "Familiar weaknesses, exploited faster" — https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks
- Microsoft Security blog (5 Nov 2026) — https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/
- Datadog Mitigeddon 2026 — https://securitylabs.datadoghq.com/articles/introducing-mitigeddon/
- Veeam, "From Risk to Resilience: 2025 Ransomware Trends and Proactive Strategies" — https://www.veeam.com/analyst-reports/ransomware-trends_wp.pdf (registration required)
- WorkOS security bulletin (6 Nov 2026) — https://workos.com/security/bulletins/update-for-october-30th-2026-data-security-incident
- CyberFortress, "The 22-Second Window" — https://cyberfortress.com/blog/the-22-second-window-what-ai-has-done-to-the-ransomware-clock/
- Capgemini, "Speed is the new perimeter" — https://www.capgemini.com/insights/expert-perspectives/speed-is-the-new-perimeter-for-the-next-generation-of-cybersecurity/
- Florian Roth, "The Age of Defensive Minimalism" — https://cyb3rops.medium.com/the-age-of-defensive-minimalism-b882c2c7144c

---
*Vendor-neutral reference content. Not an official Microsoft publication.*
