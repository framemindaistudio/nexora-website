import { hero } from "@/content/home";
import { site } from "@/content/site";
import { services, showreel, industries } from "@/content/services";
import { AnimatedMark } from "@/components/brand/AnimatedMark";
import { Aperture } from "@/components/brand/Motifs";
import { Cta, WhatsAppGlyph } from "@/components/ui/Cta";
import { Known } from "@/components/ui/Pending";
import { SectionHead, container } from "@/components/ui/Section";
import { Reveal, SplitLines } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Pointer";
import { real, whatsappHref } from "@/lib/links";

/** First screen. Mobile order: headline → mark → CTAs, all inside 100svh at 360px. */
export function Hero() {
  return (
    <section className="glow-hero relative">
      <div className={`${container} grid min-h-[calc(100svh-4rem-4rem)] grid-cols-1 content-center gap-x-10 gap-y-4 py-4 md:min-h-[calc(100svh-5rem-3.5rem)] md:grid-cols-[1.25fr_1fr] md:gap-y-6 md:py-6 md:[grid-template-areas:'head_mark''body_mark'] [grid-template-areas:'head''mark''body']`}>
        <h1 className="flex flex-col gap-2 [grid-area:head] md:gap-3 md:self-end">
          <span className="t-data flex items-center gap-3 uppercase tracking-[0.14em] text-sage">
            <span aria-hidden="true" className="hidden h-px w-10 bg-coral sm:block" />
            {hero.eyebrow}
          </span>
          <SplitLines lines={hero.headline} className="t-display text-[clamp(2.45rem,11vw,7rem)]" />
        </h1>

        <div className="relative grid place-items-center [grid-area:mark] md:row-span-2 md:self-center">
          {/* ambient lens drawing turning slowly behind the mark (decorative, fine lines only) */}
          <div aria-hidden="true" className="pointer-events-none absolute hidden aspect-square w-[122%] md:block">
            <svg viewBox="-50 -50 100 100" className="spin-slow h-full w-full" fill="none" strokeWidth="0.22">
              <circle r="49" stroke="rgb(236 228 215 / 0.10)" />
              <circle r="41" stroke="rgb(236 228 215 / 0.07)" strokeDasharray="0.6 1.6" />
              <circle r="30" stroke="rgb(196 123 97 / 0.22)" />
              {Array.from({ length: 6 }, (_, i) => {
                const a = (i * 60 * Math.PI) / 180, b = a + Math.PI / 2.6;
                return <line key={i} x1={30 * Math.cos(a)} y1={30 * Math.sin(a)} x2={49 * Math.cos(b)} y2={49 * Math.sin(b)} stroke="rgb(236 228 215 / 0.08)" />;
              })}
            </svg>
          </div>
          <AnimatedMark className="relative mx-auto h-[clamp(5.5rem,17svh,12rem)] w-auto md:h-auto md:w-full md:max-w-[400px]" />
        </div>

        <div className="flex flex-col gap-3 [grid-area:body] md:gap-5 md:self-start">
          <p className="t-accent text-[clamp(1.5rem,4.6vw,2.4rem)] text-clay">{hero.accent}</p>
          <p className="max-w-[46ch] text-[0.97rem] leading-normal text-sand/90 md:text-[1.0625rem] md:leading-relaxed">{hero.sub}</p>
          <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
            <Magnetic className="block sm:inline-block">
              <Cta href={hero.primaryCta.href} className="w-full shadow-[0_12px_32px_-12px_rgb(196_123_97/0.7)] sm:w-auto">{hero.primaryCta.label}</Cta>
            </Magnetic>
            <Cta href={whatsappHref()} variant="outline" icon={<WhatsAppGlyph className="h-5 w-5" />} className="w-full sm:w-auto">
              {hero.whatsappCta}
            </Cta>
          </div>
        </div>
      </div>

      {/* meta strip: service areas (desktop; mobile keeps the first screen tight) */}
      <div className={`${container} hidden md:block`}>
        <div className="rule-fade" />
        <div className="t-data flex h-14 items-center justify-between uppercase tracking-[0.16em] text-sage">
          <span>{site.masterLine}</span>
          <span className="flex items-center gap-3">
            {site.areas.map((a, i) => (
              <span key={a} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-coral" />}
                {a}
              </span>
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}

/** "Noise · Nerve · New" in oversized display type, alternating solid and outline, aperture separators. */
export function Marquee() {
  const words = Array.from({ length: 4 }, () => site.motto).flat();
  const run = (
    <span className="flex items-center gap-[0.45em] pr-[0.45em]">
      {words.map((w, i) => (
        <span key={i} className="flex items-center gap-[0.45em]">
          <span className={i % 2 ? "text-outline" : "text-sand-light"}>{w}</span>
          <Aperture tone="mono" className="h-[0.55em] w-[0.55em] text-coral" />
        </span>
      ))}
    </span>
  );
  return (
    <div className="marquee border-y border-sand/10 bg-ink-deep py-5 grain md:py-7" aria-label={site.motto.join(", ")} role="img">
      <div className="marquee-track t-display whitespace-nowrap text-[clamp(2rem,6vw,4.5rem)]" aria-hidden="true">
        {run}
        {run}
      </div>
    </div>
  );
}

/** What we do: bento grid with one large media card. The aperture opens on hover or tap/focus. */
export function ServicesBento({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const reel = real(showreel.mp4), poster = real(showreel.poster);
  return (
    <section className={`${container} py-20 md:py-28`} aria-labelledby="services-title">
      <SectionHead as={headingLevel} index="01" label="What we do" title={<span id="services-title">Four ways we grow a brand</span>} accent="One team, start to finish." />
      <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-flow-dense lg:grid-cols-4 [&>li]:min-w-0">
        {services.map((s, i) => {
          const big = s.featured;
          // with an odd number of small cards, the last one spans two columns so the grid stays full
          const smalls = services.filter((x) => !x.featured);
          const wide = !big && smalls.length % 2 === 1 && s === smalls[smalls.length - 1];
          return (
            <Reveal as="li" key={s.slug} delay={i * 0.05} className={big ? "md:col-span-2 lg:col-start-1 lg:row-span-2 lg:row-start-1" : wide ? "md:col-span-2" : ""}>
              <a
                href={`/services#${s.slug}`}
                className={`card-premium group flex h-full flex-col gap-4 overflow-hidden rounded-3xl p-6 grain sm:p-8 ${big ? "min-h-[22rem] md:min-h-[30rem]" : "min-h-[15rem]"}`}
              >
                {big && (
                  <div className="absolute inset-0 -z-[1]" aria-hidden="true">
                    {reel ? (
                      <video className="h-full w-full object-cover opacity-55" src={reel} poster={poster ?? undefined} muted loop playsInline autoPlay preload="none" />
                    ) : (
                      <Aperture hover className="absolute -right-16 -top-16 h-[26rem] w-[26rem] opacity-[0.12]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/70 to-transparent" />
                  </div>
                )}
                <div className="flex items-start justify-between gap-4">
                  <span className="t-data text-sage">0{i + 1}</span>
                  <Aperture hover className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:rotate-[30deg]" />
                </div>
                <h3 className={`t-display ${big ? "text-[clamp(1.9rem,4.6vw,3.25rem)]" : "text-[1.55rem]"} mt-auto`}>{s.title}</h3>
                <p className="max-w-[48ch] text-sand/85">{s.summary}</p>
                <Known value={s.deliverables}>
                  {(d) => (
                    <ul className="flex flex-wrap gap-2">
                      {d.map((x) => <li key={x} className="t-data rounded-full border border-sand/20 px-3 py-1 text-sand/85">{x}</li>)}
                    </ul>
                  )}
                </Known>
              </a>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

export function Industries() {
  return (
    <section className={`${container} py-20 md:py-24`}>
      <SectionHead index="07" label="Industries we serve" title="Built for local businesses" accent="Six sectors, one honest approach." />
      <ul className="mt-10 flex flex-wrap gap-3">
        {industries.map((ind) => (
          <Reveal as="li" key={ind.name} className="card-premium rounded-2xl px-5 py-4">
            <span className="text-sand-light">{ind.name}</span>
            {"note" in ind && <span className="t-data mt-1 block text-sage">{ind.note}</span>}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
