# Before every production deploy

Run through this list (full audit: `docs/production-readiness.md`).

- [ ] `npm run typecheck && npm run lint && npm run build` pass with no warnings (CI does this too)
- [ ] `npm audit --omit=dev` shows 0 high/critical
- [ ] No secrets committed (`.env*` stays untracked; keys live in Vercel env vars)
- [ ] New pages: `metadata` with a local keyword in title + H1, a canonical, and an entry in `app/sitemap.ts`
- [ ] New copy and prices go in `content/*.ts`, with no invented clients, numbers or testimonials (`pending()` instead)
- [ ] Check at 360 / 390 / 768 / 1440 px: no horizontal scroll, tap targets ≥ 44 px
- [ ] Contact form: submit once on the preview URL; the email arrives or the WhatsApp fallback opens
- [ ] Lighthouse mobile on the preview URL: Perf ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO 100
- [ ] Security headers still present (`curl -I <url>`)
- [ ] After changing the logo: `npm run brand`, then `node brand/check-bounds.mjs`
