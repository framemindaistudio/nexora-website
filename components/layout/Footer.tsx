import Link from "next/link";
import { cacheLife } from "next/cache";
import { site } from "@/content/site";
import { LogoHorizontal, Wordmark } from "@/components/brand/Logo";
import { container } from "@/components/ui/Section";
import { contactEmail, real, whatsappHref, whatsappNumber } from "@/lib/links";

// The year is read inside a cache (Cache Components rule for Date). The "max" profile keeps
// pages static instead of regenerating every 15 minutes (which costs server CPU on Vercel).
async function copyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await copyrightYear();
  const email = contactEmail();
  const wa = whatsappNumber();
  const ig = real(site.social.instagram);
  const yt = real(site.social.youtube);

  return (
    <footer className="grain mt-auto bg-ink-deep pb-28 pt-16 md:pb-12">
      <div className={`${container} grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]`}>
        <div className="flex flex-col gap-5">
          <LogoHorizontal className="h-9 w-auto self-start" />
          <p className="t-accent text-xl text-clay">{site.masterLine}</p>
          <p className="t-data uppercase tracking-[0.14em] text-sage">{site.motto.join(" · ")}</p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="t-data uppercase tracking-[0.14em] text-sage">Where we work</h2>
          <ul className="flex flex-col gap-1 text-sand">
            {site.areas.map((a) => <li key={a}>{a}</li>)}
          </ul>
          <h2 className="t-data mt-4 uppercase tracking-[0.14em] text-sage">Explore</h2>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {site.nav.map((n) => (
              <li key={n.href}><Link className="inline-flex min-h-11 items-center text-sand hover:text-coral" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="t-data uppercase tracking-[0.14em] text-sage">Talk to us</h2>
          <ul className="flex flex-col gap-1">
            <li>
              <a className="inline-flex min-h-11 items-center text-sand hover:text-coral" href={whatsappHref()}>
                WhatsApp{wa ? `: +${wa}` : ""}
              </a>
            </li>
            {email && <li className="text-sand">Email: <span className="select-all">{email}</span></li>}
            {ig && <li><a className="inline-flex min-h-11 items-center text-sand hover:text-coral" href={ig} target="_blank" rel="noopener noreferrer">Instagram</a></li>}
            {yt && <li><a className="inline-flex min-h-11 items-center text-sand hover:text-coral" href={yt} target="_blank" rel="noopener noreferrer">YouTube</a></li>}
          </ul>
        </div>
      </div>

      {/* full-width wordmark sign-off (crisp logo, never under grain) */}
      <div className={`${container} mt-16`}>
        <Wordmark className="h-auto w-full" title="Nexora" />
      </div>

      <div className={`${container} mt-10 flex flex-col gap-3 border-t border-sand/10 pt-6 text-sm text-sage sm:flex-row sm:items-center sm:justify-between`}>
        <p>© {year} {site.name}. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-sand">Privacy</Link>
          <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-sand">Terms</Link>
          <a href={site.credit.href} className="inline-flex min-h-11 items-center hover:text-sand" target="_blank" rel="noopener">
            {site.credit.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
