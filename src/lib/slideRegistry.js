// Slide registry used by the SwitchboardSlide to render a dashboard view.
// Mirrors deck.config.js — keep in sync if you reorder slides.

export const SLIDE_REGISTRY = [
  { i: 0,  title: 'Cover',                       chapter: 'intro',   budgetMin: 1.0 },
  { i: 1,  title: 'Why now',                     chapter: 'intro',   budgetMin: 3.0 },
  { i: 2,  title: 'PROTECT',                     chapter: 'protect', divider: true, budgetMin: 0.5 },
  { i: 3,  title: 'Failure scenarios',           chapter: 'protect', budgetMin: 2.5 },
  { i: 4,  title: 'Pillars of resilience',       chapter: 'protect', budgetMin: 3.0 },
  { i: 5,  title: 'Minimum Viable Company',      chapter: 'protect', budgetMin: 3.0 },
  { i: 6,  title: 'Shared responsibility',       chapter: 'protect', budgetMin: 2.0 },
  { i: 7,  title: 'Incident response (MIRP)',    chapter: 'protect', budgetMin: 2.0 },
  { i: 8,  title: 'RECOVER',                     chapter: 'recover', divider: true, budgetMin: 0.5 },
  { i: 9,  title: 'Azure geographies',           chapter: 'recover', budgetMin: 3.0 },
  { i: 10, title: 'Resiliency patterns',         chapter: 'recover', budgetMin: 2.5 },
  { i: 11, title: 'Decision bridge',             chapter: 'recover', budgetMin: 3.0 },
  { i: 12, title: 'Well-Architected Framework',  chapter: 'recover', budgetMin: 2.5 },
  { i: 13, title: 'Business Continuity Center',  chapter: 'recover', budgetMin: 2.0 },
  { i: 14, title: 'BCC · Backup',                chapter: 'recover', budgetMin: 3.0 },
  { i: 15, title: 'BCC · ASR',                   chapter: 'recover', budgetMin: 3.0 },
  { i: 16, title: 'Identity resilience',         chapter: 'recover', budgetMin: 2.5 },
  { i: 17, title: 'Azure SRE Agent',             chapter: 'recover', budgetMin: 2.5 },
  { i: 18, title: 'IMPROVE',                     chapter: 'improve', divider: true, budgetMin: 0.5 },
  { i: 19, title: 'AIOps & Service Health',      chapter: 'improve', budgetMin: 3.0 },
  { i: 20, title: 'Closing thoughts',            chapter: 'improve', budgetMin: 2.0 },
  { i: 21, title: 'Thank you',                   chapter: 'outro',   budgetMin: 0.5 },
  { i: 22, title: 'Switchboard',                 chapter: 'outro',   tools: true,    budgetMin: 0.0 },
]
