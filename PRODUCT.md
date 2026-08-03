# Platform Migratory

## Product type
Product with a public entry landing (Persuade) plus authenticated app UI / dashboards (Operate).

## What it is
Web platform for **Regularización Extraordinaria 2026**: anonymous visitors land on a calm CTA-led page; clients complete a migratory regularization application (wizard, family group, documents); lawyers and admins manage cases (directory, expediente, communications).

## Audience
- **Clients**: people in a legal immigration process who need clarity, calm guidance, and trust.
- **Lawyers / admins**: professionals reviewing expedientes who need density, status clarity, and efficiency.

## Brand
- **Name:** Platform Migratory (always full name in chrome)
- **Program:** Regularización Extraordinaria 2026
- **Tagline:** Gestiona tu proceso migratorio de manera simple, segura y 100% digital. Asesoría legal experta a tu alcance.
- **Canonical URL:** https://platform-migratory-frontend.pages.dev/

## Voice & tone
Professional warm (legaltech humano): serious enough for law, approachable for clients. Clear Spanish. No hype, no childish playfulness, no cold bureaucracy.

## Design lane
Warm professional legal: deep desaturated ink blue, warm off-whites, refined serif for brand moments + humanist sans for UI.

## Anti-references
- Inter / system default as the only face
- Bright neon SaaS blue (#1F4FD8 and Tailwind `blue-500`)
- Purple-to-indigo gradients
- Nested cards, emoji as logo, generic AI dashboard chrome
- Pure cold gray canvases

## Constraints
- Public `/` is the landing for anonymous visitors; authenticated users on `/` go to their dashboard
- Landing CTA is only **Hacer trámite** → `/auth/login`; no WhatsApp FAB on the landing
- Keep WhatsApp FAB as third-party green accent inside the client app shell
- Do not reorganize authenticated modules or navigation IA
- Iterate visually without forcing commits
