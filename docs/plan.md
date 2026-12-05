# Nexora Creative: build plan

**Studio:** FrameMind AI Studio · **Client:** Nexora Creative · **Plan date:** 5 Dec 2026
**Status:** Draft. Nothing is built until Chinmay approves this plan.

---

## 0. Blockers and decisions needed before Stage 1 starts

### 0.1 Client details still missing (the prompt's `{{PLACEHOLDERS}}`)

| Field | Needed for | Can we start without it? |
|---|---|---|
| Founder name | About copy, JSON-LD `founder`, deploy guide | Yes. Stays `{{FOUNDER_NAME}}` in `content/site.ts` |
| WhatsApp number | Every WhatsApp CTA, `wa.me` fallback | Yes, as a placeholder. **Blocks go-live** |
| Nexora email | Footer, contact page, `CONTACT_TO_EMAIL` | Yes, as a placeholder. **Blocks go-live** |
| Domain | Canonicals, sitemap, OG URLs, Resend sender | Yes. `NEXT_PUBLIC_SITE_URL` env, `*.vercel.app` until bought |
| Instagram / YouTube | Footer, JSON-LD `sameAs`, series section | Yes. Links hidden while empty |
| Nexora Vercel email | Stage 5 only | Yes |
| Chinmay's GitHub | Stage 5 only | Yes |
| Showreel MP4 (<2 MB) + poster | Bento card for Creative Media Production | Yes. Card falls back to poster/aperture art |
| Latest YouTube episode ID + 3 reel links | "Building Nexora from Zero" section | Yes. Section shows `{{EPISODE_PENDING}}` |

### 0.2 Source material referenced but not in the folder

The prompt says these come from **"the blueprint"**, which I don't have:
- the **11 steps** of Brand Launch from Zero
- the **full package table** (every inclusion for Essential / Growth / Signature)
- **starting prices for individual projects**
- the 3 deliverables + one-line outcome per service, and what each 6D step "delivers"

I won't write these myself, because doing so would invent the offer. **Please drop the blueprint (PDF/doc) into `docs/source/`.** Until then those blocks render `{{BLUEPRINT_PENDING}}` and are listed in `docs/content-gaps.md`.

### 0.3 Decisions for you

1. **Vercel plan.** Vercel's pricing page says: *"Our Hobby plan is for personal, non-commercial use."* (checked via Context7, vercel/vercel pricing fixture). Nexora is a commercial agency, so it needs **Pro**, currently $20/month per member. That cost is the founder's; please confirm with him before launch. The build itself doesn't depend on it.
2. **Logo colour swaps:** see §3.3. My recommendation: clay → **Burnt Coral**, not Soft Clay.
3. **Wordmark construction:** see §3.4. My recommendation: draw the letters on the logo's own grid. Font candidates are only a reference.
4. **Higgsfield (costs credits).** Not used unless you say so. I'll quote credits first.

---

## 1. Stage order and gates

| Stage | Output | Gate (I stop for your OK) |
|---|---|---|
| 0 | This plan | ✅ you approve the plan |
| 1 | Logo vector kit in `brand/export/` + `brand/logo-sheet.html` | ✅ you approve the logo sheet |
| 2 | Tokens, fonts, grain, motifs in code + a `/styleguide` dev page | Short review |
| 3 | All pages, content in `content/*.ts` | Mobile screenshots review |
| 4 | Production readiness (FrameMind skill, T1 static + form/API), Lighthouse | Audit report |
| 5 | GitHub repo + founder's Vercel + domain | Founder actions |

Each stage ends with an entry in `docs/build-log.md` (what was built, decisions, screenshot path) for the "Building Nexora from Zero" episode notes.

---

## 2. Tech choices (versions checked 5 Dec 2026 via `npm view` + Context7)

| Piece | Version | Notes |
|---|---|---|
| Next.js (App Router) | **16.5.0** | `create-next-app` defaults: TS + Tailwind. Static pages; the only server code is `app/api/contact/route.ts` |
| React / React DOM | 19.x (Next peer) | |
| TypeScript | **pin `^6`, not 7.0.2** | npm `latest` is now 7.0.2 (the native compiler). Next documents a minimum of 5.1 but nothing yet about 7. I'll try 7 first; if `next build`'s type-check breaks, I pin 6.x and note it in the build log |
| Tailwind CSS | **4.3.5** | v4 CSS-first config: tokens live in `@theme` in `app/globals.css`, not a JS config |
| Motion | **15.0.1** (`motion/react`) | `LazyMotion` + `m` components to keep the bundle small; `useReducedMotion` everywhere |
| next/font/google | bundled with Next | `subsets: ['latin']`, `display: 'swap'`. Archivo Black, Instrument Serif (italic), Instrument Sans, DM Mono |
| Resend | **6.42.0** | `RESEND_API_KEY`, `CONTACT_TO_EMAIL` env vars. See §5.3 for the sender-domain catch |
| @vercel/analytics | 2.0.1 | Web Analytics |
| @vercel/speed-insights | 2.1.1 | |
| Validation | zod (latest at install) | One shared schema for client and server |
| Lint | ESLint flat config (`eslint-config-next`) | `next lint` was removed in recent Next; use `eslint .` directly |
| Logo build | Node `brand/build-logo.mjs` + `opentype.js` (only if a font is used) + `sharp` for PNG/ICO | Already proven on FrameMind/360VUE kits |

I'll recheck exact APIs with Context7 at the moment each library is first used (Stage 2 and 3), as the prompt requires.

---

## 3. Stage 1: logo workflow

### 3.1 Reference trace (Adobe MCP, preferred)
Adobe is connected (`adobe_mandatory_init` ran OK). Its tools can't read local paths, so:
1. You pick `brand/source/nexora-logo-source.png` in Adobe's file picker (`asset_add_file`).
2. `image_remove_background` → `image_vectorize` → saved to `brand/reference/traced.svg`.
3. `font_search` / `font_recommend` / `font_similar` for wide geometric caps: Archivo (Expanded width, wdth 125), Archivo Black, plus 2–3 Adobe Fonts options. **I show you the options before picking.**

Fallback B (Illustrator via computer use) only if the Adobe trace is unusable.

### 3.2 Master rebuild (`brand/build-logo.mjs`), always
Pure geometry on a 100-unit grid, output as clean SVG with no texture:
- **N:** straight stems, 45° diagonal, consistent stroke width.
- **Arrow:** sits on the right stem; head at 45°; sage/forest.
- **Swoosh:** one cubic Bézier under the diagonal (the source's curve, smoothed).
- **X:** two equal rectangles at ±45° (source X is a tan/coral X with a slight cut at the crossing; I'll keep a small gap so the two strokes read as two).
- **O aperture:** ring + 6 identical blades at 60° steps, alternating sand/coral as in the source.
- Wordmark letters as paths; no font needed in the exported files.
- The script is the single source: rerunning it regenerates every SVG/PNG/ICO in `brand/export/`.

### 3.3 Colour picker → brand token swaps (measured)

Median of the non-background pixels per element in the source PNG, texture trimmed:

| Element | Sampled | Nearest token | Distance | Use in master |
|---|---|---|---|---|
| N monogram (off-white) | `#DFCEBE` | Sand `#D1C5B5` | 19 | **Sand**; `#ECE4D7` sand-light only if contrast needs it on pure black |
| Wordmark N, E (off-white) | `#D7C5B7` | Sand `#D1C5B5` | 6 | **Sand** |
| Arrow (sage) | `#656B60` | Forest `#758A83` | 49 | **Forest**. The source is darker and greyer; Forest is the brand's growth colour |
| Swoosh (clay) | `#B27550` | Coral `#C47B61` | 25 | **Coral** (Soft Clay `#D4BFA7` is far too pale) |
| X (tan) | `#AC754C` | Coral `#C47B61` | 32 | **Coral** |
| Aperture, warm blades | `#B17C51` | Coral `#C47B61` | 25 | **Coral** |
| Aperture, light blades | `#C1B2A5` | Clay `#D4BFA7` | 23 | **Sand** (matches the rest of the wordmark; Clay is a near-tie) |
| Background | `#010101` | — | — | Ink `#22232A`; **pure black only for the circular avatar** |

**Recommendation:** two logo colours plus one accent. Sand for the letterforms, Coral for every clay element, Forest for the arrow. Soft Clay stays a website accent, not a logo colour.

### 3.4 Wordmark: font or drawn?
The source wordmark has a **crossbar-less A** (Λ shape), a wide geometric R, and a custom X and O. No stock font matches all of that. Plan:
- Use the Adobe font search to pick the **proportions** (cap height, stroke weight, width).
- Draw **N, E, R, A** as paths on the same stroke grid as the X and O, so the wordmark is one family.
- Fallback if you prefer a font: Archivo Expanded via `opentype.js`, converted to paths, with a custom A.

### 3.5 Deliverables (`brand/export/`)
`nexora-primary.svg` (mark over wordmark) · `nexora-horizontal.svg` · `nexora-mark.svg` · `nexora-wordmark.svg` · `nexora-avatar.svg` + `nexora-avatar-1080.png` (black circle) · mono white + mono ink for each lockup · `favicon.ico` (16/32/48) · `icon.svg` · `apple-touch-icon.png` (180) · `icon-192.png` · `icon-512.png` · `og-default.png` (1200×630) · `brand/logo-sheet.html` (dark + light, 16/32/64 px + large, clear space = height of the N's stroke ×2, minimum sizes marked).

**16 px check:** I render the mark at 16/32 px and look at it. If the swoosh turns to mush, `icon.svg`/favicon use a simplified N + arrow with no swoosh. I expect this will be needed.

### 3.6 Higgsfield (optional, paid): not touched without your yes
Only raster marketing visuals: 4K upscale of the rendered logo, plus optional mockups (shopfront, business card, camera body). Credit estimate first.

---

## 4. Stage 2: brand system in code

- **Tokens** in `app/globals.css` `@theme`: core 5 = `ink`, `sand`, `coral`, `forest`, `clay`; kept for later = `ink-deep`, `sand-light`, `sage`, `gold`, `moss` (`#263D38`, /startups only).
- **Contrast check** (run in Stage 2, results in the build log): Sand/Ink, Sand-light/Ink, Sage/Ink (likely fails as body text → labels only at ≥18.66 px bold or kept off body copy), Coral/Ink, Ink/Coral (for button text on the coral CTA band), Forest/Ink.
- **Type:** Archivo Black display (caps, -0.02em, lh 1.0) · Instrument Serif Italic for one phrase per section · Instrument Sans body 17 px / 1.6 · DM Mono labels and prices.
- **Grain:** fixed full-screen SVG `feTurbulence` layer, `pointer-events:none`, soft-light at ~14% on dark. Logo, images and video sit in their own stacking context *above* the grain (`isolation:isolate; z-index` above the grain layer).
- **Motifs:** `<Arrow>` (CTA hover, steps, scroll progress) · `<Aperture open={0..1}>` (loader, hover on work/media, contact success, 404 closing) · `<Swoosh>` divider.
- A `/styleguide` page (noindex) to review all of it in one place, removed or blocked from the sitemap before launch.

---

## 5. Stage 3: website

### 5.1 Sitemap
`/` · `/services` · `/work` (first case: "Nexora itself: built from zero") · `/pricing` · `/process` (6D) · `/startups` (teaser + waitlist) · `/contact` · `/privacy` · `/terms` · custom 404 "This page went off-brand." Plus `sitemap.ts`, `robots.ts`, `opengraph-image.tsx` (dynamic, brand tokens).

Local keyword per page, for example `/`: "Branding and social media agency in Hubballi"; `/services`: "… in Dharwad & Gadag"; `/contact`: "… Bengaluru". Final list in the build log.

### 5.2 Components
```
app/(site)/layout.tsx      Header, BottomNav (mobile), WhatsAppFab, Footer, GrainOverlay, SkipLink
components/brand/          Logo, Mark, Aperture, Arrow, Swoosh, Grain
components/sections/       Hero, Marquee, ServicesBento, LaunchStepper, SixDRing,
                           Comparison, SeriesEmbed (lite-youtube facade), PackagesPreview,
                           Industries, Promise, CtaBand
components/forms/          ContactForm, WaitlistForm, Field, MultiSelect
components/motion/         Reveal, SplitLines, MagneticButton (desktop), ApertureCursor (desktop, fine pointer)
content/                   site.ts, home.ts, services.ts, pricing.ts, process.ts, startups.ts, legal.ts
lib/                       schema.ts (zod), rateLimit.ts, jsonld.ts, whatsapp.ts
app/api/contact/route.ts   POST: contact + waitlist (type field), honeypot, rate limit, Resend
```
All copy and prices live in `content/*.ts`. Components contain no copy.

### 5.3 Contact form specifics
- Shared zod schema; errors announced via `aria-live="polite"`; `tel`/`email` input types; 16 px inputs.
- Honeypot field + per-IP rate limit. **Honest caveat:** an in-memory limiter on Vercel is per instance and best-effort. It's fine for T1 spam; a durable limit would need Upstash/KV, which is extra cost, so I'm not adding it unless you want it.
- **Resend sender catch:** without a verified domain, Resend only sends from `onboarding@resend.dev` *to the account owner's own address*. So email delivery works end-to-end only once (a) the domain is bought and verified in Resend, or (b) the Resend account is created with Nexora's own email. Until then the form uses the **`wa.me` fallback** (message pre-filled), which the prompt already allows.
- Success: aperture opens fully → "Thanks, we'll reply within one working day."

### 5.4 Home sections
As in the brief: Hero (N assembles ≤1.6 s, skipped on reduced motion) → Marquee → Services bento → Brand Launch stepper (11 steps, **pending blueprint**) → 6D ring → Typical vs Nexora → Series embed → Packages preview (₹7,999 / ₹14,999 recommended / ₹29,999 per month, marked **launch prices, to confirm with the founder**) → Industries (healthcare note on medical advertising rules) → Promise → Coral CTA band → Footer.

### 5.5 Trend layer: what's in, what's likely skipped
| Trend | Plan |
|---|---|
| Split-line headline reveal, arrow draws on enter | ✅ transform/opacity only; `whileInView` **not** inside overflow-hidden clip boxes (known Motion trap from past builds) |
| Magnetic CTA | ✅ desktop + fine pointer only |
| Bento with showreel loop | ✅ only if the MP4 is <2 MB; `preload="none"`, poster first, plays only in view |
| Aperture cursor | ✅ desktop only, hidden on touch, never hides the native cursor for text inputs |
| Swoosh dividers | ✅ inline SVG, no layout shift |
| Grain everywhere except logo/media | ✅ |
| Hero intro "curtain"/preloader | ❌ skip: hurts LCP, and a timer-less exit can lock the page in background tabs (seen before). The N animation plays *in place* instead |
| Smooth-scroll libraries (Lenis etc.) | ❌ skip: INP and accessibility cost, no real gain |

### 5.6 Mobile-first rules (non-negotiable list, applied from day one)
360 → 390 → 768 → 1024 → 1440 · no horizontal scroll · bottom nav (Home, Services, Work, Contact) + WhatsApp FAB that clears CTAs and the safe-area inset · tap targets ≥44 px · `svh`/`dvh` · reduced motion everywhere · `next/image` AVIF/WebP with `sizes` · Lighthouse mobile targets: Perf ≥90, A11y ≥95, BP ≥95, SEO 100, LCP <2.5 s, CLS <0.05, INP <200 ms. Screenshots at iPhone SE, iPhone 14, Pixel 7 and Galaxy A sizes → `docs/screens/`.

### 5.7 SEO
Metadata + OG on every page, dynamic OG image, JSON-LD `ProfessionalService` (areaServed: Hubballi, Gadag, Dharwad, Bengaluru) + `Organization` (logo, `sameAs`), sitemap, robots, canonicals. **No address, phone, rating or founding date in JSON-LD until supplied.** An empty field beats a wrong one.

---

## 6. Stage 4: production readiness
- `framemind-production-readiness` skill, Tier T1 static + form/API items → `docs/production-readiness.md` (pass/fail + fix per item).
- `npm run build` with zero warnings, `tsc --noEmit`, `eslint .`.
- Security headers in `next.config.ts`: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
  *CSP note:* nonce-based CSP forces every page to render dynamically, which conflicts with "static wherever possible". Plan: a static CSP header with `script-src 'self' 'unsafe-inline'` (Next's inline bootstrap needs it), strict everywhere else: `frame-src` youtube-nocookie only, `connect-src` self + Vercel analytics, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`. I'll document the trade-off.
- `.env.example`, no secrets committed, `README.md` (setup, env vars, editing `content/`, deploy).

## 7. Stage 5: deployment (founder-owned)
GitHub repo `nexora-website` (founder's account ideally, Chinmay as collaborator) → founder imports it in Vercel himself → env vars → domain + exact DNS records from Vercel for his registrar → push-to-main deploys, PR previews. `docs/deploy-for-founder.md` with a 6-step guide and screenshots. **No password sharing.** Pro-plan decision per §0.3.

Note from past FrameMind builds: local git commits default to the `chinmayrm` identity. I'll set the repo-local `user.name/email` explicitly before the first commit so Vercel doesn't block deploys for an unrecognised author.

---

## 8. Folder layout (target)
```
nexora-website/
  brand/{source,reference,export}/  build-logo.mjs  logo-sheet.html
  docs/{plan.md, build-log.md, content-gaps.md, production-readiness.md, deploy-for-founder.md, screens/, source/}
  app/  components/  content/  lib/  public/
```

## 9. Definition of done
Same as the brief's checklist. I'll tick it in `docs/build-log.md` as items close.
