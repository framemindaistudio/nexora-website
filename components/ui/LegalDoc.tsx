import { lastUpdated } from "@/content/legal";

export function LegalDoc({ eyebrow, title, sections }: { eyebrow: string; title: string; sections: { heading: string; body: string[] }[] }) {
  return (
    <article className="flex flex-col gap-10">
      <header className="flex flex-col gap-4">
        <h1 className="flex flex-col gap-3">
          <span className="t-data uppercase tracking-[0.14em] text-sage">{eyebrow}</span>
          <span className="t-display text-[clamp(2.4rem,8vw,4.5rem)]">{title}</span>
        </h1>
        <p className="t-data text-sage">Last updated {lastUpdated}</p>
      </header>
      {sections.map((s) => (
        <section key={s.heading} className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold text-sand-light">{s.heading}</h2>
          {s.body.map((p, i) => <p key={i} className="text-sand/90">{p}</p>)}
        </section>
      ))}
    </article>
  );
}
