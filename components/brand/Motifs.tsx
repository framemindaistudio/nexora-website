import { GEO } from "./geometry";

/**
 * Aperture: loading state, hover reveal on work/media, contact success, 404 closing.
 * `open` forces a state; `hover` opens it when the element or a parent `.group` is hovered/focused.
 * Pure CSS (transform only), so it works before hydration and respects reduced motion.
 */
export function Aperture({
  className,
  open,
  hover = false,
  tone = "color",
  label,
}: {
  className?: string;
  open?: boolean;
  hover?: boolean;
  tone?: "color" | "mono";
  label?: string;
}) {
  const R = GEO.aperture.R + 2;
  const ring = tone === "mono" ? "currentColor" : GEO.colors.sand;
  const blade = (i: number) =>
    tone === "mono" ? "currentColor" : i < 3 ? GEO.colors.coral : GEO.colors.sand;
  return (
    <svg
      viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`}
      className={`aperture ${className ?? ""}`}
      data-open={open ? "true" : undefined}
      data-hover={hover ? "" : undefined}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <clipPath id="ap-disc">
          <circle r={GEO.aperture.Rb} />
        </clipPath>
      </defs>
      <path d={GEO.aperture.ring} fill={ring} fillRule="evenodd" />
      <g clipPath="url(#ap-disc)">
        <g className="ap-blades">
          {GEO.aperture.blades.map((b, i) => (
            <path
              key={i}
              className="ap-blade"
              d={b.d}
              fill={blade(i)}
              style={{ "--dx": b.dir[0], "--dy": b.dir[1] } as React.CSSProperties}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}

/** The logo's arrow as an icon: progress, CTAs, steps. Nudges up-right on parent `.group` hover. */
export function ArrowIcon({ className }: { className?: string }) {
  // right-angled 45° head + shaft, same construction as the mark, on a 24-unit grid
  return (
    <svg viewBox="0 0 24 24" className={`arrow-nudge ${className ?? ""}`} aria-hidden="true">
      <path d="M3.87 17.87 14.87 6.87 11.5 3.5H20.5V12.5L17.13 9.13 6.13 20.13Z" fill="currentColor" />
    </svg>
  );
}

/** Section divider: the swoosh as a wide rising growth line. */
export function SwooshDivider({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      className={`block h-10 w-full sm:h-14 ${flip ? "-scale-x-100" : ""} ${className ?? ""}`}
      aria-hidden="true"
    >
      {/* one cubic for the top edge, one for the bottom: a crescent that thickens as it rises */}
      <path d="M0 70 C 520 70 980 46 1440 4 L1440 18 C 1000 56 540 72 0 72 Z" fill={GEO.colors.coral} />
    </svg>
  );
}
