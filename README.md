# assemomar.me

Personal portfolio for **Assem Omar** — Full-Stack Software Engineer specializing in ASP.NET Core, C#, and Angular.

> design IS the product

## Built With

| Layer | Technology |
|-------|-----------|
| Runtime | React 19, TypeScript 6 |
| Build | Vite 8, React Compiler, Babel |
| Styling | Tailwind CSS 4, OKLCH color, motion |
| Animation | Framer Motion (`motion/react`), Lenis (smooth scroll) |
| Icons | Lucide React |
| Utilities | clsx, tailwind-merge |

## Features

### Preloader
Service boot sequence — 13 lines at 160ms intervals, 520ms hold, 400ms fade. Blocks scroll until boot completes, then gates hero entrance animations.

### Hero
- Name clip-up word reveals (Fraunces editorial serif for first name, Space Grotesk for last)
- Coral hairline draws left-to-right
- Role line with location + availability
- Live request log strip — 33 API endpoints streaming infinitely at 240ms, rolling buffer of 20

### About
Expertise grid with Lucide icons, bio, and dedicated footer contact.

### Experience
Timeline with role, company, location, date range, and highlight bullets.

### Projects
One-per-screen spreads with self-drawing SVG architecture diagrams (Clean Architecture, Client-Server, Hub-and-Spoke, RAG Pipeline). Scroll-linked figure parallax with glow reveal.

### Skills
Categorized grid across 8 groups (Languages, Backend, Frontend, Databases, Architecture, AI/ML, Testing, DevOps).

### Education & Certifications
Institution, degree, field, GPA, and notes.

### Contact
Email, phone, LinkedIn, GitHub with copy-to-clipboard and protocol stripping.

### UI Details
- Custom cursor (circular, follows pointer, hides system cursor)
- Grain overlay (subtle noise texture)
- Status bar with page title, build info, and time
- Fade-up reveal on scroll for all sections
- `prefers-reduced-motion` respected everywhere

## Project Structure

```
src/
├── components/          # Shared UI: BrandIcons, CustomCursor, Footer, GrainOverlay, Plate, Reveal, StatusBar
├── features/            # Feature-first modules
│   ├── about/           # Bio + expertise grid
│   ├── contact/         # Contact info + copy button
│   ├── education/       # Education timeline
│   ├── experience/      # Work experience timeline
│   ├── hero/            # Hero section + request log
│   ├── preloader/       # Boot sequence preloader
│   ├── profile/         # Shared CV data + types
│   ├── projects/        # Project spreads + SVG diagrams
│   └── skills/          # Skills grid
├── lib/                 # Global hooks (useSmoothScroll)
├── App.tsx              # Layout shell
├── index.css            # Tailwind theme tokens + keyframes
└── main.tsx             # Entry point
```

Each feature contains its own `types.ts`, `components/`, `hooks/`, `constants/`, and `utils/` as needed.

## Design System

| Token | Value |
|-------|-------|
| Background | `oklch(0.13 0.02 260)` — deep navy |
| Surface | `oklch(0.17 0.02 260)` — card |
| Rule | `oklch(0.25 0.02 260)` — border |
| Paper | `oklch(0.96 0.01 100)` — text |
| Coral | `oklch(0.65 0.18 25)` — accent |

Fonts: Space Grotesk (UI), Fraunces (serif accent), Space Mono (code/logs).

## Getting Started

```bash
npm install
npm run dev       # dev server at localhost:5173
npm run build     # typecheck + production build
npm run lint      # ESLint
npm run preview   # preview production build
```

## Deployment

Build outputs to `dist/`. Static files ready for any host (Vercel, Netlify, Cloudflare Pages, etc).

### SEO
- Open Graph / Twitter Card meta tags with full-size OG image
- JSON-LD structured data (Person schema with address, education, skills)
- Canonical URL, sitemap.xml, robots.txt
- Font preload for critical paths

## License

MIT
