# Deploying the Nexora website (for the founder)

You own everything: the GitHub repo, the Vercel project and the domain. FrameMind never needs your passwords.
Screenshots of each step will be added after the first live walkthrough.

## 1. Take ownership of the GitHub repo
FrameMind created the repo at `github.com/framemindaistudio/nexora-website` and will **transfer** it to your GitHub account (Settings → Danger Zone → Transfer). Accept the transfer email. Then add FrameMind as a collaborator: **Settings → Collaborators → Add people → `framemindaistudio`** (Write access), so we can keep making changes.

## 2. Import it into Vercel
Sign in to vercel.com with your own email, then **Add New → Project → Import Git Repository** and pick `nexora-website`. Leave everything as detected:
- Framework: Next.js
- Root Directory: `./`
- Build: `npm run build`

> Plan: Vercel's free **Hobby plan is for personal, non-commercial use only**. A business website needs **Pro** (about $20/month). Choose Pro before the site goes live.

## 3. Add the environment variables
In **Project → Settings → Environment Variables**, add these for Production and Preview:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://<your domain>` (or the `*.vercel.app` URL until the domain is bought) |
| `RESEND_API_KEY` | from resend.com → API Keys |
| `CONTACT_TO_EMAIL` | the inbox that should receive enquiries |
| `CONTACT_FROM_EMAIL` | e.g. `Nexora Website <hello@yourdomain>`, after the domain is verified in Resend |

Then **Deployments → ⋯ → Redeploy** so the new values take effect.

## 4. Connect your domain
**Project → Settings → Domains → Add**, then type your domain. Vercel shows the exact DNS records to add at your registrar, usually:
- an **A** record for `@` pointing to Vercel's IP, as shown on screen;
- a **CNAME** for `www` pointing to Vercel's target, as shown on screen.

Copy the values Vercel shows you; they're specific to your project. HTTPS turns on automatically once DNS resolves. Turn on **auto-renew** at your registrar.

## 5. Email that reaches your inbox
In Resend, **Domains → Add Domain**, then add the DNS records it shows (SPF and DKIM), plus one DMARC record:
`_dmarc` TXT `v=DMARC1; p=none; rua=mailto:<your inbox>`.
Until this is done, the contact form hands messages to WhatsApp instead of email.

## 6. How updates work from now on
Every push to `main` deploys automatically. Every pull request gets its own preview link, which we'll share with you for review before merging. If anything ever looks wrong: **Deployments → pick the last good one → Promote to Production** (instant rollback).
