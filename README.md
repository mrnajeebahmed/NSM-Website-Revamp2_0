# NSM Technologies

Marketing site for NSM Technologies. Visitors can read the services, industries, and solutions, run the four assessment tools, talk to the on-site advisor, and request a strategy call.

## Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS
- Geist Sans and Geist Mono
- GSAP and Lenis for scroll motion, Framer Motion where a component already uses it
- Lead storage in Postgres when `DATABASE_URL` is set, otherwise `data/leads.json`
- Optional Resend email for new leads

Node.js 20 or newer.

## Local setup

```bash
npm install
cp .env.example .env
npm run dev
```

Fill `.env` from `.env.example`. Leave `RESEND_API_KEY` and `DATABASE_URL` empty to run with no email service and no database. Leads then append to `data/leads.json`, which is gitignored.

```bash
npm run build
npm start
```

`npm run build` produces a standalone server and copies static files into `.next/standalone`. `npm start` runs `node .next/standalone/server.js`. `npm run verify` checks the assessment tools.

The dev server is [http://localhost:3000](http://localhost:3000).

## GoDaddy package

Shared PHP hosting cannot run this app. Use a plan with cPanel **Setup Node.js App** (Passenger) and Node 20 or newer. Full steps are in [DEPLOY-GODADDY.md](DEPLOY-GODADDY.md).

1. `npm run build`
2. Copy `DEPLOY-GODADDY.md` and `.env.example` into `.next/standalone/`
3. Zip the contents of `.next/standalone` so `server.js`, `package.json`, `.next`, `public`, and `node_modules` sit at the root of the archive
4. Upload and extract that zip. Copy `.env.example` to `.env` and set the same variables in the Node.js App panel
5. Startup file: `server.js`. Passenger sets `PORT`
6. Point `nsmtechnologies.com` at the host and turn on SSL

Do not commit the zip, `.next`, or `node_modules`.

## Design and brand

- Do not mention Pakistan, and do not name an owner, anywhere on the site.
- Imagery stays faceless and specific to the work. Do not drop in generic stock photos.
- Palette is black, white, `#3B82F6`, and `#1D4ED8`, set in Geist.
- The home hero fills the viewport (`100svh` / `100dvh`).
- Call-to-action labels stay on one line at mobile and tablet widths.
- Desktop navigation is about 72–80px tall, with 15–16px links and a lockup large enough to read at a glance.
- Images and image cards lift slightly on hover (`translateY(-8px)`), with a soft shadow and a blue edge. Respect `prefers-reduced-motion`, and do not lift on touch.

## Open items

- Tighten the content security policy. `script-src` currently allows `'unsafe-inline'`, which is weaker if a page is ever injected with HTML.
- Rate limits for `/api/lead` and `/api/chat` live in process memory. They reset on restart and are not shared across instances. Make them persistent.
- A lawyer still needs to review the privacy and terms pages.
