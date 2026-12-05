import { container } from "@/components/ui/Section";

/** Inner-page hero: the H1 carries the page's local keyword in the eyebrow line. CSS-only entrance (LCP-safe). */
export function PageHero({ eyebrow, title, accent, children }: { eyebrow: string; title: string; accent?: string; children?: React.ReactNode }) {
  return (
    <section className="glow-hero">
      <div className={`${container} pb-12 pt-10 md:pb-16 md:pt-16`}>
      <div className="rise flex max-w-4xl flex-col gap-5">
        <h1 className="flex flex-col gap-3">
          <span className="t-data flex items-center gap-3 uppercase tracking-[0.14em] text-sage"><span aria-hidden="true" className="hidden h-px w-10 bg-coral sm:block" />{eyebrow}</span>
          <span className="t-display text-[clamp(2.5rem,9vw,6rem)]">{title}</span>
        </h1>
        {accent && <p className="t-accent text-[clamp(1.5rem,4.4vw,2.6rem)] text-clay">{accent}</p>}
        {children}
      </div>
      </div>
      <div className={container}><div className="rule-fade" /></div>
    </section>
  );
}
