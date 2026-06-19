# Design

Diverges from the portfolio-from-cv skill defaults. No steel/phosphor/signal tokens, no amber accent, no Archivo Black, no numbered `01`-`06` eyebrows, no GSAP/Lenis, no request log.

## Theme
Dark navy-black with chroma (not gray). One warm coral accent. Architectural-drawing register: hairline rules, plate markers, self-drawing SVG diagrams. The site reads like a set of engineering plates, not an ops console.

Physical scene (from PRODUCT.md): Tuesday afternoon, 12 tabs open. The navy surface is calmer than pure black and distinct from the skill's gray steel; coral is warmer than the skill's amber and rarer in dev portfolios.

## Typography

Two families. Neither is a skill default.

| Role | Family | Weights | Usage |
|---|---|---|---|
| Display + body | `Space Grotesk` | 400, 500, 700 | Name, headings, prose, nav. A grotesk with technical character; versatile at display and body sizes. |
| Mono | `Space Mono` | 400, 700 | Plate markers, stack, period, labels, diagram annotations. The instrumentation voice. |

No Archivo Black. No Manrope. No JetBrains Mono.

**Scale (fluid):**

| Token | Size | Line height | Use |
|---|---|---|---|
| `--text-display` | `clamp(2.75rem, 9vw, 7rem)` | 0.9 | Hero name only |
| `--text-h1` | `clamp(1.75rem, 3.5vw, 2.75rem)` | 1.1 | Spread titles, project titles |
| `--text-h2` | `clamp(1.375rem, 2vw, 1.75rem)` | 1.2 | Sub-headings |
| `--text-h3` | `1.125rem` | 1.3 | Role labels, expertise |
| `--text-body` | `1rem` | 1.6 | Prose |
| `--text-small` | `0.875rem` | 1.5 | Secondary prose |
| `--text-mono` | `0.8125rem` | 1.5 | Plate markers, stack, annotations |
| `--text-label` | `0.6875rem` | 1.4 | Nav, plate markers (uppercase, tracked) |

Body line length capped at 60 to 70ch.

## Color

All OKLCH. Neutrals tinted toward navy (hue 264). Text tinted warm (hue 60) to balance the cool ground. Never `#000` or `#fff`.

### Surface (ink)

| Token | Value | Role |
|---|---|---|
| `--ink` | `oklch(15% 0.025 264)` | Page background (navy-black, chroma clearly visible) |
| `--ink-raised` | `oklch(19% 0.025 264)` | Elevated surface (rare; used only on hover) |
| `--ink-hover` | `oklch(23% 0.026 264)` | Hover lift |
| `--rule` | `oklch(30% 0.02 264)` | Hairline rules, grid lines |
| `--rule-strong` | `oklch(38% 0.022 264)` | Emphasized rules, diagram focus strokes |

### Text (paper)

| Token | Value | Role |
|---|---|---|
| `--paper` | `oklch(93% 0.004 60)` | Primary text (warm off-white) |
| `--paper-dim` | `oklch(64% 0.008 60)` | Secondary text, descriptions |
| `--paper-faint` | `oklch(46% 0.008 60)` | Tertiary, plate markers, watermark |

### Accent (single, committed)

| Token | Value | Role |
|---|---|---|
| `--coral` | `oklch(68% 0.15 25)` | Warm coral. Diagram focus strokes, the one signature moment, hover underline, focus ring. Never gradient, never decorative fill. |

No status colors. No second accent. No request log.

## Layout

Asymmetric full-bleed spreads. No identical card grids. No numbered eyebrow + hairline headers (that was the skill's signature). Each section varies in composition.

| Section | Composition | Notes |
|---|---|---|
| Hero | Full viewport. Name left-aligned, huge. Blueprint frame self-draws behind. One CTA. | No section number. |
| About | Asymmetric two-column: narrow bio left (~55ch), expertise as a vertical labeled list right (not 4 cards). | Varies from hero. |
| Experience | Left-aligned chronological rows. Period (mono) + title + company + flowing highlights. Hairline-separated. No dot markers, no centerline. | Not a centered timeline. |
| Projects (climax) | One full-viewport spread per project. Diagram on one side (alternating L/R per project for rhythm), text on the other. Diagram self-draws on enter. | Strongest treatment. No cards. |
| Skills | A single dense mono manifest: `category — item, item, item` per line, wrapping. One technical document, not 8 cards. | Inverts the skill's 3-col grid. |
| Education | Definition-list rows, hairline-separated. Not cards. | Quiet. |
| Contact | Channel list with copy affordances. No bordered rows. | Restraint. |

**Section markers:** tiny `PL.01`-`PL.06` in mono, top-left margin of each spread, `--paper-faint`, `--text-label` size. A nod to architectural drawing plates. Not big eyebrow numbers, not centered.

**Containers:** `max-width: 88rem` for full-bleed spreads, `60rem` for prose-heavy sections. Generous asymmetric padding, varied per section.

## The diagrams (the signature moment)

Four real architectural SVG diagrams, one per project, tied to that project's actual architecture. Hairline strokes (`--rule`), coral focus strokes (`--coral`) on the load-bearing path. No fills. Self-draw via `stroke-dashoffset` when the spread enters view.

1. **School Management** — 4 concentric rounded rectangles (Clean Architecture rings): Presentation (outer) → Application → Domain (center) → Infrastructure. Inward arrows. `CQRS · MediatR` annotated on the Application ring.
2. **Sport Club** — client/server split. Left box `Angular Client` (Route Guards, Reactive Forms, HTTP Interceptor), right box `ASP.NET Core API` (Controllers, EF Core, UoW), `JWT` arrow between, `SQL Server` cylinder below the API.
3. **AdvancedChat** — SignalR hub star. Center `SignalR Hub`, 4 spokes to `Public`, `Private DM`, `Group`, `Presence`. `SQL Server` cylinder linked below.
4. **RAG System** — left-to-right pipeline: `Documents` → `Chunker` → `OpenAI Embeddings` → `ChromaDB` (cylinder) → `Semantic Retrieval` → `LLM (context-restricted)` → `Answer`.

Each diagram is a React component taking a `draw` boolean. Strokes animate from `stroke-dashoffset: var(--len)` to `0` with staggered `transition-delay`.

## Motion language

No GSAP. No Lenis. No ScrollTrigger. CSS transitions + IntersectionObserver only.

| Moment | Mechanism | Duration | Ease |
|---|---|---|---|
| Hero entrance | Name `clip-path` reveal + blueprint frame self-draw | 1s / 1.4s | `cubic-bezier(0.22, 1, 0.36, 1)` (expo-out) |
| Project diagram self-draw | `stroke-dashoffset` transition, staggered per path | 1.2s per path, 120ms stagger | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Link hover | Coral underline width 0→100% | 0.3s | `ease-out` |

**Nothing else moves.** No scroll-reveal fades on sections (the skill default I copied). No parallax. No smooth-scroll library (native scroll + `scroll-margin-top`).

**prefers-reduced-motion:** all diagrams render fully drawn (`stroke-dashoffset: 0` immediately), hero visible immediately, name clip removed. Hover transitions remain (user-initiated).

## Hard rules (non-negotiable)

- OKLCH only. No `#000`, no `#fff`. Neutrals tinted navy (264), text tinted warm (60).
- One accent (`--coral`). Never gradient text. Never decorative fill.
- No numbered `01`-`06` eyebrow headers. No identical card grids. No centered timeline with dots. No 3-col skill grid. No request log. No GSAP. No Lenis.
- No em dashes in copy. Use commas, colons, semicolons, periods, parentheses.
- prefers-reduced-motion always respected.
- WCAG AA contrast minimum.
- Body line length 60 to 70ch.
- No `console.log`. No commented-out code. No TODOs.
