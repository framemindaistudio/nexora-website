@AGENTS.md

# Nexora Creative website

- Before every production deploy, run through `PRODUCTION_CHECKLIST.md` (full audit in `docs/production-readiness.md`).
- All copy and prices live in `content/*.ts`. Missing facts use `pending("KEY")` and are listed in `docs/content-gaps.md`. Never invent clients, results, testimonials or numbers.
- Prices are not published ("Quote on a call") unless the founder says otherwise.
- The logo is generated: edit `brand/build-logo.mjs`, run `npm run brand`; it rewrites `brand/export/*` and `components/brand/geometry.ts`. Never hand-edit those outputs.
- Grain is painted behind content (`.grain` / `.grain-light`) and must never sit over the logo, images or video.
- Animate only transform and opacity; respect `prefers-reduced-motion`; above-the-fold text must be visible without JavaScript (CSS `.rise`, not Motion).
- Log each stage or notable change in `docs/build-log.md` (episode notes for "Building Nexora from Zero").
