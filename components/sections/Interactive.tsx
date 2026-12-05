"use client";

import { useRef, useState } from "react";
import * as m from "motion/react-m";
import { useReducedMotion, useScroll } from "motion/react";
import { sixD, launchFromZero } from "@/content/process";
import { isPending } from "@/content/pending";
import { ArrowIcon } from "@/components/brand/Motifs";

/** 6D Process: an accessible tab stepper. Tap a step to see what happens and what you receive. */
export function SixDStepper({ showPendingChips }: { showPendingChips: boolean }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? sixD.length - 1 : (i + dir + sixD.length) % sixD.length;
    setActive(next);
    tabs.current[next]?.focus();
  };
  const step = sixD[active];
  const field = (v: (typeof step)["happens"]) =>
    isPending(v) ? (showPendingChips ? <span className="t-data inline-block max-w-full break-all rounded-md border border-dashed border-gold/70 px-2 py-1 text-[11px] text-gold">{`{{${v.pending}}}`}</span> : <span className="text-sand/70">Walked through on your discovery call.</span>) : v;

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div role="tablist" aria-label="The 6D Process" aria-orientation="vertical" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
        {sixD.map((s, i) => (
          <button
            key={s.name}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`six-d-tab-${i}`}
            aria-selected={active === i}
            aria-controls="six-d-panel"
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`group flex min-h-14 items-center gap-3 rounded-2xl border px-4 text-left transition-colors ${active === i ? "border-coral bg-coral/10 text-sand-light" : "border-sand/15 text-sand/80 hover:border-sand/35"}`}
          >
            <span className="t-data text-sage">D{i + 1}</span>
            <span className="t-display text-[1.15rem] sm:text-[1.3rem]">{s.name}</span>
            {i < sixD.length - 1 && <ArrowIcon className={`ml-auto hidden h-4 w-4 lg:block ${active === i ? "text-coral" : "text-sand/30"}`} />}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="six-d-panel"
        aria-labelledby={`six-d-tab-${active}`}
        className="card-premium flex flex-col gap-6 rounded-3xl p-6 grain sm:p-8"
      >
        <p className="t-data uppercase tracking-[0.14em] text-forest">Step {active + 1} of 6</p>
        <p className="t-display text-[clamp(2rem,6vw,3.5rem)]">{step.name}</p>
        <p className="t-accent text-2xl text-clay">{step.gist}</p>
        <dl className="grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="t-data mb-2 uppercase text-sage">What happens</dt>
            <dd>{field(step.happens)}</dd>
          </div>
          <div>
            <dt className="t-data mb-2 uppercase text-sage">What you receive</dt>
            <dd>{field(step.receives)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/**
 * Brand Launch from Zero: 11 steps. Horizontal on desktop; a vertical timeline on mobile
 * where the growth line (and its arrow) climbs as you scroll. Unknown step names are shown
 * as numbered stops until the blueprint fills them in.
 */
export function LaunchStepper() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const names = isPending(launchFromZero.steps) ? null : launchFromZero.steps;
  const label = (i: number) =>
    names?.[i] ?? (i === 0 ? launchFromZero.first : i === launchFromZero.stepCount - 1 ? launchFromZero.last : null);

  return (
    <div className="relative mt-12">
      {/* Mobile: vertical timeline */}
      <ol ref={ref} className="relative ml-3 flex flex-col gap-5 border-l border-sand/15 pl-7 md:hidden">
        <m.span
          aria-hidden="true"
          className="absolute -left-px top-0 h-full w-0.5 origin-top bg-forest"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />
        {Array.from({ length: launchFromZero.stepCount }, (_, i) => (
          <li key={i} className="relative">
            <span className="absolute -left-[2.15rem] top-1 grid h-4 w-4 place-items-center rounded-full border border-forest bg-ink" aria-hidden="true" />
            <span className="t-data text-sage">{String(i + 1).padStart(2, "0")}</span>
            <span className={`ml-3 ${label(i) ? "font-semibold text-sand-light" : "text-sand/45"}`}>{label(i) ?? "Step " + (i + 1)}</span>
          </li>
        ))}
      </ol>

      {/* Desktop: horizontal stepper */}
      <ol className="hidden grid-cols-11 gap-2 md:grid">
        {Array.from({ length: launchFromZero.stepCount }, (_, i) => (
          <li key={i} className="relative flex flex-col items-start gap-3">
            <div className="flex w-full items-center gap-2">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-sm ${i === launchFromZero.stepCount - 1 ? "border-forest bg-forest text-ink" : "border-sand/25 text-sand"}`}>
                {i === launchFromZero.stepCount - 1 ? <ArrowIcon className="h-4 w-4" /> : i + 1}
              </span>
              {i < launchFromZero.stepCount - 1 && <span className="h-px flex-1 bg-gradient-to-r from-sand/30 to-forest/60" aria-hidden="true" />}
            </div>
            <span className={`text-sm leading-snug ${label(i) ? "font-semibold text-sand-light" : "text-sand/40"}`}>{label(i) ?? `Step ${i + 1}`}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** lite-youtube facade: shows a thumbnail; YouTube's player only loads when tapped. */
export function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-ink-deep">
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0" aria-label={`Play: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- remote thumbnail, loaded lazily */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
          <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-coral text-ink transition-transform group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
