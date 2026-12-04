# Design System — anv. Portfolio

## Direction
Topographic Tactile Editorial: high-contrast editorial typography over a cool alabaster ground (`#F7F9FB`), paired with crisp `1.5px` carbon-ink (`#0E1116`) borders, offset tactile shadows, and electric cyan (`#00D1FF`) reserved strictly for primary interactive targets and active indicators.

## Palette
| Token | Value | Role |
|---|---|---|
| `--ground` | `#F7F9FB` | Primary canvas & topographic map ground |
| `--surface` | `#FFFFFF` | Card, pill, and drawer surface |
| `--ink` | `#0E1116` | Primary text, borders, and tactile offset shadows |
| `--muted` | `#525B68` | Secondary copy and metadata |
| `--accent` | `#00D1FF` | Primary CTA fill, active filter, live status dot |
| `--accent-deep` | `#007EA7` | High-contrast hover text / bullet marker accent |

## Typography
- **Editorial Italic Display**: `Newsreader` (italic, 400/500) for contrasting lead words (`Systems &`, `Volvo Eicher`, `Selected`, `Technical`, `Honors &`, `Academic`, `Let's build`).
- **Sans UI & Headings**: `Geist` (400–700) with tight negative display tracking (`-0.04em`).
- **Mono Telemetry & Controls**: `Geist Mono` (400/500) for IST clock, tactile buttons, pills, stack chips, and dates.

## Motion
- **Scroll**: `Lenis` (`lerp: 0.09`, `smoothWheel: true`, `anchors: true`) bypassed under `prefers-reduced-motion: reduce`.
- **Entrances**: Single choreographed hero settle (`fade-up-settle` / `cutout-enter` over `620–720ms`, `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Interactions**: Tactile `translate(-1.5px, -1.5px)` lift on buttons/cards, CSS grid-row accordion expansion (`0fr -> 1fr`) on Selected Works, and transform-only scroll cue scaling.
