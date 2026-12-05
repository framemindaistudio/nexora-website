import type { Metadata } from "next";
import { caseStudies } from "@/content/work";
import { PageHero } from "@/components/ui/PageHero";
import { container } from "@/components/ui/Section";
import { Mark } from "@/components/brand/Logo";
import { Aperture } from "@/components/brand/Motifs";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/HomeBottom";

export const metadata: Metadata = {
  title: "Work: brand & website projects from Hubballi",
  description: "Case studies from Nexora Creative, starting with our own brand, built from zero in public.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main id="main">
      <PageHero eyebrow="Brand & website projects from Hubballi" title="Work" accent="Starting with our own." />
      <section className={`${container} pb-24`}>
        {caseStudies.map((c) => (
          <article key={c.slug} id={c.slug} className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <Reveal className="group relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl bg-ink-deep grain">
              <Aperture hover className="absolute -bottom-24 -right-24 h-96 w-96 opacity-10" />
              <Mark className="relative h-1/2 w-auto" />
            </Reveal>
            <div className="flex flex-col gap-6">
              <p className="t-data uppercase tracking-[0.14em] text-forest">{c.status}</p>
              <h2 className="t-display text-[clamp(2rem,5.5vw,3.5rem)]">{c.title}</h2>
              <ul className="flex flex-wrap gap-2">
                {c.disciplines.map((d) => <li key={d} className="t-data rounded-full border border-sand/20 px-3 py-1">{d}</li>)}
              </ul>
              <p className="text-lg text-sand/90">{c.summary}</p>
              <ol className="flex flex-col gap-6 border-l border-forest/50 pl-6">
                {c.chapters.map((ch, i) => (
                  <Reveal as="li" key={ch.title} delay={i * 0.06}>
                    <h3 className="mb-2 font-semibold text-sand-light">{ch.title}</h3>
                    <p className="text-sand/85">{ch.body}</p>
                  </Reveal>
                ))}
              </ol>
              <p className="rounded-2xl border border-dashed border-sand/20 p-4 text-sm text-sage">
                Results will be added here once there are real numbers to report. We don&apos;t publish estimates.
              </p>
            </div>
          </article>
        ))}
      </section>
      <CtaBand />
    </main>
  );
}
