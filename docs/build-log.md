# Build log: "Building Nexora from Zero"

## Stage 0: Plan (5 Dec 2026)

Set up the `nexora-website` folder and placed the source logo in `brand/source/`. Checked current versions: Next.js 16.5, Tailwind 4.3, Motion 15, Resend 6.42. npm's `latest` TypeScript is now 7.0, so TypeScript may need pinning to 6.x for Next. Vercel's own pricing says the free Hobby plan is non-commercial, so the agency site needs Pro. Sampled the logo's real colours with a picker script. The clay elements came out as #AC754C to #B27550, much closer to Burnt Coral than Soft Clay, so the master logo uses three colours: Sand letterforms, Coral accents and a Forest arrow. The source wordmark's A has no crossbar, so the plan is to draw the letters on the logo's own grid rather than force a stock font. Wrote `docs/plan.md` and `docs/content-gaps.md`. The blueprint (11 launch steps, full package table) isn't in the folder yet, so those sections stay as marked placeholders. Screenshot: none yet (planning stage).

## Stage 1: Logo vector kit (5 Dec 2026)

Ran the source through Adobe: `image_remove_background`, then `image_vectorize`. The trace (`brand/reference/traced.svg`, 174 KB) kept the paper texture as hundreds of blotchy paths, which proved the point that an auto-trace is only a reference. Then I rebuilt the logo from measured geometry in `brand/build-logo.mjs`. One script generates every file:
- the N on a 100-unit grid, with 28-unit stems and a true 45° diagonal
- the swoosh as one cubic Bézier, with the same curve (shifted by one gap) trimming the diagonal's tail
- a right-angled 45° arrowhead whose vertical edge sits on the stem
- the right stem notched to sit one gap under the arrow
- an X from two equal strokes, with the "\" cut around the "/"
- an O as a ring with six identical aperture blades, 60° apart
- N, E, R and a crossbar-less A drawn by hand on the same stroke grid, so no font is needed

Colours are snapped to tokens: Sand letterforms, Coral for every clay element, Forest arrow. At 16 px the swoosh becomes a smudge, so the favicon and app icons use a simplified N + arrow. Exported 19 SVGs (primary, horizontal, mark, wordmark × colour / on-light / mono white / mono ink, plus avatar and icons), avatar PNG, favicon.ico, Apple/PWA icons and the OG image. Screenshot: `docs/screens/stage1-logo-sheet.webp`.

**Fix after review (5 Dec):** the aperture O was clipped top and bottom. Round letters overshoot the cap height by 2 units, but the wordmark's frame ended exactly at the cap height. I added the overshoot to every lockup and a 2-unit safety margin on all sides. `brand/check-bounds.mjs` now renders every SVG on an enlarged canvas and fails if any artwork crosses its frame on any side; all 19 files pass.

## Stage 2: Brand system in code (5 Dec 2026)

Scaffolded Next.js 16.5 (App Router, Turbopack, Cache Components). create-next-app pinned TypeScript 5, so the TypeScript 7 worry from the plan didn't apply. The tokens live in Tailwind 4's `@theme`: the core five (ink, sand, coral, forest, clay) plus ink-deep, sand-light, sage, gold and moss kept for later. The four brand fonts load through next/font (Latin subset, `display: swap`).

The logo script now also writes `components/brand/geometry.ts`, so the website's `<Mark>`, `<Wordmark>` and `<LogoHorizontal>` draw exactly the paths in the exported SVGs. The hero intro (swoosh draws, N assembles, arrow shoots up at 45°) takes 1.4 s, animates only transform and opacity, and is static under reduced motion. The aperture opens with pure CSS transforms, so it works before JavaScript loads.

One decision changed from the plan. The grain is painted behind each surface's content instead of as a fixed overlay on top, so it can never cover the logo, images, video or text, whatever their stacking. It also avoids a full-screen blended layer on scroll. It still covers every colour field at 15% soft-light (multiply on light surfaces).

Contrast, checked on `/styleguide`:
- Sage on Ink passes body text at 6.04:1.
- Forest on Ink is 4.26:1, so Forest is for graphics and large text only.
- Coral on Sand-light fails at 2.62:1, so there's no coral text on light surfaces. The logo is exempt.

Two bugs were caught and fixed in the browser:
- PowerShell had written byte-order marks that broke `package.json`.
- The Wordmark forced a 369 px layout at 360 px. Logo components now cap at `max-w-full`.

Build, type-check and lint all pass with no warnings, and every route is static. Screenshots: `docs/screens/stage2-styleguide-360.webp`, `stage2-styleguide-1440.webp`, `stage2-holding-home-360.webp`.

**Decision (Chinmay, 5 Dec):** no prices on the site for now. Packages show "quote on a call" with a call CTA. The ₹7,999 / ₹14,999 / ₹29,999 launch figures are not published.

## Stage 3: Website (5 Dec 2026)

Built all pages: Home, Services, Work, Pricing, Process, Startups, Contact, Privacy, Terms and a custom 404, where "This page went off-brand." plays with the aperture closing. Every word and price lives in `content/*.ts`. Anything the blueprint should supply (11 launch steps, package inclusions, service deliverables, 6D details) is a `pending()` value. It's hidden on the live site and shows as a dashed `{{KEY}}` chip in dev and preview builds, so nothing is invented and nothing is forgotten.

Pricing shows "Quote on a call" with a WhatsApp CTA, per Chinmay's decision. The rules (50% advance, no guaranteed results, and so on) are spelled out. On mobile there's a bottom-thumb bar with WhatsApp as a raised centre button, so no floating button covers content or CTAs. Pricing adds a sticky "Talk to us" bar.

The contact form shares one zod schema between browser and server, and adds a honeypot, a per-IP rate limit (5 per 10 minutes) and `aria-live` errors. `/api/contact` sends through Resend, and while Resend isn't configured it answers 503 and the browser falls back to WhatsApp. Tested with curl and a real Chrome session:
- invalid input gets 422 with per-field messages;
- the honeypot gets a silent 200;
- a valid submission without Resend gets 503 and the fallback;
- the sixth request in 10 minutes gets 429.

SEO and security:
- per-page titles and H1s carry a local keyword;
- canonicals, a dynamic OG image drawn from the logo geometry, and JSON-LD (ProfessionalService + Organization, confirmed facts only);
- sitemap and robots, with `/styleguide` and `/api` excluded;
- CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy and X-Frame-Options.

Lessons for the episode:
1. Above-the-fold headlines must not fade in with JavaScript. They now rise with CSS only and paint immediately.
2. Splitting the headline into one block per line made a grain-textured strip the "largest" element. One block fixed it.
3. Zod 4 probes `eval`, so it now runs `jitless`, and the CSP stays strict.
4. The footer year's default cache profile made every page regenerate every 15 minutes. It now uses `max`, so pages revalidate monthly.
5. A server killed from a background task can survive and serve stale CSS. That produced one invalid Lighthouse run, which is discarded.

Results:
- Every route at 360, 390, 768 and 1440 px: no horizontal scroll, exactly one H1, no console errors. The only errors are the local-only `/_vercel` analytics scripts, which exist once deployed.
- Lighthouse mobile, DevTools throttling: Perf 96–97, A11y 100, Best Practices 96, SEO 100, LCP 1.9–2.4 s, CLS 0–0.001.
- Lighthouse's default simulated mode estimates LCP at 3.2–3.4 s on localhost. Both sets are saved in `docs/lighthouse/` and will be re-measured on the Vercel URL.

Screenshots: `docs/screens/stage3-*.webp`.

## Stage 4: Premium pass + production readiness (5 Dec 2026)

**Premium pass.** Chinmay asked for "premium and rich", and the extra depth comes from craft, not new claims:
- soft coral and forest light behind the heroes;
- a fine-line camera-lens drawing turning slowly behind the N, which stops with reduced motion;
- numbered editorial section labels, (01) to (07);
- layered cards with a top light, a hairline border and a coral glow that fades in on hover (transform and opacity only);
- an oversized marquee alternating solid and outline type, with aperture separators;
- a forest-lit "Nexora" comparison column, a gradient quotation mark on the promise, and a lit coral CTA band;
- a full-width NEXORA wordmark signing off the footer.

Lighthouse mobile (DevTools throttling) after the pass: Perf 95–96, A11y 100, Best Practices 96, SEO 100, LCP 2.1–2.4 s, CLS 0.

**Production-readiness audit** (FrameMind skill, T1 plus form/API): no Critical findings. Fixed:
- `.gitignore` would have pushed `brand/node_modules`;
- HSTS `preload` was removed (that's the domain owner's call);
- a DPDP consent and privacy notice was added on both forms;
- an error page and a 16 KB request-body limit on the API were added;
- a CI workflow now runs typecheck, lint, build and `npm audit`.

`npm audit` is clean, and the secret scan is clean. Turnstile, uptime monitoring, SPF/DKIM/DMARC, the domain and the Vercel Pro plan are listed as owner actions in `docs/production-readiness.md`. Added `README.md`, `.env.example`, `PRODUCTION_CHECKLIST.md`, `CLAUDE.md` and `docs/deploy-for-founder.md`.

Screenshots: `docs/screens/stage4-*.webp`. Reports: `docs/lighthouse/stage4-dt-*.html`.

**Fix (6 Dec):** the `{{KEY}}` placeholder chips were showing on the dev server and read as broken content. They're now off everywhere unless `NEXT_PUBLIC_SHOW_PENDING=1` is set for a content review. Pending spots show neutral copy instead: package cards read "Inclusions tailored to your goals…", and the contact page hides the email card until there's an email.

**Decision (Chinmay, 6 Dec):** "Digital Experiences" (websites and landing pages) is removed from Nexora's offer, because it's FrameMind's core service. Nexora now lists four services: Brand Strategy & Identity, Digital Marketing, Creative Media Production, and AI & Creative Technology. The service card, the contact-form option, the "Website or landing page" pricing item, the services meta description and the JSON-LD `knowsAbout` entry are all gone. The home bento rebalances itself so an odd small card spans two columns.

## Stage 5: Deployment (7 Dec 2026)

The founder now owns everything. The repo moved to `github.com/nexoracreativeagency/nexora-website` (FrameMind has Write access), the Vercel project lives on Nexora's own team, and the site is live at **https://www.nexoracreative.space** (the bare domain 308-redirects to `www`, HTTPS is on). No passwords changed hands.

**Live check:** all nine pages return 200, the 404 page works, and every security header (CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy) is served. Pages come from Vercel's cache.

**Bug caught on launch day:** `NEXT_PUBLIC_SITE_URL` wasn't set in Vercel, so canonical tags, the sitemap, robots.txt, `og:url` and the share image all said `http://localhost:3050`. Google would have indexed nothing, and WhatsApp/Instagram link previews would have been blank. Fixed in code: the site now falls back to Vercel's own `VERCEL_PROJECT_PRODUCTION_URL`, so a missing setting can't publish localhost again. Lesson for the series: check the page source on the real domain, not just how it looks.

**Lighthouse on the live domain** (mobile, default simulated throttling): home Perf 94 / A11y 100 / Best Practices 100 / SEO 100, LCP 2.6 s, CLS 0; contact Perf 96 / 100 / 100 / 100, LCP 2.6 s, CLS 0. Best Practices reaches 100 now that Vercel serves the analytics scripts. Reports: `docs/lighthouse/stage5-live-*.html`.

**Decision (Chinmay, 7 Dec):** no place names anywhere on the site, just "agency". Removed Hubballi, Gadag, Dharwad, Bengaluru and Karnataka from page titles, eyebrows, the hero line, the site description, the footer and contact "Where we work" blocks, the share image and the JSON-LD `areaServed`. The home meta strip now shows the motto. The contact form's city dropdown (which listed those four cities) is now a free-text City field, so enquiries still say where the client is.

**Decision (Chinmay, 7 Dec): WhatsApp only.** Resend and email are gone. The contact form still validates every field, then opens WhatsApp with the enquiry pre-written to +91 63642 45694; the visitor taps send. The Startups waitlist is a single "Join on WhatsApp" button. With no server code left, the site is 100% static: `/api/contact`, the rate limiter, the honeypot and the `resend` package are deleted, and there are no API keys to manage in Vercel. The privacy policy now says the form sends nothing to our server. The founder's name, **Siddharudha M B**, is in the footer ("Founded by…") and in the JSON-LD as `founder`.
