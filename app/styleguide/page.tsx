import type { Metadata } from "next";
import { Mark, Wordmark, LogoHorizontal } from "@/components/brand/Logo";
import { Aperture, ArrowIcon, SwooshDivider } from "@/components/brand/Motifs";
import { ReplayMark } from "@/components/brand/ReplayMark";
import { contrast, verdict } from "@/lib/contrast";

// Internal review page for Stage 2. Not indexed; removed from the sitemap at launch.
export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

const TOKENS = [
  { name: "ink", hex: "#22232A", use: "Main background", core: true },
  { name: "sand", hex: "#D1C5B5", use: "Body text on ink, logo letters", core: true },
  { name: "coral", hex: "#C47B61", use: "CTAs, highlights, the X", core: true },
  { name: "forest", hex: "#758A83", use: "Growth: arrow, progress", core: true },
  { name: "clay", hex: "#D4BFA7", use: "Secondary accents", core: true },
  { name: "ink-deep", hex: "#17181C", use: "Section contrast, footer", core: false },
  { name: "sand-light", hex: "#ECE4D7", use: "Headlines on ink", core: false },
  { name: "sage", hex: "#A6A18E", use: "Muted labels, borders", core: false },
  { name: "gold", hex: "#C69B52", use: "Rare highlight only", core: false },
  { name: "moss", hex: "#263D38", use: "/startups accent", core: false },
];

const PAIRS: [fg: string, bg: string, use: string][] = [
  ["sand", "ink", "Body text"],
  ["sand-light", "ink", "Headlines"],
  ["sage", "ink", "Muted text / labels"],
  ["clay", "ink", "Accent text"],
  ["coral", "ink", "Links, highlights"],
  ["forest", "ink", "Progress, arrow"],
  ["ink", "coral", "Text on coral CTA"],
  ["sand", "ink-deep", "Footer text"],
  ["sage", "ink-deep", "Footer labels"],
  ["ink", "sand-light", "Text on light surface"],
  ["coral", "sand-light", "Coral on light"],
  ["sand-light", "moss", "/startups text"],
];

const hex = (n: string) => TOKENS.find((t) => t.name === n)!.hex;

function Section({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`px-4 py-14 xs:px-5 sm:px-10 lg:px-16 ${className}`}>
      <h2 className="t-data mb-8 uppercase text-sage">{title}</h2>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <main id="main" className="mx-auto max-w-[1440px]">
      <header className="flex flex-col gap-6 px-4 pb-6 pt-12 xs:px-5 sm:px-10 lg:px-16">
        <LogoHorizontal className="h-10 w-auto self-start sm:h-14" />
        <p className="t-data uppercase text-sage">Brand system · Stage 2 review · not indexed</p>
      </header>

      <SwooshDivider />

      <Section title="Colour tokens · core five, then kept for later">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {TOKENS.map((t) => (
            <li key={t.name} className="overflow-hidden rounded-xl border border-sand/10">
              <div className="h-20" style={{ background: t.hex }} />
              <div className="p-3">
                <p className="font-medium text-sand-light">
                  {t.name} {t.core && <span className="t-data ml-1 text-coral">core</span>}
                </p>
                <p className="t-data text-sage">{t.hex}</p>
                <p className="mt-1 text-sm text-sand/80">{t.use}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Contrast · WCAG 2.2 AA">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="t-data uppercase text-sage">
              <tr>
                <th className="py-2 pr-4 font-normal">Pair</th>
                <th className="py-2 pr-4 font-normal">Sample</th>
                <th className="py-2 pr-4 font-normal">Ratio</th>
                <th className="py-2 pr-4 font-normal">Body ≥4.5</th>
                <th className="py-2 pr-4 font-normal">Large / UI ≥3</th>
              </tr>
            </thead>
            <tbody>
              {PAIRS.map(([fg, bg, use]) => {
                const r = contrast(hex(fg), hex(bg));
                const v = verdict(r);
                return (
                  <tr key={fg + bg} className="border-t border-sand/10">
                    <td className="py-3 pr-4">
                      {fg} on {bg}
                      <span className="block text-xs text-sage">{use}</span>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="inline-block rounded px-3 py-1" style={{ background: hex(bg), color: hex(fg) }}>
                        Aa Nexora
                      </span>
                    </td>
                    <td className="t-data py-3 pr-4 text-sand-light">{r.toFixed(2)}:1</td>
                    <td className={`t-data py-3 pr-4 ${v.body ? "text-forest" : "text-coral"}`}>{v.body ? "pass" : "fail"}</td>
                    <td className={`t-data py-3 pr-4 ${v.large ? "text-forest" : "text-coral"}`}>{v.large ? "pass" : "fail"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Type">
        <div className="flex flex-col gap-10">
          <div>
            <p className="t-data mb-3 text-sage">Display · Archivo Black · caps · −0.02em · 1.0</p>
            <p className="t-display text-[clamp(2.5rem,9vw,7rem)]">Strategy meets creativity.</p>
          </div>
          <div>
            <p className="t-data mb-3 text-sage">Accent · Instrument Serif Italic · one phrase per section</p>
            <p className="t-accent text-[clamp(1.75rem,5vw,3.5rem)] text-clay">Creativity drives growth.</p>
          </div>
          <div className="max-w-[62ch]">
            <p className="t-data mb-3 text-sage">Body · Instrument Sans · 17px · 1.6</p>
            <p>
              Brand, content and digital growth for businesses in Hubballi, Gadag, Dharwad and Bengaluru. We start with
              research, not designs, and we measure business outcomes, not followers.
            </p>
          </div>
          <div>
            <p className="t-data mb-3 text-sage">Data · DM Mono · labels, prices, numbers</p>
            <p className="t-data text-sand-light">NOISE · NERVE · NEW · ₹14,999 / MONTH · STEP 03 / 11</p>
          </div>
        </div>
      </Section>

      <Section title="Logo in code · same geometry as brand/export">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid place-items-center rounded-2xl bg-ink-deep p-10 grain">
            <Mark className="h-36 w-auto" />
          </div>
          <div className="grid place-items-center rounded-2xl bg-sand-light p-10 grain-light">
            <Mark tone="on-light" className="h-36 w-auto" />
          </div>
          <div className="grid place-items-center rounded-2xl bg-ink-deep p-10 grain">
            <Wordmark className="h-12 w-auto" />
          </div>
          <div className="grid place-items-center rounded-2xl bg-sand-light p-10 grain-light">
            <LogoHorizontal tone="on-light" className="h-12 w-auto" />
          </div>
        </div>
        <p className="mt-4 max-w-[62ch] text-sm text-sage">
          Grain is painted behind each surface&apos;s content, so it never sits over the logo, images or video.
        </p>
      </Section>

      <Section title="Hero intro · swoosh draws, N assembles, arrow shoots up (≤1.6 s, off with reduced motion)">
        <ReplayMark />
      </Section>

      <Section title="Motifs">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-ink-deep p-8 grain">
            <Aperture className="h-24 w-24" />
            <p className="t-data text-sage">Aperture · closed</p>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-ink-deep p-8 grain">
            <Aperture open className="h-24 w-24" />
            <p className="t-data text-sage">Aperture · open</p>
          </div>
          <a href="#motifs" className="group flex flex-col items-center gap-3 rounded-2xl bg-ink-deep p-8 grain">
            <Aperture hover className="h-24 w-24" />
            <p className="t-data text-sage">Aperture · opens on hover / focus</p>
          </a>
        </div>
        <div id="motifs" className="mt-8 flex flex-wrap gap-4">
          <a
            href="#main"
            className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-coral px-6 font-medium text-ink"
          >
            Start your brand <ArrowIcon className="h-5 w-5" />
          </a>
          <a
            href="#main"
            className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-sand/50 px-6 font-medium text-sand hover:border-sand"
          >
            WhatsApp us <ArrowIcon className="h-5 w-5" />
          </a>
        </div>
      </Section>

      <Section title="Surfaces · grain on every colour field" className="pb-0">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-ink p-8 grain ring-1 ring-sand/10">
            <p className="t-display text-3xl">Ink</p>
          </div>
          <div className="rounded-2xl bg-ink-deep p-8 grain">
            <p className="t-display text-3xl">Ink deep</p>
          </div>
          <div className="rounded-2xl bg-sand-light p-8 grain-light">
            <p className="t-display text-3xl text-ink">Sand light</p>
          </div>
          <div className="rounded-2xl bg-moss p-8 grain">
            <p className="t-display text-3xl">Moss</p>
          </div>
        </div>
      </Section>

      <div className="mt-14 bg-coral px-4 py-16 text-ink grain xs:px-5 sm:px-10 lg:px-16">
        <p className="t-display text-[clamp(2rem,7vw,4.5rem)] text-ink">Let&apos;s build your brand.</p>
        <p className="t-accent mt-3 text-2xl">The coral band, with grain.</p>
      </div>
    </main>
  );
}
