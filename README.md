# anv. — Minimal Portfolio with Tactile Editorial Design

An example of a straightforward **Vite + React + TypeScript** portfolio paired with an opinionated, high-craft **Topographic Tactile Editorial** design system—simple to run and customize, with intentional layout, typography, and motion.

## Design & Interactive Highlights

- **Topographic Tactile Aesthetic**: Cool alabaster canvas (`#F7F9FB`), `1.5px` carbon-ink (`#0E1116`) card borders with crisp offset shadows, and electric cyan (`#00D1FF`) reserved strictly for primary actions and active states.
- **Editorial Type Pairing**: `Newsreader` (italic display contrast) paired with `Geist` (UI & headings) and `Geist Mono` (telemetry, dates, tags, and controls).
- **Full-Viewport Chapters (`100svh`)**:
  - **Hero**: Four-corner HUD with live Kolkata IST clock, slide-over section drawer, SVG topographic contour backdrop, and a frameless transparent character cutout (`public/anuvab-character.png`).
  - **Track Record & Roles**: 3-column chronological cards covering industry internships and club leadership.
  - **Selected Works**: Domain filters (`All`, `Systems`, `Full-Stack & AI`, `Embedded & Mobile`) and smooth CSS grid-row expandable project breakdowns.
  - **Technical Arsenal**, **Honors & Achievements**, **Education**, and **Contact Finale**.
- **Smooth Motion & Accessibility**: Powered by **Lenis** smooth scrolling (`anchors: true`), keyboard-navigable drawer (`Escape` to close), and full `prefers-reduced-motion` support.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```text
├── public/
│   └── anuvab-character.png     # Frameless hero portrait cutout
├── src/
│   ├── components/
│   │   ├── Nav.tsx              # Corner HUD, live IST clock, navigation drawer
│   │   ├── Hero.tsx             # Full-viewport hero with frameless cutout
│   │   ├── TopoBackground.tsx   # Topographic contour SVG layer
│   │   ├── Experience.tsx       # Track Record & Roles cards
│   │   ├── Projects.tsx         # Filterable, expandable Selected Works
│   │   ├── Skills.tsx           # 6-domain Technical Arsenal grid
│   │   ├── Recognition.tsx      # 2x2 Honors & Achievements cards
│   │   ├── Education.tsx        # Academic Foundation cards
│   │   └── Contact.tsx          # Contact finale & footer links
│   ├── data/
│   │   └── portfolio.ts         # Single source of truth for all content
│   ├── styles/
│   │   ├── tokens.css           # Palette, fluid type scale, tactile shadows
│   │   └── global.css           # Layout, components, responsive & motion rules
│   ├── App.tsx                  # Lenis smooth scroll & active section observer
│   └── main.tsx
├── DESIGN.md                    # Design system documentation
└── PRODUCT.md                   # Product context & brand commitments
```

## Customizing Content

Update [`src/data/portfolio.ts`](src/data/portfolio.ts) to change profile details, roles, projects, skills, achievements, or education, and swap [`public/anuvab-character.png`](public/anuvab-character.png) with your own transparent cutout.
