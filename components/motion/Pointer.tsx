"use client";

import { useEffect, useRef } from "react";
import { GEO } from "@/components/brand/geometry";

const finePointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Desktop only: wraps the main CTA and pulls it a few pixels toward the cursor. */
export function Magnetic({ children, strength = 0.25, className = "inline-block" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer()) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    const leave = () => (el.style.transform = "");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return (
    <span ref={ref} className={`transition-transform duration-300 ease-out ${className}`}>
      {children}
    </span>
  );
}

/**
 * Desktop only: a small aperture that follows the pointer and opens over links and buttons.
 * The native cursor stays visible; this is a companion, not a replacement. Hidden on touch.
 */
export function ApertureCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer()) return;
    el.style.display = "block";
    el.style.opacity = "0"; // stay hidden until the pointer actually moves
    let raf = 0, x = -100, y = -100;
    const paint = () => {
      raf = 0;
      el.style.transform = `translate3d(${x - 14}px, ${y - 14}px, 0)`;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      el.style.opacity = "";
      if (!raf) raf = requestAnimationFrame(paint);
      const t = e.target as Element | null;
      const over = !!t?.closest("a, button, [role='tab'], summary, label");
      el.dataset.over = over ? "true" : "false";
      el.querySelector("svg")?.setAttribute("data-open", over ? "true" : "false");
    };
    const leave = () => (el.style.opacity = "0");
    const enter = () => (el.style.opacity = "1");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const R = GEO.aperture.R + 2;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-7 w-7 opacity-80 transition-[opacity] duration-200 data-[over=true]:opacity-100"
    >
      <svg viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`} className="aperture h-full w-full text-coral" data-open="false">
        <defs>
          <clipPath id="cur-disc"><circle r={GEO.aperture.Rb} /></clipPath>
        </defs>
        <path d={GEO.aperture.ring} fill="currentColor" fillRule="evenodd" />
        <g clipPath="url(#cur-disc)">
          <g className="ap-blades">
            {GEO.aperture.blades.map((b, i) => (
              <path key={i} className="ap-blade" d={b.d} fill="currentColor" opacity={0.75}
                style={{ "--dx": b.dir[0], "--dy": b.dir[1] } as React.CSSProperties} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
