// Chapter mapping for the Enterprise Resilience deck.
// The chapter of each slide comes from src/lib/slideRegistry.js, so the
// tracker and chapter colours follow the deck order automatically.

import { SLIDE_REGISTRY } from './slideRegistry.js'

export const CHAPTERS = {
  intro:    { id: 'intro',    label: 'Intro',    short: '·' },
  protect:  { id: 'protect',  label: 'Protect',  short: 'P', accent: '#F59E0B' },
  respond:  { id: 'respond',  label: 'Respond',  short: 'RS', accent: '#F43F5E' },
  recover:  { id: 'recover',  label: 'Recover',  short: 'RC', accent: '#3B82F6' },
  improve:  { id: 'improve',  label: 'Improve',  short: 'I', accent: '#10B981' },
  outro:    { id: 'outro',    label: 'Thanks',   short: '·' },
}

export const CHAPTER_ORDER = ['intro', 'protect', 'respond', 'recover', 'improve', 'outro']

export const TRACKED_CHAPTERS = [CHAPTERS.protect, CHAPTERS.respond, CHAPTERS.recover, CHAPTERS.improve]

export function getChapter(index) {
  const entry = SLIDE_REGISTRY[index]
  return (entry && CHAPTERS[entry.chapter]) || CHAPTERS.intro
}

export function getChapterClass(index) {
  return `chapter-${getChapter(index).id}`
}

// Chapter colours are applied through the engine's data-slide attribute.
// The variable sets live in src/styles/chapters.css (.slide.chapter-*);
// here we emit the matching data-slide selectors once, at module load,
// before the first render, so there is no flash of the default accent.
const CHAPTER_VARS = {
  protect: '--accent: var(--ch-protect); --accent-soft: var(--ch-protect-soft); --green: var(--ch-protect-warm); --cyan: var(--ch-protect-deep);',
  respond: '--accent: var(--ch-respond); --accent-soft: var(--ch-respond-soft); --green: var(--ch-respond-warm); --cyan: var(--ch-respond-deep);',
  recover: '--accent: var(--ch-recover); --accent-soft: var(--ch-recover-soft); --green: var(--ch-recover-light); --cyan: var(--ch-recover-deep); --muted-foreground: var(--ch-recover-muted);',
  improve: '--accent: var(--ch-improve); --accent-soft: var(--ch-improve-soft); --green: var(--ch-improve-bright); --cyan: var(--ch-improve-deep);',
}

export function buildChapterCss() {
  return Object.entries(CHAPTER_VARS)
    .map(([chapter, vars]) => {
      const selectors = SLIDE_REGISTRY
        .filter((s) => s.chapter === chapter)
        .map((s) => `.slide[data-slide="${s.i}"]`)
      return selectors.length ? `${selectors.join(',\n')} { ${vars} }` : ''
    })
    .join('\n')
}

if (typeof document !== 'undefined' && !document.getElementById('chapter-colors')) {
  const style = document.createElement('style')
  style.id = 'chapter-colors'
  style.textContent = buildChapterCss()
  document.head.appendChild(style)
}
