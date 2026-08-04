# Nomiwear — Astro + Sanity B2C Eyewear

Tech eyewear e-commerce built with **Astro 5** (static generation) + **Sanity CMS**.
Dual product lines: traditional sports eyewear (NOMIVELO / NOMIRUN / NOMIGLACIER / NOMIDIGITAL series) and AI smart glasses.

## Stack
- Astro 5 (static output) + Tailwind CSS + TypeScript
- Sanity CMS (product / post / page schemas in `sanity/schemas/`)
- Netlify deployment (functions + build hooks)

## Local dev
```bash
npm install
npm run dev        # http://localhost:4321
```

Content source: `src/lib/sanity.ts` reads from Sanity when `SANITY_PROJECT_ID` is set,
otherwise falls back to mock data in `src/lib/mockData.ts` (13 products + 6 posts).

## Sanity Studio
```bash
cd studio
npm install
npm run dev        # http://localhost:3333
```
Studio reads `SANITY_STUDIO_PROJECT_ID` from `studio/.env` (already set to `cow9sc92`).

## Connecting content (migration)
1. Create a write token: **sanity.io/manage → project cow9sc92 → API → Add API token** (Editor role)
2. Run the migration (PowerShell):
   ```powershell
   $env:SANITY_WRITE_TOKEN = "<your-token>"
   node scripts/migrate-to-sanity.mjs
   ```
   Idempotent — skips documents whose slug already exists. Migrates 13 products + 6 posts.

## Automatic rebuilds (Sanity → Netlify webhook)
1. Create a **Netlify build hook**: Site settings → Build & deploy → Build hooks → Add
2. Set env vars in Netlify:
   - `NETLIFY_BUILD_HOOK` = your build hook URL
   - `SANITY_WEBHOOK_SECRET` = a shared secret you choose
3. Add a webhook in Sanity: **sanity.io/manage → project → API → Webhooks → Add webhook**
   - URL: `https://nomiwear.com/.netlify/functions/sanity-webhook`
   - Trigger: create / update / delete on document types `product`, `post`, `page`
   - Set the secret to the same `SANITY_WEBHOOK_SECRET`
4. The webhook function (`netlify/functions/sanity-webhook.js`) verifies the secret and
   calls the Netlify build hook — every content change in Sanity auto-rebuilds the site.

## Environment variables
See `.env.example`. Never commit `.env.local` (already git-ignored).
