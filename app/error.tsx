"use client";

import { useEffect } from "react";
import { Aperture } from "@/components/brand/Motifs";
import { container } from "@/components/ui/Section";

/** 500-style error page: keeps the brand, offers a retry, never shows internals. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error.digest ?? "client error");
  }, [error]);
  return (
    <main id="main" className={`${container} flex flex-1 flex-col items-start justify-center gap-8 py-20`}>
      <Aperture className="h-24 w-24" label="Camera aperture" />
      <h1 className="t-display text-[clamp(2.2rem,8vw,5rem)]">Something went out of focus.</h1>
      <p className="t-accent text-2xl text-clay">It&apos;s on us, not you.</p>
      <button type="button" onClick={reset} className="inline-flex min-h-12 items-center rounded-full bg-coral px-6 font-semibold text-ink">
        Try again
      </button>
    </main>
  );
}
