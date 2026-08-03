# Design System — Platform Migratory

## Direction
**Warm professional legaltech.** Trust, clarity, human warmth. Same product structure; refined visual system.

## Color tokens

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `primary` | `#1E3A5F` | `#7BA3D1` | CTAs, links, active nav, focus |
| `primary-foreground` | `#FFFCFA` | `#12151A` | Text on primary fills |
| `brand` | `#1E3A5F` | `#1E3A5F` | Logo mark / auth panel (stable ink) |
| `background` | `#F6F4F1` | `#12151A` | App canvas |
| `surface` | `#FFFCFA` | `#1A1F27` | Cards, sidebar, header |
| `foreground` | `#3F3C38` | `#EDE9E3` | Body text |
| `muted` | `#6B6560` | `#A39D94` | Secondary text |
| `border` | `#E5E0D8` | `#2C333E` | Hairlines |
| `success` / `warning` / `error` | warm semantic | slightly brighter | Status |

Theme toggle: `ThemeToggle` in dashboard header and auth. Preference stored in `pm-theme` (`light` \| `dark`); defaults to system.

Do **not** use raw Tailwind `blue-*` for brand meaning — use `primary` and opacity modifiers.

## Typography
- **UI / body:** Source Sans 3 (`font-sans`)
- **Brand / page titles (sparingly):** Source Serif 4 (`font-display`)
- Hierarchy: page title ~`text-3xl font-semibold tracking-tight`, section `text-xl`, body `text-sm`/`text-base`, meta `text-xs text-muted`

## Shape & elevation
- Controls (button, input): `rounded-md`
- Cards / modals / panels: `rounded-xl`
- Pills / avatars: `rounded-full`
- Default elevation: `shadow-sm` on surfaces; modals `shadow-xl`
- Borders: `border-border` (warm), avoid cold pure gray borders

## Components
- Prefer `src/components/ui/*` primitives
- Status via `Badge` variants (incl. `info` → primary soft)
- Alerts via semantic tokens, not Tailwind green/red/blue defaults
- Empty states: icon + short copy + optional action (`EmptyState`)
- Tables: shared header/row rhythm (`text-xs uppercase text-muted`, `px-6 py-3/4`)

## Brand mark
- Monogram **PM** in ink primary field; wordmark **Platform Migratory** in display/sans
- No emoji logo; same mark in auth, sidebar, favicon, OG

## Motion
- Subtle only: fade/opacity, 150–200ms ease; no bounce/elastic
- Avoid dead `animate-in` utility classes unless a real animation plugin is present

## Surfaces by area
- **Landing (`/`):** Persuade exception surface — expanded palette (ink + teal + amber + sky mesh), product miniatures (DocumentCard / Insights de IA), full scroll story; single CTA **Hacer trámite**; no vanity metrics; motion via `landing-animate`. App/auth keep the restrained token set.
- **Auth:** warm gradient ink panel (not flat neon blue); calm form column on `background`; login links back to landing
- **App shell:** `surface` sidebar/header, `background` main
- **Cliente:** welcoming but adult (no decorative emoji in headings); WhatsApp FAB here, not on landing
- **Abogado:** denser, same tokens; status color only through Badge/Alert
