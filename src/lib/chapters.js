// Chapter mapping for the Enterprise Resilience deck.
// Mapping is by slide index in deck.config.js.
// Update CHAPTER_RANGES if the deck order changes.

export const CHAPTERS = {
  intro:    { id: 'intro',    label: 'Intro',    short: '·' },
  protect:  { id: 'protect',  label: 'Protect',  short: 'P', accent: '#F59E0B' },
  recover:  { id: 'recover',  label: 'Recover',  short: 'R', accent: '#3B82F6' },
  improve:  { id: 'improve',  label: 'Improve',  short: 'I', accent: '#10B981' },
  outro:    { id: 'outro',    label: 'Thanks',   short: '·' },
}

export const TRACKED_CHAPTERS = [CHAPTERS.protect, CHAPTERS.recover, CHAPTERS.improve]

// Slide ranges (inclusive start, exclusive end) — see deck.config.js for order.
const CHAPTER_RANGES = [
  { start: 0,  end: 2,  chapter: CHAPTERS.intro },
  { start: 2,  end: 8,  chapter: CHAPTERS.protect },
  { start: 8,  end: 17, chapter: CHAPTERS.recover },
  { start: 17, end: 20, chapter: CHAPTERS.improve },
  { start: 20, end: 21, chapter: CHAPTERS.outro },
]

export function getChapter(index) {
  const range = CHAPTER_RANGES.find(r => index >= r.start && index < r.end)
  return range?.chapter ?? CHAPTERS.intro
}

export function getChapterClass(index) {
  return `chapter-${getChapter(index).id}`
}
