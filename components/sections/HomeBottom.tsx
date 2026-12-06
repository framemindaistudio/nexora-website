import Link from "next/link";
import { comparison, launchFromZero, promise } from "@/content/process";
import { series, ctaBand } from "@/content/home";
import { packages, PRICE_ON_CALL } from "@/content/pricing";
import { site } from "@/content/site";
import { isPending } from "@/content/pending";
import { Mark } from "@/components/brand/Logo";
import { ArrowIcon } from "@/components/brand/Motifs";
import { Cta, WhatsAppGlyph } from "@/components/ui/Cta";
import { Known, PendingChip } from "@/components/ui/Pending";
import { SectionHead, container } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { LaunchStepper, LiteYouTube, SixDStepper } from "@/components/sections/Interactive";
import { SHOW_PENDING, real, whatsappHref } from "@/lib/links";

export function LaunchOffer() {
  return (
    <section className="grain relative bg-ink-deep py-20 md:py-28">
      <div aria-hidden="true" className="glow-hero pointer-events-none absolute inset-0 opacity-70" />
      <div className={`${container} relative`}>
        <SectionHead index="02" label="Signature offer" title={launchFromZero.title} accent="From nothing to known." >
          <p className="max-w-[52ch] text-sand/90">{launchFromZero.line}</p>
        </SectionHead>
        <LaunchStepper />
        {isPending(launchFromZero.steps) && (
          <p className="mt-8 max-w-[56ch] text-sand/75">
            We walk you through the full eleven-step roadmap on your discovery call. <PendingChip k={launchFromZero.steps.pending} />
          </p>
        )}
        <div className="mt-10"><Cta href="/contact">Plan my launch</Cta></div>
      </div>
    </section>
  );
}

export function SixD() {
  return (
    <section className={`${container} py-20 md:py-28`}>
      <SectionHead index="03" label="How we work" title="The 6D Process" accent="Research first. Always." />
      <SixDStepper showPendingChips={SHOW_PENDING} />
      <Link href="/process" className="group mt-8 inline-flex min-h-11 items-center gap-2 text-coral">
        More on the process <ArrowIcon className="h-4 w-4" />
      </Link>
    </section>
  );
}

export function Comparison() {
  return (
    <section className={`${container} py-20 md:py-24`}>
      <SectionHead index="04" label="How we're different" title="Not a typical agency" />
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <Reveal className="rounded-3xl border border-dashed border-sand/15 p-6 sm:p-8">
          <h3 className="t-data mb-6 uppercase tracking-[0.14em] text-sage">Typical agency</h3>
          <ul className="flex flex-col gap-4">
            {comparison.typical.map((t) => (
              <li key={t} className="flex gap-3 text-sand/70">
                <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-sand/40" />{t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="relative overflow-hidden rounded-3xl border border-forest/50 bg-[linear-gradient(160deg,rgb(117_138_131/0.22),rgb(117_138_131/0.05)_60%,transparent)] p-6 shadow-[0_30px_60px_-30px_rgb(117_138_131/0.45)] sm:p-8">
          <ArrowIcon className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 text-forest/10" />
          <h3 className="t-data mb-6 uppercase tracking-[0.14em] text-forest">Nexora</h3>
          <ul className="flex flex-col gap-4">
            {comparison.nexora.map((t) => (
              <li key={t} className="flex gap-3 text-sand-light">
                <ArrowIcon className="mt-1 h-4 w-4 shrink-0 text-forest" />{t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Series() {
  const id = real(series.latestEpisodeId);
  const title = real(series.latestEpisodeTitle) ?? series.title;
  const yt = real(site.social.youtube);
  return (
    <section className="grain bg-ink-deep py-20 md:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center`}>
        <SectionHead index="05" label="The live series" title={series.title} accent={series.accent}>
          <p className="max-w-[46ch] text-sand/90">{series.body}</p>
          <p className="t-data text-sage">
            <a href={site.credit.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center hover:text-sand">{site.credit.label}</a>
          </p>
        </SectionHead>
        <Reveal className="flex flex-col gap-4">
          {id ? (
            <LiteYouTube id={id} title={title} />
          ) : (
            <div className="card-premium grid aspect-video place-items-center rounded-3xl p-6 text-center">
              <div className="flex flex-col items-center gap-4">
                <Mark className="h-16 w-auto" />
                <p className="text-sand/80">Episode one is in the edit.</p>
                {yt && <Cta href={yt} variant="outline">Subscribe on YouTube</Cta>}
                <PendingChip k="YOUTUBE_LATEST_EPISODE_ID" />
              </div>
            </div>
          )}
          <Known value={series.reels}>
            {(reels) => (
              <ul className="grid grid-cols-3 gap-3">
                {reels.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="block aspect-[9/16] overflow-hidden rounded-2xl bg-ink">
                      {/* eslint-disable-next-line @next/next/no-img-element -- replaced by next/image once real thumbnails exist */}
                      <img src={r.thumb} alt={r.alt} loading="lazy" className="h-full w-full object-cover" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Known>
        </Reveal>
      </div>
    </section>
  );
}

export function PackagesPreview() {
  return (
    <section className={`${container} py-20 md:py-28`}>
      <SectionHead index="06" label="Packages" title="Monthly retainers" accent="Priced to your scope, on a call." />
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {packages.map((p, i) => (
          <Reveal as="li" key={p.name} delay={i * 0.06} className={`card-premium flex flex-col gap-4 rounded-3xl p-6 sm:p-8 ${p.recommended ? "!border-coral/70 shadow-[0_30px_60px_-30px_rgb(196_123_97/0.5)]" : ""}`}>
            {p.recommended && <span className="t-data absolute -top-3 left-6 z-[1] rounded-full bg-coral px-3 py-1 uppercase text-ink">Recommended</span>}
            <span className="t-data text-sage">0{i + 1}</span>
            <h3 className="t-display text-3xl">{p.name}</h3>
            <p className="t-data text-sage">{p.cadence}</p>
            <p className="text-xl font-semibold text-sand-light">{p.price ?? PRICE_ON_CALL}</p>
            <Known value={p.inclusions} fallback={<p className="text-sand/75">Inclusions tailored to your goals and agreed in writing before we start.</p>}>
              {(inc) => (
                <ul className="flex flex-col gap-2 text-sand/85">
                  {inc.slice(0, 3).map((x) => <li key={x} className="flex gap-2"><ArrowIcon className="mt-1.5 h-3.5 w-3.5 shrink-0 text-forest" />{x}</li>)}
                </ul>
              )}
            </Known>
          </Reveal>
        ))}
      </ul>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Cta href={whatsappHref("Hi Nexora, I'd like a quote for a monthly package.")} icon={<WhatsAppGlyph />}>Get a quote on a call</Cta>
        <Cta href="/pricing" variant="outline">How pricing works</Cta>
      </div>
    </section>
  );
}

export function PromiseSection() {
  return (
    <section className={`${container} py-24 md:py-32`}>
      <Reveal className="relative mx-auto flex max-w-5xl flex-col items-center gap-8 text-center">
        <span aria-hidden="true" className="t-accent text-coral-grad -mb-10 text-[clamp(6rem,16vw,11rem)] leading-none">&ldquo;</span>
        <blockquote className="t-accent text-[clamp(1.9rem,5.2vw,4rem)] text-sand-light">{promise}</blockquote>
        <p className="t-data flex items-center gap-3 uppercase tracking-[0.16em] text-sage">
          <span aria-hidden="true" className="h-px w-10 bg-coral" />The Nexora promise<span aria-hidden="true" className="h-px w-10 bg-coral" />
        </p>
      </Reveal>
    </section>
  );
}

/** The coral band with the arrow motif. Text on coral is ink (4.73:1). */
export function CtaBand() {
  return (
    <section className="grain relative overflow-hidden bg-coral py-20 text-ink md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_90%_at_85%_10%,rgb(236_228_215/0.28),transparent_60%),radial-gradient(60%_80%_at_0%_100%,rgb(34_35_42/0.22),transparent_60%)]" />
      <ArrowIcon className="pointer-events-none absolute -right-10 -top-6 h-72 w-72 text-ink/10 md:h-[30rem] md:w-[30rem]" />
      <div className={`${container} relative flex flex-col gap-6`}>
        <p className="t-data flex items-center gap-3 uppercase tracking-[0.16em] text-ink/70"><span aria-hidden="true" className="h-px w-10 bg-ink/50" />Start here</p>
        <p className="t-display text-[clamp(2.4rem,8vw,5.5rem)] !text-ink">{ctaBand.headline}</p>
        <p className="t-accent text-2xl md:text-3xl">{ctaBand.accent}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Cta href={whatsappHref()} variant="ink" icon={<WhatsAppGlyph />}>WhatsApp us</Cta>
          <Cta href="/contact" variant="ink-outline">Use the contact form</Cta>
        </div>
      </div>
    </section>
  );
}
