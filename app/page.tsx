import { Hero, Marquee, ServicesBento, Industries } from "@/components/sections/HomeTop";
import { LaunchOffer, SixD, Comparison, Series, PackagesPreview, PromiseSection, CtaBand } from "@/components/sections/HomeBottom";
import { SwooshDivider } from "@/components/brand/Motifs";

export default function Home() {
  return (
    <main id="main" className="flex flex-col">
      <Hero />
      <Marquee />
      <ServicesBento />
      <LaunchOffer />
      <SixD />
      <SwooshDivider className="opacity-70" />
      <Comparison />
      <Series />
      <PackagesPreview />
      <SwooshDivider flip className="opacity-70" />
      <Industries />
      <PromiseSection />
      <CtaBand />
    </main>
  );
}
