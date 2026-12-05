# Production readiness: Nexora Creative website

**Audit:** FrameMind production-readiness checklist · 5 Dec 2026 · build at Stage 4
**Classification: T1, static marketing site, plus form/API items for `POST /api/contact`.**
1. Every page is prerendered static (Next.js 16.5, Cache Components; pages revalidate every 30 days).
2. The only server code is one route handler that validates a form and sends an email. There's no database, auth, payments or admin.
3. No LLM calls (no +AI overlay) and no health data (no +H overlay).

Legend: ✅ PASS (with evidence) · ❌ FAIL · ⚠️ PASS with caveat · ⏳ OWNER ACTION (needs the client's account/domain) · — N/A

## Top fixes

| # | Item | Severity | Effort | Status |
|---|---|---|---|---|
| 1 | `.gitignore` only ignored the root `node_modules`, so `brand/node_modules` would have been pushed | High | S | ✅ fixed: `node_modules/` (`.gitignore:4`) |
| 2 | HSTS sent `preload`, committing the client's whole domain to HTTPS-only before they've decided | High | S | ✅ fixed: `preload` removed (`next.config.ts:30`) |
| 3 | Contact form had no consent/privacy notice (DPDP Act 2023) | High | S | ✅ fixed: notice + privacy link under both forms (`components/forms/Forms.tsx`) |
| 4 | No error (500) page | Medium | S | ✅ fixed: `app/error.tsx` |
| 5 | API accepted unbounded request bodies | Medium | S | ✅ fixed: 413 above 16 KB (`app/api/contact/route.ts:17`) |
| 6 | No CI | Medium | S | ✅ added `.github/workflows/ci.yml` (typecheck, lint, build, `npm audit`) |
| 7 | Turnstile bot check not on the form | Medium | M | ❌ open: needs a Cloudflare Turnstile site key from the owner (honeypot + rate limit cover it for now) |
| 8 | Uptime + error tracking | Medium | S | ⏳ owner: free UptimeRobot monitor on `/` and `/api/contact`; Vercel runtime logs for errors |

No Critical findings: no secrets, no data stored, no payments.

## T1 checklist

| Item | Result | Evidence |
|---|---|---|
| HTTPS + auto-renew | ⏳ / ✅ | Vercel issues and renews certificates automatically once the domain is attached. `upgrade-insecure-requests` in production CSP (`next.config.ts:24`) |
| HSTS | ✅ | `Strict-Transport-Security: max-age=63072000; includeSubDomains` (`next.config.ts:30`); verified in response headers |
| Security headers | ✅ | CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options, all checked with `curl -I`. CSP keeps `'unsafe-inline'` for scripts, because nonces would force every page dynamic; everything else is locked to `'self'` |
| No secrets in bundle or git | ✅ | Regex scan for Resend, Stripe, AWS, GitHub and private keys: 0 hits. Env vars are only read server-side (`app/api/contact/route.ts`). `.env*` ignored, `.env.example` committed |
| Forms: server validation | ✅ | One zod schema for client and server (`lib/schema.ts`); 422 with per-field errors tested |
| Forms: rate limit | ⚠️ | 5 per 10 min per IP (`lib/rateLimit.ts`); 429 tested. In-memory per instance (best-effort); a durable limit needs Upstash (paid) |
| Forms: honeypot / bot check | ⚠️ | Honeypot returns a silent 200 (tested). Turnstile not added (see #7) |
| XSS | ✅ | No user content is rendered back. The only `dangerouslySetInnerHTML` is static JSON-LD with `<` escaped (`app/layout.tsx`). Email body is plain text |
| CORS | ✅ | No CORS headers, so cross-origin JSON POSTs fail preflight; `form-action 'self'`, `frame-ancestors 'none'` |
| npm audit | ✅ | 0 vulnerabilities (app and `brand/`), 5 Dec 2026; also runs in CI |
| CDN / edge cache + invalidation | ✅ | All pages static on Vercel's CDN; a new deploy invalidates them. `max` cache profile (no 15-min ISR churn) |
| WebP/AVIF + lazy loading | ✅ | `images.formats: ["image/avif","image/webp"]`; YouTube thumbnail and video load lazily; no raster images above the fold |
| Core Web Vitals, mid-range Android over 4G | ✅ / ⚠️ | Lighthouse mobile, DevTools throttling (slow 4G, 4× CPU): LCP 1.9–2.4 s, CLS ≤ 0.001, TBT ≤ 100 ms. Simulated mode estimates 3.2–3.4 s on localhost. **Re-measure on the Vercel URL** (`docs/lighthouse/`) |
| CI/CD + rollback | ✅ / ⏳ | CI workflow added. Vercel deploys on push to `main`, with previews on PRs and one-click rollback, once the owner imports the repo |
| Uptime + error tracking | ⏳ | See #8 |
| Content backups | ✅ | All content is in git (`content/*.ts`); no CMS or database |
| Domain/hosting in client's name + renewals | ⏳ | Stage 5: the founder owns the GitHub repo, Vercel project and domain; set registrar auto-renew + a calendar reminder |
| SPF / DKIM / DMARC | ⏳ | Needed when the domain is verified in Resend: add the DNS records Resend shows, plus `_dmarc TXT "v=DMARC1; p=none; rua=mailto:<owner inbox>"` |
| SEO | ✅ | `app/sitemap.ts`, `app/robots.ts`, per-page `metadata` + canonical, OG image, JSON-LD. Lighthouse SEO 100 |
| Redirects | — | New site; nothing to redirect from yet |
| WCAG AA basics | ✅ | Lighthouse a11y 100 on 8 pages; contrast table in `/styleguide` (body pairs ≥ 4.5:1); coral focus ring; skip link; labelled form with `aria-live`; reduced motion respected. Manual screen-reader pass not done |
| DPDP privacy notice + consent | ✅ | `/privacy` (draft for the founder's review) + consent line on both forms |
| Analytics + cookie consent | ✅ | Vercel Web Analytics + Speed Insights set no cookies, so no banner is needed |
| 404 / 500 pages | ✅ | `app/not-found.tsx`, `app/error.tsx` |

## Form / API items (`POST /api/contact`)

| Item | Result | Evidence |
|---|---|---|
| Method + payload shape | ✅ | POST only; discriminated union `contact` / `waitlist` |
| Body size limit | ✅ | 413 above 16 KB |
| Malformed JSON | ✅ | 400 (tested) |
| Validation errors don't leak internals | ✅ | Field messages only |
| Provider failure handling | ✅ | Resend error → logged (name + message only, no PII) → 502 + WhatsApp fallback in the browser |
| Not configured | ✅ | 503 `{ fallback: "whatsapp" }` (tested) |
| Reply-to safety | ✅ | `replyTo` is the validated email; subject built from validated fields |

## Owner actions (founder / Chinmay)
1. Import the repo into the founder's Vercel account (Pro plan: Hobby is non-commercial).
2. Set `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` in Vercel.
3. Buy the domain in the founder's name, attach it in Vercel, and turn on registrar auto-renew.
4. Verify the domain in Resend and add its SPF/DKIM records plus a DMARC record.
5. Create a free uptime monitor (UptimeRobot or Better Stack) for `/`.
6. Optional: a Cloudflare Turnstile site key, if spam appears.
7. Have `/privacy` and `/terms` reviewed before launch.
8. Fill the content gaps in `docs/content-gaps.md`, mainly the WhatsApp number, email and blueprint.

## Agency ops
- Handover doc: `docs/deploy-for-founder.md` (Stage 5).
- Re-run this audit before every production deploy (`PRODUCTION_CHECKLIST.md`, `CLAUDE.md`).
- The support window and maintenance retainer belong in the FrameMind contract, not in the repo.
