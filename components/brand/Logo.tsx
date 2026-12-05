import { GEO } from "./geometry";

/** Colour schemes for the logo. Logo colours never change outside these four. */
export type LogoTone = "color" | "on-light" | "white" | "ink";
const TONES: Record<LogoTone, { letter: string; accent: string; arrow: string }> = {
  color: { letter: GEO.colors.sand, accent: GEO.colors.coral, arrow: GEO.colors.forest },
  "on-light": { letter: GEO.colors.ink, accent: GEO.colors.coral, arrow: GEO.colors.forest },
  white: { letter: GEO.colors.white, accent: GEO.colors.white, arrow: GEO.colors.white },
  ink: { letter: GEO.colors.ink, accent: GEO.colors.ink, arrow: GEO.colors.ink },
};

const vb = (v: readonly number[]) => v.join(" ");

type Base = { tone?: LogoTone; className?: string; title?: string };

/** N monogram with the arrow. Its container sits above the grain by construction (grain is painted behind content). */
export function Mark({ tone = "color", className, title = "Nexora Creative" }: Base) {
  const c = TONES[tone];
  return (
    <svg viewBox={vb(GEO.mark.viewBox)} className={`max-w-full ${className ?? ""}`} role="img" aria-label={title}>
      <path d={GEO.mark.n} fill={c.letter} />
      <path d={GEO.mark.swoosh} fill={c.accent} />
      <path d={GEO.mark.arrow + GEO.mark.stem} fill={c.arrow} />
    </svg>
  );
}

export function Wordmark({ tone = "color", className, title = "Nexora" }: Base) {
  const c = TONES[tone];
  return (
    <svg viewBox={vb(GEO.word.viewBox)} className={`max-w-full ${className ?? ""}`} role="img" aria-label={title}>
      {GEO.word.letters.map((l, i) => (
        <path key={i} d={l.d} fill={l.role === "accent" ? c.accent : c.letter} fillRule={"rule" in l ? l.rule : undefined} />
      ))}
    </svg>
  );
}

/** Horizontal lockup: mark beside the wordmark, N baseline on the word baseline (same proportions as the export). */
export function LogoHorizontal({ tone = "color", className, title = "Nexora Creative" }: Base) {
  const s = 1.45, gap = 70;
  const [, mTop, mW] = GEO.mark.viewBox;
  const [, , wW] = GEO.word.viewBox;
  const top = -mTop * s;
  const w = mW * s + gap + wW, h = top + 100 * s + 2;
  const c = TONES[tone];
  return (
    <svg viewBox={`-2 -2 ${w + 4} ${h + 4}`} className={`max-w-full ${className ?? ""}`} role="img" aria-label={title}>
      <g transform={`translate(0 ${top}) scale(${s})`}>
        <path d={GEO.mark.n} fill={c.letter} />
        <path d={GEO.mark.swoosh} fill={c.accent} />
        <path d={GEO.mark.arrow + GEO.mark.stem} fill={c.arrow} />
      </g>
      <g transform={`translate(${mW * s + gap} ${top + 100 * s - 100})`}>
        {GEO.word.letters.map((l, i) => (
          <path key={i} d={l.d} fill={l.role === "accent" ? c.accent : c.letter} fillRule={"rule" in l ? l.rule : undefined} />
        ))}
      </g>
    </svg>
  );
}
