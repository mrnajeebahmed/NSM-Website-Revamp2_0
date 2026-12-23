# Agent rules for the NSM Technologies site

Read [README.md](README.md) for the stack, local setup, and GoDaddy packaging. Follow these rules on every change.

## Product

Keep every visitor tool: AI Readiness, the project decision engine, the ROI calculator, Find Your First AI Win, and the advisor chat. Do not remove the contact form.

## Design and brand

- Do not mention Pakistan, and do not name an owner, anywhere on the site, including alt text, metadata, and comments that ship.
- Imagery stays faceless and specific to the work. Do not add generic stock photos.
- Palette is black, white, `#3B82F6`, and `#1D4ED8`. Type is Geist.
- The home hero fills the viewport (`100svh` / `100dvh`).
- Call-to-action labels stay on one line at mobile and tablet widths. Use `white-space: nowrap` and do not shrink the label onto two lines.
- Desktop navigation stays about 72–80px tall, with 15–16px links and a lockup large enough to read at a glance. Body text stays in the 16–18px range. Do not shrink the scale back down on wide layouts.
- Images and image cards lift slightly on hover (`translateY(-8px)`), with a soft shadow and a `#3B82F6` edge. Inner photos may scale to about 1.02 inside an overflow-hidden frame. `prefers-reduced-motion` removes the transition only. The lifted position still applies, including when Windows has animation effects turned off. On a device with no fine pointer, skip the lift or use only a light active state. Gate the hover rule with `any-hover` and `any-pointer`, so a mouse on a touchscreen laptop still lifts.

## Secrets and generated files

- Never commit secrets. `.gitignore` ignores `.env*` and keeps `.env.example`.
- Never commit `data/leads.json`, `node_modules`, `.next`, or zip archives.
- Read configuration from the environment. Document new variables in `.env.example` with empty or sample values only.

## Open items

- Tighten the content security policy. `script-src` currently allows `'unsafe-inline'`.
- Replace the in-memory rate limits on `/api/lead` and `/api/chat` with limits that survive restarts and are shared across instances.
- Do not treat the privacy and terms pages as final. They still need a lawyer's review.
