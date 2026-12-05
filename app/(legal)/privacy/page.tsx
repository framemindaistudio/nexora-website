import type { Metadata } from "next";
import { privacy } from "@/content/legal";
import { LegalDoc } from "@/components/ui/LegalDoc";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Nexora Creative collects through this website and how it is used.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalDoc eyebrow="Nexora Creative · Hubballi" title="Privacy" sections={privacy} />;
}
