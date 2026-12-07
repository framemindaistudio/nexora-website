"use client";

import { useState } from "react";
import { BUDGETS, SERVICE_OPTIONS, contactSchema, fieldErrors, type ContactInput } from "@/lib/schema";
import { waitlistGreeting } from "@/content/startups";
import { Aperture, ArrowIcon } from "@/components/brand/Motifs";
import { WhatsAppGlyph } from "@/components/ui/Cta";

const input =
  "min-h-12 w-full rounded-xl border border-sand/20 bg-ink-deep px-4 py-3 text-[16px] text-sand-light placeholder:text-sand/40 focus:border-coral aria-[invalid=true]:border-coral";
const labelCls = "text-[0.95rem] font-medium text-sand-light";

function Field({ id, label, error, children, hint }: { id: string; label: string; error?: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelCls}>{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-sm text-sage">{hint}</p>}
      {error && <p id={`${id}-error`} className="text-sm text-coral">{error}</p>}
    </div>
  );
}

const waLink = (number: string | null, text: string) =>
  number ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : null;

/**
 * Contact form, WhatsApp only: validates, then opens WhatsApp with the enquiry
 * pre-written. Nothing is sent to or stored on our server.
 */
export function ContactForm({ whatsapp }: { whatsapp: string | null }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "error" | "ready">("idle");
  const [note, setNote] = useState("");
  const [link, setLink] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({
      name: String(fd.get("name") ?? ""),
      business: String(fd.get("business") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      city: String(fd.get("city") ?? ""),
      services: fd.getAll("services").map(String),
      budget: String(fd.get("budget") ?? ""),
      message: String(fd.get("message") ?? ""),
    });
    if (!parsed.success) {
      const fe = fieldErrors(parsed.error);
      setErrors(fe);
      setStatus("error");
      setNote(`Please fix ${Object.keys(fe).length} field${Object.keys(fe).length > 1 ? "s" : ""} marked below.`);
      document.getElementById(Object.keys(fe)[0])?.focus();
      return;
    }
    const url = waLink(whatsapp, summary(parsed.data));
    if (!url) {
      setStatus("error");
      setNote("Our WhatsApp number is being set up. Please try again soon.");
      return;
    }
    setErrors({});
    setLink(url);
    setStatus("ready");
    window.open(url, "_blank", "noopener");
  }

  if (status === "ready" && link) {
    return (
      <div className="flex flex-col items-start gap-6 rounded-3xl border border-forest/40 bg-forest/10 p-8" role="status" aria-live="polite">
        <Aperture className="opening h-24 w-24" label="Aperture opening" />
        <p className="t-display text-3xl">Almost there.</p>
        <p className="text-lg text-sand-light">Your message is ready in WhatsApp. Tap send there and we&apos;ll reply within one working day.</p>
        <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-forest px-6 font-semibold text-ink">
          <WhatsAppGlyph /> Open WhatsApp again
        </a>
      </div>
    );
  }

  const err = (k: string) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <p aria-live="polite" role="status" className={`min-h-6 text-sm ${status === "error" ? "text-coral" : "text-sage"}`}>{note}</p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" required className={input} {...err("name")} />
        </Field>
        <Field id="business" label="Business name" error={errors.business}>
          <input id="business" name="business" autoComplete="organization" required className={input} {...err("business")} />
        </Field>
        <Field id="phone" label="Phone / WhatsApp" error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" required className={input} {...err("phone")} />
        </Field>
        <Field id="city" label="City" error={errors.city}>
          <input id="city" name="city" type="text" autoComplete="address-level2" required maxLength={80} className={input} {...err("city")} />
        </Field>
        <Field id="budget" label="Budget range" error={errors.budget}>
          <select id="budget" name="budget" required defaultValue="" className={input} {...err("budget")}>
            <option value="" disabled>Choose a range</option>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
      </div>

      <fieldset className="flex flex-col gap-3" aria-describedby={errors.services ? "services-error" : undefined}>
        <legend className={`${labelCls} mb-3`}>Services you&apos;re interested in</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {SERVICE_OPTIONS.map((s, i) => (
            <label key={s} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-sand/15 px-4 has-[:checked]:border-coral has-[:checked]:bg-coral/10">
              <input id={i === 0 ? "services" : undefined} type="checkbox" name="services" value={s} className="h-5 w-5 accent-[#C47B61]" />
              <span>{s}</span>
            </label>
          ))}
        </div>
        {errors.services && <p id="services-error" className="text-sm text-coral">{errors.services}</p>}
      </fieldset>

      <Field id="message" label="What do you need?" error={errors.message}>
        <textarea id="message" name="message" rows={5} required className={`${input} min-h-36`} {...err("message")} />
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-coral px-7 font-semibold text-ink">
          <WhatsAppGlyph /> Send on WhatsApp <ArrowIcon className="h-4 w-4" />
        </button>
      </div>
      <p className="text-sm text-sage">
        This opens WhatsApp with your message ready to send. We use these details only to reply to you, as explained in our{" "}
        <a href="/privacy" className="underline underline-offset-4 hover:text-sand">privacy policy</a>.
      </p>
    </form>
  );
}

function summary(d: ContactInput) {
  return [
    `Hi Nexora, I'm ${d.name} from ${d.business} (${d.city}).`,
    `Interested in: ${d.services.join(", ")}. Budget: ${d.budget}.`,
    d.message,
    `Phone: ${d.phone}`,
  ].join("\n\n");
}

/** Startups waitlist: one tap opens WhatsApp with a join message. */
export function WaitlistForm({ whatsapp }: { whatsapp: string | null }) {
  const href = waLink(whatsapp, waitlistGreeting);
  if (!href) return <p className="text-sand">The waitlist opens soon.</p>;
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-sand-light px-6 font-semibold text-moss">
        <WhatsAppGlyph /> Join the waitlist on WhatsApp <ArrowIcon className="h-4 w-4" />
      </a>
      <p className="text-xs text-sand/80">Opens WhatsApp with a message ready to send. <a href="/privacy" className="underline underline-offset-4">Privacy policy</a>.</p>
    </div>
  );
}
