# Deploying the Nexora website (for the founder)

You own everything: the GitHub repo, the Vercel project and the domain. FrameMind never needs your passwords.
Screenshots of each step will be added after the first live walkthrough.

## 1. Take ownership of the GitHub repo
✅ Done (7 Dec 2026): the repo is at `github.com/nexoracreativeagency/nexora-website`. Then add FrameMind as a collaborator: **Settings → Collaborators → Add people → `framemindaistudio`** (Write access), so we can keep making changes.

## 2. Import it into Vercel
Sign in to vercel.com with your own email, then **Add New → Project → Import Git Repository** and pick `nexora-website`. Leave everything as detected:
- Framework: Next.js
- Root Directory: `./`
- Build: `npm run build`

> Plan: Vercel's free **Hobby plan is for personal, non-commercial use only**. A business website needs **Pro** (about $20/month). Choose Pro before the site goes live.

## 3. Environment variables
None are required. The contact form and waitlist open WhatsApp directly, so there are no email keys to set. `NEXT_PUBLIC_SITE_URL` is optional (`https://www.nexoracreative.space`); without it the site uses Vercel's production domain.

## 4. Connect your domain
**Project → Settings → Domains → Add**, then type your domain. Vercel shows the exact DNS records to add at your registrar, usually:
- an **A** record for `@` pointing to Vercel's IP, as shown on screen;
- a **CNAME** for `www` pointing to Vercel's target, as shown on screen.

Copy the values Vercel shows you; they're specific to your project. HTTPS turns on automatically once DNS resolves. Turn on **auto-renew** at your registrar.

## 5. Enquiries
Every enquiry arrives on WhatsApp at +91 63642 45694. Keep that number active on WhatsApp (ideally WhatsApp Business, with a greeting and away message).

## 6. How updates work from now on
Every push to `main` deploys automatically. Every pull request gets its own preview link, which we'll share with you for review before merging. If anything ever looks wrong: **Deployments → pick the last good one → Promote to Production** (instant rollback).
