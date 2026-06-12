# Enterprise Resilience — It Matters Now More Than Ever

A presentation deck that makes the business and architectural case for **enterprise
resilience and recovery on Azure**, structured around a simple, memorable arc:
**Protect → Recover → Improve.**

It is the curated, narrative companion to the broader
[`enterprise-resilience-capability-catalog`](https://github.com/aramsmith/enterprise-resilience-capability-catalog)
reference deck — where the catalog is the complete encyclopedia of capabilities, this deck
tells a focused, presentable story.

> **▶ Live deck:** https://aramsmith.github.io/enterprise-resilience-architecture/

---

## The story

| Phase | Slide | Point |
|-------|-------|-------|
| — | **Why resiliency matters** | The threat and availability landscape that makes this urgent now |
| **Protect** | Three failures to defend | The scenarios every enterprise must be ready for |
| | Five pillars of resilience | Govern · Prevent · Detect · Withstand · Recover |
| | Minimum Viable Company (MVC) | The operating core that must survive |
| | Shared responsibility | Three owners working together for reliable systems |
| | MIRP | Recovery objectives (RTO/RPO/MTPD) as business decisions |
| **Recover** | Geographic redundancy | Three nested levels: zones, regions, geographies |
| | HA vs DR patterns | Complementary, not interchangeable |
| | Objectives → capability | Bridging recovery targets to Azure services |
| | Well-Architected Framework | How every pillar contributes |
| | Business Continuity Center | A single cockpit for resilience operations |
| | Immutable backups | Defeating ransomware's first move |
| | Azure Site Recovery | Cross-region VM recovery, orchestrated and tested |
| | Identity resilience | Backups and DR are useless if no one can log in |
| | Azure SRE Agent | AI joins the on-call rotation |
| **Improve** | Detect fast to recover fast | AIOps and continuous improvement |
| | Closing | Resilience is a journey, not a project |

A presenter **switchboard** (hidden tool slide) lets you toggle slides on/off for different
audiences.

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

Slides live in `src/slides/` and are registered/ordered in `deck.config.js`. Most on-slide
text is wrapped in `<Editable>` so it can be edited inline in dev mode. This repo is set up so
GitHub Copilot can author and refine slides for you — see `AGENTS.md`.

## Deployment

The deck auto-deploys to GitHub Pages on every push to `main` via
[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

---

*Vendor-neutral reference content. Not an official Microsoft publication.*
