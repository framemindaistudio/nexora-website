import type { Metadata } from "next";
import { Aperture } from "@/components/brand/Motifs";
import { Cta } from "@/components/ui/Cta";
import { container } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className={`${container} flex flex-1 flex-col items-start justify-center gap-8 py-20`}>
      {/* the aperture closes on this page */}
      <Aperture className="closing h-28 w-28" label="A camera aperture closing" />
      <h1 className="t-display text-[clamp(2.4rem,9vw,5.5rem)]">This page went off-brand.</h1>
      <p className="t-accent text-2xl text-clay">Let&apos;s get you back on message.</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Cta href="/">Back to home</Cta>
        <Cta href="/contact" variant="outline">Contact us</Cta>
      </div>
    </main>
  );
}
