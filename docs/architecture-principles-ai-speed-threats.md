# Architecture principles for AI-speed threats

**Status:** Approved for the Enterprise Resilience deck, December 2026.
**Scope:** Azure enterprise resilience architecture. Applies to the Protect, Respond, Recover and Improve phases.
**Format:** TOGAF architecture principles (Name, Statement, Rationale, Implications).

## Why these principles

Attackers now use AI and automation. This changes the speed and the scale of attacks. It does not change the techniques.

- The median hand-off from initial access to a second attacker group fell from more than 8 hours (2022) to 22 seconds (2025). Source: Mandiant M-Trends 2026.
- The average eCrime breakout time is 29 minutes. The fastest is 27 seconds. Source: CrowdStrike Global Threat Report 2026.
- An AI agent ran 94 steps in about 12.7 minutes against an AWS honeypot. This was a honeypot, not a real breach. AWS has moderate confidence that the agent was autonomous. Source: AWS MadPot, 3 December 2026.
- Ransomware now aims at "recovery denial". Attackers attack backups, identity and hypervisors first. Source: Mandiant M-Trends 2026. 89% of organizations hit by ransomware had their backup repositories targeted. Source: Veeam, 2025 Ransomware Trends and Proactive Strategies.

Keep a sense of proportion. The median time from disclosure to exploitation is still 33 days (Datadog Mitigeddon 2026). Minutes is the leading edge, not the median. Sophos found "no evidence of a major AI-driven transformation". The basics still decide the outcome: identity, telemetry and recoverability.

## Principle overview

| ID | Name | One-line statement |
|----|------|--------------------|
| A | Speed is a resilience KPI | We measure and improve four clocks, not one recovery time. |
| B | Defensive minimalism | Every exposure has an owner, a reason and an expiry date. |
| C | Identity and secrets first | We protect identities and secrets before anything else. |
| D | Isolated recovery plane | We can recover from a separate, clean "company in a box". |
| E | Pre-authorised containment | The board approves containment actions before an incident. |
| F | Secure our own AI | We treat AI agents and tools as privileged identities and untrusted code. |
| G | Rehearse against an adversary | We test recovery under attack conditions, at the worst time. |

---

## A. Speed is a resilience KPI

**Statement.** We measure recovery as four sequential clocks: detect, isolate, restore and verify. We report time-to-detect and time-to-contain next to RTO, RPO and MTPD.

**Rationale.**
- Recovery time is not one number. It is four clocks in sequence (CyberFortress).
- A good RTO does not help if detection takes days. Attackers can hand off access in 22 seconds (Mandiant).
- "Speed is the new perimeter" (Marco Pereira, Capgemini). Speed is now a design property, not only an operations property.

**Implications.**
- Add time-to-detect and time-to-contain as KPIs in the Major Incident Response Plan (MIRP).
- Set a target for each clock per MVC tier.
- Measure each clock in every drill and in every real incident. Report the trend to the board.
- Collect telemetry centrally so the detect clock can start: Azure Monitor, Log Analytics, Microsoft Sentinel.

**Azure building blocks.** Azure Monitor, Log Analytics, Microsoft Sentinel, Microsoft Defender XDR, Azure Business Continuity Center.

---

## B. Defensive minimalism

**Statement.** The Minimum Viable Company is also the smallest surface we defend. Every exposed endpoint, secret and integration has an owner, a reason and an expiry date. No renewal means removal.

**Rationale.**
- Agentic offensive frameworks find every gap in the basics, everywhere at once (CISA, NCSC-UK: "Familiar weaknesses, exploited faster").
- "Limited attacker attention was never a control." — Justin Elze, TrustedSec, as quoted by Florian Roth.
- "The limit on deep attention used to be human time. Now it's compute." — Florian Roth.
- Exploits are the top initial access vector (32%). Mean time to exploit is about −7 days, so many exploits arrive before the patch (Mandiant).

**Implications.**
- Keep an exposure register. Each entry has an owner, a business reason and an expiry date.
- Remove what nobody renews.
- Make private access the default. Deny public network access by policy.
- Find unknown exposure continuously, not once a year.

**Azure building blocks.** Azure Private Link and private endpoints, Azure Front Door or Application Gateway with WAF, Microsoft Defender External Attack Surface Management, Azure Policy (deny public network access).

---

## C. Identity and secrets first

**Statement.** We protect human identities, workload identities and secrets before other assets. We do not use long-lived secrets.

**Rationale.**
- 67% of incidents are rooted in identity. MFA was missing in 59% of cases (Sophos Active Adversary Report 2026).
- The median time to reach Active Directory is 3.4 hours (Sophos).
- Microsoft observed a leaked GitHub secret used to exfiltrate Azure Key Vault data in 5 minutes (Microsoft Security blog, 5 November 2026).

**Implications.**
- Use managed identities and workload identity federation. Remove long-lived secrets and keys.
- Apply Conditional Access to workload identities.
- Scan code and pipelines for secrets. Rotate any exposed secret at once. A secret deleted from a file stays valid until it is rotated.
- Keep separate recovery administrators and break-glass accounts. Test them every quarter.

**Azure building blocks.** Microsoft Entra ID, Managed identities, Workload identity federation, Conditional Access for workload identities, Privileged Identity Management (PIM), Azure Key Vault, GitHub secret scanning / GitHub Advanced Security, Microsoft Defender for Cloud.

---

## D. Isolated recovery plane

**Statement.** We can recover the Minimum Viable Company from a separate, identity-isolated recovery plane: a "company in a box".

**Rationale.**
- Ransomware aims at recovery denial. Attackers target backups, identity and hypervisors (Mandiant). 89% of organizations hit by ransomware had their backup repositories targeted (Veeam 2025).
- Replication also replicates corruption and encryption. Azure Site Recovery alone is not a ransomware answer.

**Implications.**
- Build a recovery tenant: a separate minimal Entra tenant and subscription. It holds MVC backups, break-glass identities and a clean-room landing zone.
- Use immutable vaults, soft delete and Multi-User Authorization with Resource Guard.
- Keep retention longer than the likely dwell time.
- Restore into a clean room first. Verify the restore before you reconnect it to production.
- Pair Azure Site Recovery with point-in-time immutable backups.

**Azure building blocks.** Azure Backup (immutable vaults, soft delete, Multi-User Authorization, Resource Guard), Azure Site Recovery, Azure Business Continuity Center, separate Microsoft Entra tenant, Azure landing zone for clean-room recovery.

---

## E. Pre-authorised containment

**Statement.** The board approves containment actions in three tiers before an incident. The SOC does not need a meeting at 02:00.

**Rationale.**
- "An alert can arrive in seconds. The decision to take a production system offline can still take an hour." — Florian Roth.
- "You can't patch in a 30-day cycle anymore." — Steve Schmidt, Amazon CSO (via Forbes, 25 November 2026).
- Use deterministic automation first and AI where it adds value ("AI last", Capgemini).

**Implications.**
- **Tier 1 — autonomous.** Disable a compromised account, revoke sessions, isolate one endpoint.
- **Tier 2 — notify and veto.** Isolate a network segment. A human can stop the action within a set time.
- **Tier 3 — named human approver with a time-boxed default.** Fail over or shut down a business service with MTPD impact.
- Record the tiers and decision rights in the MIRP. Approve them like risk appetite.
- Fast but wrong containment can cause its own outage. Keep an accurate inventory and the MVC dependency map.

**Azure building blocks.** Microsoft Defender XDR automatic attack disruption, Microsoft Sentinel automation rules and Logic Apps playbooks, Azure SRE Agent with guardrails, Azure Monitor action groups.

---

## F. Secure our own AI

**Statement.** We treat AI agents and their tools, including MCP tools, as privileged identities and as untrusted code.

**Rationale.**
- AWS saw a rise of about 800% in exploit attempts against AI software from Q1 to Q3 2026. AWS also saw attempted MCP tool poisoning (AWS MadPot, 3 December 2026).
- Defensive AI agents often hold broad permissions. An attacker who controls the agent controls those permissions.

**Implications.**
- Give each agent a managed identity with least privilege.
- Allow-list MCP tools and pin their versions.
- Route model and tool calls through an AI gateway. Log every invocation.
- Monitor AI workloads for threats.

**Azure building blocks.** Managed identities, Azure API Management as AI gateway, Azure Monitor and Log Analytics, Microsoft Defender for AI services, Azure Policy.

---

## G. Rehearse against an adversary

**Statement.** We test our own exposure and our recovery under attack conditions, often and at the worst time.

**Rationale.**
- Attackers test our surface continuously with agentic tools. We must find the gaps first.
- After its October 2026 incident, WorkOS began to regularly test its internet-facing systems with ARTEX. The tests look for systems that are exposed without need and for credentials that can be guessed (WorkOS security bulletin, 6 November 2026).
- 88% of ransomware payloads run outside business hours (Sophos Active Adversary Report 2026).

**Implications.**
- Run a weekly agentic self-test of the external surface.
- Run an adversarial restore drill at 02:00 on a Sunday. Assume corrupted snapshots and a compromised identity.
- Measure the four clocks in each drill (principle A).
- Feed findings back into the exposure register (principle B) and the containment tiers (principle E).

**Azure building blocks.** Azure Chaos Studio, Microsoft Defender External Attack Surface Management, Azure Backup test restores, Azure Site Recovery test failover, Azure Business Continuity Center.

---

## Sources

- Mandiant M-Trends 2026 — https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026
- CrowdStrike Global Threat Report 2026 — https://www.crowdstrike.com/en-us/press-releases/2026-crowdstrike-global-threat-report/
- Sophos Active Adversary Report 2026 — https://www.sophos.com/en-us/press/press-releases/sophos-active-adversary-report-2026-identity-attacks-dominate-as-threat-groups-proliferate
- AWS MadPot, 3 December 2026 — https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence
- Forbes, Steve Schmidt (Amazon CSO), 25 November 2026 — https://www.forbes.com/sites/timkeary/2026/11/25/amazons-cso-warns-about-ai-agent-attacks-that-take-just-minutes/
- FBI advisory, 13 November 2026 (ARTEX intrusions reached privileged access in under 3 hours) — https://www.ic3.gov/CSA/2026/261113.pdf
- CISA alert, 30 November 2026 — https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks
- NCSC-UK, "Familiar weaknesses, exploited faster" — https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks
- Microsoft Security blog, 5 November 2026 — https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/
- Datadog Mitigeddon 2026 — https://securitylabs.datadoghq.com/articles/introducing-mitigeddon/
- Veeam, "From Risk to Resilience: 2025 Ransomware Trends and Proactive Strategies" (survey of 1,300 organizations; registration required) — https://www.veeam.com/analyst-reports/ransomware-trends_wp.pdf
- WorkOS security bulletin, "Update for October 30th, 2026 Data Security Incident", 6 November 2026 — https://workos.com/security/bulletins/update-for-october-30th-2026-data-security-incident
- CyberFortress, "The 22-Second Window" — https://cyberfortress.com/blog/the-22-second-window-what-ai-has-done-to-the-ransomware-clock/
- Capgemini, "Speed is the new perimeter" — https://www.capgemini.com/insights/expert-perspectives/speed-is-the-new-perimeter-for-the-next-generation-of-cybersecurity/
- Florian Roth, "The Age of Defensive Minimalism" — https://cyb3rops.medium.com/the-age-of-defensive-minimalism-b882c2c7144c
