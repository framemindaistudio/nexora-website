# Nexora Creative: website

Brand, content and digital growth for businesses in Hubballi, Gadag, Dharwad and Bengaluru.
Brand and website by [FrameMind AI Studio](https://framemindaistudio.com), built in public as **"Building Nexora from Zero"**.

**Stack:** Next.js 16.5 (App Router, static pages) · TypeScript · Tailwind CSS 4 · Motion · Resend (contact form) · Vercel

## Run it locally

```bash
npm install
cp .env.example .env.local   # optional: only needed to test real email sending
npm run dev                   # http://localhost:3000
```

Checks (the same ones CI runs):

```bash
npm run typecheck
npm run lint
npm run build
```

## Environment variables

| Variable | Needed for | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical links, sitemap, OG, JSON-LD | e.g. `https://nexoracreative.in` (no trailing slash) |
| `RESEND_API_KEY` | Contact form email | From resend.com → API Keys. **Never commit it.** |
| `CONTACT_TO_EMAIL` | Contact form email | Inbox that receives enquiries |
| `CONTACT_FROM_EMAIL` | Contact form email | e.g. `Nexora Website <hello@yourdomain>`; the domain must be verified in Resend |
| `NEXT_PUBLIC_SHOW_PENDING` | Content review only | `1` shows `{{PENDING}}` chips for missing content; leave unset everywhere else |

Until `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set, the form doesn't fail: it hands the message to WhatsApp instead.

## Editing content (no code needed)

Everything visitors read lives in `content/`:

| File | What it holds |
|---|---|
| `content/site.ts` | WhatsApp number, email, Instagram/YouTube links, service areas, navigation |
| `content/home.ts` | Hero text, the live-series section (YouTube episode ID, reels) |
| `content/services.ts` | The four services, industries, showreel video |
| `content/process.ts` | The 6D Process, Brand Launch from Zero steps, comparison, promise |
| `content/pricing.ts` | Packages, project list, pricing rules (prices are "Quote on a call" by default) |
| `content/work.ts` | Case studies (real work only) |
| `content/startups.ts` | Nexora Startups teaser |
| `content/legal.ts` | Privacy and terms text |

Anything not confirmed yet is written as `pending("KEY")`. It's hidden (or replaced by neutral text) and listed in `docs/content-gaps.md`. To fill one in, replace `pending("WHATSAPP_NUMBER")` with the real value, e.g. `"919800000000"`.

## The logo

The logo is drawn from exact geometry in `brand/build-logo.mjs`, not traced. To change it:

```bash
cd brand && npm install && cd ..
npm run brand                  # rebuilds brand/export/* and components/brand/geometry.ts
node brand/check-bounds.mjs    # confirms nothing is clipped
```

Open `brand/logo-sheet.html` to see every version, size and colour.

## Deploy

Push to `main` and Vercel deploys automatically; pull requests get preview URLs. Step-by-step for the founder's account: `docs/deploy-for-founder.md`. Before every production deploy, run through `PRODUCTION_CHECKLIST.md`.

## Docs

- `docs/plan.md`: the original plan
- `docs/build-log.md`: what was built at each stage (episode notes)
- `docs/content-gaps.md`: everything still waiting on the founder
- `docs/production-readiness.md`: the production audit
- `docs/screens/`, `docs/lighthouse/`: screenshots and Lighthouse reports
