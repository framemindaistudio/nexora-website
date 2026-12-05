"use client";

import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";
import { GEO } from "./geometry";

/**
 * Hero mark: the swoosh draws in, the N assembles, then the arrow shoots up at 45°.
 * Total 1.4 s. Only transform and opacity animate. With reduced motion it renders static.
 */
export function AnimatedMark({ className, title = "Nexora Creative" }: { className?: string; title?: string }) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  // When reduced motion is on, start from the final state (initial={false}) — never leave `animate` undefined.
  const from = <T extends object>(v: T) => (reduce ? false : v);

  return (
    <svg viewBox={GEO.mark.viewBox.join(" ")} className={`max-w-full ${className ?? ""}`} role="img" aria-label={title}>
      <defs>
        <clipPath id="swoosh-reveal">
          {/* a rect that grows from the left reveals the swoosh like a line being drawn */}
          <m.rect
            x="0" y="-30" width="180" height="140"
            style={{ transformBox: "view-box", transformOrigin: "0px 0px" }}
            initial={from({ scaleX: 0 })}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.55, ease }}
          />
        </clipPath>
      </defs>

      <g clipPath="url(#swoosh-reveal)">
        <path d={GEO.mark.swoosh} fill={GEO.colors.coral} />
      </g>

      <m.path
        d={GEO.mark.n}
        fill={GEO.colors.sand}
        initial={from({ opacity: 0, y: 14 })}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease }}
      />

      <m.path
        d={GEO.mark.stem}
        fill={GEO.colors.forest}
        style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
        initial={from({ scaleY: 0 })}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.4, delay: 0.7, ease }}
      />

      <m.path
        d={GEO.mark.arrow}
        fill={GEO.colors.forest}
        initial={from({ opacity: 0, x: -34, y: 34 })}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.45, delay: 0.95, ease: [0.16, 1.2, 0.3, 1] }}
      />
    </svg>
  );
}
