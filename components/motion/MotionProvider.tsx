"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

/** Loads Motion's small DOM feature bundle once and honours the OS reduced-motion setting. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
