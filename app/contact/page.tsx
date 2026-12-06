import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { container } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/Forms";
import { Cta, WhatsAppGlyph } from "@/components/ui/Cta";
import { PendingChip } from "@/components/ui/Pending";
import { contactEmail, whatsappHref, whatsappNumber } from "@/lib/links";

export const metadata: Metadata = {
  title: "Contact a creative agency in Hubballi, Dharwad, Gadag & Bengaluru",
  description: "Tell us about your business. WhatsApp or use the form; we reply within one working day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const wa = whatsappNumber();
  const email = contactEmail();
  return (
    <main id="main">
      <PageHero eyebrow="Creative agency in Hubballi, Dharwad, Gadag & Bengaluru" title="Let's talk" accent="We reply within one working day." />
      <section className={`${container} grid gap-12 pb-24 lg:grid-cols-[1.5fr_1fr]`}>
        <ContactForm whatsapp={wa} email={email} />
        <aside className="flex flex-col gap-6 lg:pt-12" id="whatsapp">
          <div className="flex flex-col gap-4 rounded-3xl border border-sand/10 bg-ink-deep p-6 grain">
            <h2 className="t-data uppercase tracking-[0.14em] text-sage">Prefer WhatsApp?</h2>
            {wa ? (
              <>
                <p className="text-lg text-sand-light">+{wa}</p>
                <Cta href={whatsappHref()} icon={<WhatsAppGlyph />} className="self-start">Chat on WhatsApp</Cta>
              </>
            ) : (
              <p className="text-sand/80">Our WhatsApp number is being set up. Use the form for now. <PendingChip k="WHATSAPP_NUMBER" /></p>
            )}
          </div>
          {email && (
            <div className="flex flex-col gap-2 rounded-3xl border border-sand/10 p-6">
              <h2 className="t-data uppercase tracking-[0.14em] text-sage">Email</h2>
              <p className="select-all text-lg text-sand-light">{email}</p>
            </div>
          )}
          <div className="flex flex-col gap-2 rounded-3xl border border-sand/10 p-6">
            <h2 className="t-data uppercase tracking-[0.14em] text-sage">Where we work</h2>
            <p className="text-sand-light">{site.areas.join(" · ")}</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
