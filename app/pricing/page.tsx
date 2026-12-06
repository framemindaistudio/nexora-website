import type { Metadata } from "next";
import { packages, projects, pricingRules, callSteps, PRICE_ON_CALL } from "@/content/pricing";
import { PageHero } from "@/components/ui/PageHero";
import { container } from "@/components/ui/Section";
import { Known } from "@/components/ui/Pending";
import { Cta, WhatsAppGlyph } from "@/components/ui/Cta";
import { ArrowIcon } from "@/components/brand/Motifs";
import { Reveal } from "@/components/motion/Reveal";
import { whatsappHref } from "@/lib/links";

export const metadata: Metadata = {
  title: "Pricing for branding & social media in Hubballi",
  description: "Monthly retainers and one-off projects, quoted on a short call after we understand your goals. Clear written scope, no surprises.",
  alternates: { canonical: "/pricing" },
};

const quoteMsg = "Hi Nexora, I'd like a quote. Can we set up a call?";

export default function PricingPage() {
  return (
    <main id="main" className="pb-24 md:pb-0">
      <PageHero eyebrow="Branding & social media pricing in Hubballi" title="Pricing" accent="Priced to your scope, on a call.">
        <p className="max-w-[56ch] text-lg text-sand/90">
          Every business needs something different, so we don&apos;t publish one-size prices. Tell us what you need and you&apos;ll get a written scope and quote after a short call.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Cta href={whatsappHref(quoteMsg)} icon={<WhatsAppGlyph />}>Get a quote on a call</Cta>
          <Cta href="/contact" variant="outline">Use the contact form</Cta>
        </div>
      </PageHero>

      <section className={`${container} py-12`} aria-labelledby="packages">
        <h2 id="packages" className="t-data mb-8 uppercase tracking-[0.14em] text-sage">Monthly retainers</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal as="li" key={p.name} delay={i * 0.06} className={`card-premium flex flex-col gap-4 rounded-3xl p-6 sm:p-8 ${p.recommended ? "!border-coral/70 shadow-[0_30px_60px_-30px_rgb(196_123_97/0.5)]" : ""}`}>
              {p.recommended && <span className="t-data absolute -top-3 left-6 z-[1] rounded-full bg-coral px-3 py-1 uppercase text-ink">Recommended</span>}
              <h3 className="t-display text-3xl">{p.name}</h3>
              <p className="t-data text-sage">{p.cadence}</p>
              <p className="text-xl font-semibold text-sand-light">{p.price ?? PRICE_ON_CALL}</p>
              <Known value={p.inclusions} fallback={<p className="text-sand/75">Inclusions tailored to your goals, confirmed on the call.</p>}>
                {(inc) => (
                  <ul className="flex flex-col gap-2 text-sand/85">
                    {inc.map((x) => <li key={x} className="flex gap-2"><ArrowIcon className="mt-1.5 h-3.5 w-3.5 shrink-0 text-forest" />{x}</li>)}
                  </ul>
                )}
              </Known>
              <p className="mt-auto text-sm text-sage">Scope agreed in writing before we start.</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className={`${container} grid gap-10 py-12 lg:grid-cols-2`}>
        <div>
          <h2 className="t-data mb-6 uppercase tracking-[0.14em] text-sage">One-off projects</h2>
          <ul className="card-premium divide-y divide-sand/10 rounded-3xl">
            {projects.map((p) => (
              <li key={p} className="flex items-center justify-between gap-4 px-5 py-4">
                <span className="text-sand-light">{p}</span>
                <span className="t-data shrink-0 text-sage">{PRICE_ON_CALL}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="t-data mb-6 uppercase tracking-[0.14em] text-sage">How a quote works</h2>
          <ol className="flex flex-col gap-4">
            {callSteps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-forest text-forest">{i + 1}</span>
                <span className="pt-1.5 text-sand/90">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${container} py-12`}>
        <h2 className="t-data mb-6 uppercase tracking-[0.14em] text-sage">The rules, up front</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {pricingRules.map((r) => (
            <li key={r} className={`rounded-2xl border px-5 py-4 ${r.startsWith("No guaranteed") ? "border-coral/60 font-semibold text-sand-light" : "border-sand/12 text-sand/90"}`}>{r}</li>
          ))}
        </ul>
      </section>

      {/* Mobile: sticky "Talk to us" bar above the bottom nav */}
      <div className="fixed inset-x-0 z-30 border-t border-sand/10 bg-ink/95 px-4 py-3 backdrop-blur md:hidden" style={{ bottom: "calc(4rem + env(safe-area-inset-bottom))" }}>
        <a href={whatsappHref(quoteMsg)} className="group flex min-h-12 items-center justify-center gap-3 rounded-full bg-coral font-semibold text-ink">
          Talk to us about pricing <ArrowIcon className="h-4 w-4" />
        </a>
      </div>
    </main>
  );
}
