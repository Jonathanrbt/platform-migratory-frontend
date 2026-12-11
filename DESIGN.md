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
- **Symbol:** a case file whose route rises to its destination — the stamp-red dot. Story: *your file moves forward*. Avoids sector clichés (globe, plane, passport).
- **Wordmark:** **Platform** in Bricolage Grotesque Bold (tracking −4%) + ***Migratory*** in Instrument Serif Italic (110%). Always the full name.
- **Colours** (`brand-ink` `#15233A`, `brand-paper` `#F2EBDF`, `brand-stamp` `#C0462C`): ink symbol on light, paper symbol on dark; the dot stays stamp red in both. The route is a true knockout, so the symbol works on any background.
- **Assets** (`public/brand/`, outlined text, no font dependency): `logo.svg` / `logo-dark.svg` (horizontal, primary), `logo-stacked*.svg`, `mark.svg` / `mark-dark.svg`, `mark-mono.svg` (single colour: the dot is knocked out too). `public/favicon.svg` is a bolder variant that switches colour with the browser theme; `apple-touch-icon.png` and `og-image-v2.jpg` are rendered from the same mark. When the OG image changes, give it a new filename (`og-image-v3.jpg`, …) and update `index.html`: social networks cache link previews by image URL.
- **In code:** `BrandLogo` (lockup) and `BrandMark` (symbol, `currentColor`) in `src/components/common/`. `BrandMark` geometry mirrors the SVG files: change both together.
- **Rules:** clear space = the height of the folder tab on every side; minimum size 16 px for the symbol, 96 px wide for the horizontal logo; don't recolour the dot, stretch, rotate (except the playful inline use in the landing headline), outline or add effects; don't set the wordmark in other fonts.

## Motion
- Subtle only: fade/opacity, 150–200ms ease; no bounce/elastic
- Avoid dead `animate-in` utility classes unless a real animation plugin is present

## Surfaces by area
- **Landing (`/`):** Persuade exception surface, "the case file on the desk" — warm paper canvas, brand ink, one stamp-red accent and folder tints (sage / butter / sky) as tabbed bento cards; tactile objects (manila folder, rubber stamp, index cards) instead of gradient meshes or dark full-bleed bands. Type: Bricolage Grotesque display + Instrument Serif italic accent words + IBM Plex Mono labels, body in Source Sans 3. Styles live in `src/pages/landing/landing.css` (`lp-*`, Tailwind `components` layer); single CTA **Hacer trámite**; no vanity metrics; scroll reveals via `lp-animate` / `lp-in`, disabled under reduced motion. App/auth keep the restrained token set.
- **Auth:** warm gradient ink panel (not flat neon blue); calm form column on `background`; login links back to landing
- **App shell:** `surface` sidebar/header, `background` main
- **Cliente:** welcoming but adult (no decorative emoji in headings); WhatsApp FAB here, not on landing
- **Abogado:** denser, same tokens; status color only through Badge/Alert
