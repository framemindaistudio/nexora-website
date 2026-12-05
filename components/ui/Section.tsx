import { Reveal } from "@/components/motion/Reveal";

export const container = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";

/** Section heading: mono label, display title, optional serif accent phrase (one per section). */
export function SectionHead({
  index,
  label,
  title,
  accent,
  as: H = "h2",
  className = "",
  children,
}: {
  /** Editorial section number, e.g. "01". */
  index?: string;
  label?: string;
  title: React.ReactNode;
  accent?: string;
  as?: "h1" | "h2";
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-4 ${className}`}>
      {label && (
        <p className="t-data flex items-center gap-3 uppercase tracking-[0.14em] text-sage">
          {index && <span className="text-coral">({index})</span>}
          <span aria-hidden="true" className="h-px w-8 bg-sand/25" />
          {label}
        </p>
      )}
      <H className="t-display text-[clamp(2rem,6.4vw,4.25rem)]">{title}</H>
      {accent && <p className="t-accent text-[clamp(1.4rem,3.6vw,2.25rem)] text-clay">{accent}</p>}
      {children}
    </Reveal>
  );
}
