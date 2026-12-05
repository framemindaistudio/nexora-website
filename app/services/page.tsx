import type { Metadata } from "next";
import { services, industries } from "@/content/services";
import { PageHero } from "@/components/ui/PageHero";
import { container } from "@/components/ui/Section";
import { Known } from "@/components/ui/Pending";
import { Aperture, ArrowIcon } from "@/components/brand/Motifs";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/HomeBottom";

export const metadata: Metadata = {
  title: "Branding, marketing & video services in Hubballi–Dharwad",
  description: "Brand strategy and identity, digital marketing, video and photo production, websites and AI creative technology for businesses in Hubballi, Dharwad, Gadag and Bengaluru.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main id="main">
      <PageHero eyebrow="Branding & marketing services in Hubballi–Dharwad" title="Services" accent="Strategy first, then everything else." />
      <section className={`${container} pb-20`}>
        <ol className="flex flex-col gap-4">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug}>
              <article id={s.slug} className="card-premium group grid scroll-mt-24 gap-6 rounded-3xl p-6 grain sm:p-10 md:grid-cols-[auto_1fr_auto] md:items-start" tabIndex={-1}>
                <span className="t-display text-4xl text-coral-grad">0{i + 1}</span>
                <div className="flex flex-col gap-4">
                  <h2 className="t-display text-[clamp(1.8rem,5vw,3rem)]">{s.title}</h2>
                  <p className="max-w-[60ch] text-lg text-sand/90">{s.summary}</p>
                  <Known value={s.outcome}>{(o) => <p className="t-accent text-2xl text-clay">{o}</p>}</Known>
                  <Known value={s.deliverables}>
                    {(d) => (
                      <ul className="flex flex-col gap-2">
                        {d.map((x) => <li key={x} className="flex gap-2"><ArrowIcon className="mt-1.5 h-3.5 w-3.5 shrink-0 text-forest" />{x}</li>)}
                      </ul>
                    )}
                  </Known>
                </div>
                <Aperture hover className="hidden h-20 w-20 md:block" />
              </article>
            </Reveal>
          ))}
        </ol>
      </section>
      <section className={`${container} pb-24`}>
        <h2 className="t-data mb-6 uppercase tracking-[0.14em] text-sage">Industries we serve</h2>
        <ul className="flex flex-wrap gap-3">
          {industries.map((ind) => (
            <li key={ind.name} className="card-premium rounded-2xl px-5 py-4">
              {ind.name}
              {"note" in ind && <span className="t-data mt-1 block text-sage">{ind.note}</span>}
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </main>
  );
}
