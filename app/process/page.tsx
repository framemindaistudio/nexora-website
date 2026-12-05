import type { Metadata } from "next";
import { sixD, launchFromZero } from "@/content/process";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHead, container } from "@/components/ui/Section";
import { SixDStepper, LaunchStepper } from "@/components/sections/Interactive";
import { Comparison, CtaBand } from "@/components/sections/HomeBottom";
import { SHOW_PENDING } from "@/lib/links";

export const metadata: Metadata = {
  title: "The 6D Process: how we build brands in Hubballi",
  description: `Discover, Diagnose, Define, Design, Deploy, Develop: ${sixD.length} steps that start with research and end with continuous improvement.`,
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <main id="main">
      <PageHero eyebrow="Our branding process, Hubballi" title="The 6D Process" accent="Research first. Always.">
        <p className="t-data text-sand/80">{sixD.map((s) => s.name).join(" → ")}</p>
      </PageHero>
      <section className={`${container} pb-20`}>
        <SixDStepper showPendingChips={SHOW_PENDING} />
      </section>
      <section className="grain bg-ink-deep py-20">
        <div className={container}>
          <SectionHead label="Signature offer" title={launchFromZero.title}>
            <p className="max-w-[52ch] text-sand/90">{launchFromZero.line}</p>
          </SectionHead>
          <LaunchStepper />
        </div>
      </section>
      <Comparison />
      <CtaBand />
    </main>
  );
}
