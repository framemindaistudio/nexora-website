"use client";

import { Fragment } from "react";
import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";

/**
 * Fades and lifts content in once as it enters the viewport (transform + opacity only).
 * Never place it inside an overflow-hidden clip box: whileInView can't see through it.
 * With reduced motion it renders the final state straight away.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section";
}) {
  const reduce = useReducedMotion();
  const Tag = as === "li" ? m.li : as === "section" ? m.section : m.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

/**
 * Headline that rises in. One block with explicit line breaks, so the whole headline is a single
 * (large) LCP element, painted at first render. Pure CSS, transform only, no JavaScript needed.
 */
export function SplitLines({ lines, className }: { lines: readonly string[]; className?: string }) {
  return (
    <span className={`rise block ${className ?? ""}`}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {line}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </span>
  );
}
