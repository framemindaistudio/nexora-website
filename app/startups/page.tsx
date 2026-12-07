import type { Metadata } from "next";
import { startups } from "@/content/startups";
import { container } from "@/components/ui/Section";
import { WaitlistForm } from "@/components/forms/Forms";
import { ArrowIcon } from "@/components/brand/Motifs";
import { whatsappNumber } from "@/lib/links";

export const metadata: Metadata = {
  title: "Nexora Startups: waitlist for founders",
  description: "Nexora Startups is coming later. Join the waitlist to hear first.",
  alternates: { canonical: "/startups" },
};

/** Teaser with Deep Moss as the accent. */
export default function StartupsPage() {
  return (
    <main id="main" className="grain flex flex-1 bg-moss">
      <section className={`${container} flex min-h-[70svh] flex-col justify-center gap-8 py-16 md:py-24`}>
        <h1 className="flex flex-col gap-4">
          <span className="t-data uppercase tracking-[0.14em] text-sand">{startups.name} · {startups.status}</span>
          <span className="t-display text-[clamp(2.6rem,10vw,7rem)]">
            {startups.line.map((w, i) => (
              <span key={w} className="flex items-center gap-4">
                {w}
                {i < startups.line.length - 1 ? <span aria-hidden="true" className="text-sand/40">·</span> : <ArrowIcon className="h-[0.6em] w-[0.6em] text-forest" />}
              </span>
            ))}
          </span>
        </h1>
        <p className="max-w-[52ch] text-lg text-sand-light">{startups.body}</p>
        <WaitlistForm whatsapp={whatsappNumber()} />
        <p className="text-sm text-sand/80">{startups.formNote}</p>
      </section>
    </main>
  );
}
