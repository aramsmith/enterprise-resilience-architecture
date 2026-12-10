// Slide registry used by the SwitchboardSlide, the chapter tracker and the
// hidden-slides store. Mirrors deck.config.js — keep both lists in the same
// order. Indices (`i`) are assigned from array position.
//
// Flags:
//   divider          — chapter divider slide
//   classic          — the pre-2026-12 ("v1-classic") version of a slide that
//                      has a refreshed V2 next to it
//   hiddenByDefault  — hidden on first load (classic variants, switchboard)
//   tools            — presenter tool, excluded from presentable counts

const ENTRIES = [
  { title: 'Cover',                                 chapter: 'intro',   budgetMin: 1.0 },
  { title: 'Cover (classic)',                       chapter: 'intro',   budgetMin: 1.0, classic: true, hiddenByDefault: true },
  { title: 'Why now',                               chapter: 'intro',   budgetMin: 3.0 },
  { title: 'Why now (classic)',                     chapter: 'intro',   budgetMin: 3.0, classic: true, hiddenByDefault: true },
  { title: 'The new clock',                         chapter: 'intro',   budgetMin: 3.0 },
  { title: 'PROTECT',                               chapter: 'protect', divider: true, budgetMin: 0.5 },
  { title: 'Failure scenarios',                     chapter: 'protect', budgetMin: 2.5 },
  { title: 'Failure scenarios (classic)',           chapter: 'protect', budgetMin: 2.5, classic: true, hiddenByDefault: true },
  { title: 'Pillars of resilience',                 chapter: 'protect', budgetMin: 2.5 },
  { title: 'Minimum Viable Company',                chapter: 'protect', budgetMin: 2.5 },
  { title: 'Defensive minimalism',                  chapter: 'protect', budgetMin: 2.5 },
  { title: 'Shared responsibility',                 chapter: 'protect', budgetMin: 1.5 },
  { title: 'Incident response (MIRP)',              chapter: 'protect', budgetMin: 2.5 },
  { title: 'Incident response (MIRP) (classic)',    chapter: 'protect', budgetMin: 2.0, classic: true, hiddenByDefault: true },
  { title: 'RESPOND',                               chapter: 'respond', divider: true, budgetMin: 0.5 },
  { title: 'Pre-authorised containment',            chapter: 'respond', budgetMin: 3.0 },
  { title: "Secure the defenders' AI",              chapter: 'respond', budgetMin: 2.5 },
  { title: 'Attack yourself',                       chapter: 'respond', budgetMin: 2.0 },
  { title: 'RECOVER',                               chapter: 'recover', divider: true, budgetMin: 0.5 },
  { title: 'Azure geographies',                     chapter: 'recover', budgetMin: 2.0 },
  { title: 'Resiliency patterns',                   chapter: 'recover', budgetMin: 2.0 },
  { title: 'Decision bridge',                       chapter: 'recover', budgetMin: 2.5 },
  { title: 'Well-Architected Framework',            chapter: 'recover', budgetMin: 2.0 },
  { title: 'Well-Architected Framework (classic)',  chapter: 'recover', budgetMin: 2.5, classic: true, hiddenByDefault: true },
  { title: 'Business Continuity Center',            chapter: 'recover', budgetMin: 1.5 },
  { title: 'BCC · Backup',                          chapter: 'recover', budgetMin: 2.5 },
  { title: 'BCC · Backup (classic)',                chapter: 'recover', budgetMin: 3.0, classic: true, hiddenByDefault: true },
  { title: 'BCC · ASR',                             chapter: 'recover', budgetMin: 2.0 },
  { title: 'BCC · ASR (classic)',                   chapter: 'recover', budgetMin: 3.0, classic: true, hiddenByDefault: true },
  { title: 'Identity resilience',                   chapter: 'recover', budgetMin: 2.5 },
  { title: 'Identity resilience (classic)',         chapter: 'recover', budgetMin: 2.5, classic: true, hiddenByDefault: true },
  { title: 'Azure SRE Agent',                       chapter: 'recover', budgetMin: 2.5 },
  { title: 'Azure SRE Agent (classic)',             chapter: 'recover', budgetMin: 2.5, classic: true, hiddenByDefault: true },
  { title: 'IMPROVE',                               chapter: 'improve', divider: true, budgetMin: 0.5 },
  { title: 'AIOps & machine-speed response',        chapter: 'improve', budgetMin: 2.5 },
  { title: 'AIOps & Service Health (classic)',      chapter: 'improve', budgetMin: 3.0, classic: true, hiddenByDefault: true },
  { title: 'Closing thoughts',                      chapter: 'improve', budgetMin: 2.0 },
  { title: 'Closing thoughts (classic)',            chapter: 'improve', budgetMin: 2.0, classic: true, hiddenByDefault: true },
  { title: 'Sources',                               chapter: 'outro',   budgetMin: 0.5 },
  { title: 'Thank you',                             chapter: 'outro',   budgetMin: 0.5 },
  { title: 'Switchboard',                           chapter: 'outro',   tools: true, hiddenByDefault: true, budgetMin: 0.0 },
]

export const SLIDE_REGISTRY = ENTRIES.map((entry, i) => ({ i, ...entry }))
