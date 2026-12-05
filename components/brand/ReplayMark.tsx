"use client";

import { useState } from "react";
import { AnimatedMark } from "./AnimatedMark";

/** Style-guide helper: remounts the hero mark so the intro animation can be watched again. */
export function ReplayMark() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-start gap-5">
      <AnimatedMark key={run} className="h-40 w-auto sm:h-56" />
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="t-data min-h-11 rounded-full border border-sand/40 px-5 uppercase text-sand hover:border-coral hover:text-coral"
      >
        Replay intro
      </button>
    </div>
  );
}
