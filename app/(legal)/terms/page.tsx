import type { Metadata } from "next";
import { terms } from "@/content/legal";
import { LegalDoc } from "@/components/ui/LegalDoc";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Nexora Creative website and working with us.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalDoc eyebrow="Nexora Creative · Hubballi" title="Terms" sections={terms} />;
}
