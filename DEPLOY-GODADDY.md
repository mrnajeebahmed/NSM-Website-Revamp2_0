# Deploy NSM Technologies on GoDaddy

This package is a Next.js standalone build for cPanel **Setup Node.js App** (Phusion Passenger). It serves the site and the `/api/lead` and `/api/chat` routes. It does not depend on Grok hosting.

## What you need

- A GoDaddy plan that includes the Node.js App selector (typically a VPS or a cPanel plan with "Setup Node.js App"). Shared hosting with only PHP will not run this package. See the last section.
- Node.js 20 or newer in the selector.
- The domain `nsmtechnologies.com` pointed at this hosting account, with SSL.

## 1. Upload

1. In cPanel, open **File Manager** and create a folder outside `public_html` if you can, for example `/home/USER/nsm`. Passenger can use an app root that is not the web root.
2. Upload `nsm-technologies-godaddy.zip` and extract it so `server.js`, `package.json`, `.next`, `public`, and `node_modules` sit in that folder.
3. Copy `.env.example` to `.env` in the same folder and fill in the values. Do not commit `.env`.

## 2. Setup Node.js App

1. cPanel → **Setup Node.js App** → **Create Application**.
2. Node.js version: **20** or newer.
3. Application mode: **Production**.
4. Application root: the folder that contains `server.js`.
5. Application URL: the domain (or a temporary subdomain while you test).
6. Application startup file: `server.js`.
7. Add the environment variables from `.env` in the app's environment UI as well (Passenger does not always load a `.env` file):
   - `RESEND_API_KEY`
   - `LEAD_FROM_EMAIL` (a verified Resend sender, for example `NSM Technologies <hello@nsmtechnologies.com>`)
   - `LEAD_TO_EMAIL` = `hello@nsmtechnologies.com`
   - `SITE_INDEXABLE` = `true`
   - `NEXT_PUBLIC_SITE_URL` = `https://nsmtechnologies.com`
   - `DATABASE_URL` only if you have Postgres. Apply `migrations/002_rate_limits.sql` from the source repository before deployment for shared request limits. Leave it unset to run with no database.
8. The standalone build already includes production dependencies. If the panel insists on an install, run `npm install --omit=dev` from the app root. You do not need a second `next build` on the server.
9. Restart the app from the same screen.

Passenger sets `PORT`. `server.js` listens on that port. Do not hard-code 3000.

## 3. DNS and SSL

1. Point the domain's A record (and `www` if you use it) at the hosting IP from GoDaddy.
2. In cPanel, run **SSL/TLS** or AutoSSL for `nsmtechnologies.com` and `www`.
3. After HTTPS works, open `https://nsmtechnologies.com/robots.txt`. It should allow crawling and list the sitemap. Only nsmtechnologies.com and www.nsmtechnologies.com allow indexing by default. Other hosts stay blocked even when SITE_INDEXABLE is true. Use SITE_INDEXABLE=false to pause indexing on production. Ensure the proxy preserves the public Host header.

## 4. Resend (email alerts)

1. In Resend, add the domain `nsmtechnologies.com`.
2. Add the SPF and DKIM records Resend shows to the domain's DNS. Wait until Resend marks the domain verified.
3. Set `LEAD_FROM_EMAIL` to an address on that domain. `LEAD_TO_EMAIL` is `hello@nsmtechnologies.com`.
4. Without these two variables the form still accepts the request and writes `data/leads.json`. With them, every accepted lead is emailed to `LEAD_TO_EMAIL`.

## 5. Test a lead

Submit the contact form with your own address, or:

```bash
curl -s -X POST https://nsmtechnologies.com/api/lead \
  -H 'content-type: application/json' \
  -d '{"name":"Launch test","email":"you@yourcompany.com","company":"Launch","summary":"Tagged test lead from the deploy checklist.","service":"Not sure yet","budget":"Not sure yet"}'
```

Expect `{"reference":"NSM-…","delivery":"stored","emailed":true}`. Confirm the message arrived at hello@nsmtechnologies.com, then delete that test row if you are using Postgres, or remove it from `data/leads.json`.

Also open `/`, `/services/ai-strategy`, and `/assess?tool=roi`.

## 6. Rollback

Keep the previous zip. To roll back: extract it over the app root (or switch the application root to the previous folder) and restart the Node.js app. DNS does not need to change.

## Shared hosting without Node

If the plan has no Node.js app and only serves PHP or static files, this package will not run. The pages and the assessment tools need the Node server. A static export would drop `/api/lead` and `/api/chat`, so the contact form and the advisor would not work. Use a Node-capable plan, or host the app somewhere that runs Node and point the domain at it.
