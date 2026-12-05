"use client";

import { useState } from "react";
import { BUDGETS, CITIES, SERVICE_OPTIONS, contactSchema, fieldErrors, waitlistSchema, type ContactInput } from "@/lib/schema";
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

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

/** Contact form: client + server validation, honeypot, aria-live status, WhatsApp fallback. */
export function ContactForm({ whatsapp, email }: { whatsapp: string | null; email: string | null }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");
  const [fallbackText, setFallbackText] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      type: "contact" as const,
      name: String(fd.get("name") ?? ""),
      business: String(fd.get("business") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      city: String(fd.get("city") ?? ""),
      services: fd.getAll("services").map(String),
      budget: String(fd.get("budget") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
    };
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const fe = fieldErrors(parsed.error);
      setErrors(fe);
      setStatus("error");
      setNote(`Please fix ${Object.keys(fe).length} field${Object.keys(fe).length > 1 ? "s" : ""} marked below.`);
      document.getElementById(Object.keys(fe)[0])?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    setNote("Sending…");
    const text = summary(parsed.data);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        setNote("Thanks, we'll reply within one working day.");
        return;
      }
      if (json.errors) {
        setErrors(json.errors);
        setStatus("error");
        setNote("Please check the fields marked below.");
        return;
      }
      if (res.status === 429) {
        setStatus("error");
        setNote(json.error ?? "Too many messages. Please try again shortly.");
        return;
      }
      // Email isn't set up (or failed): hand the message to WhatsApp instead.
      setFallbackText(text);
      setStatus("fallback");
      const link = waLink(whatsapp, text);
      setNote(link ? "Our email form is offline right now. Your message is ready to send on WhatsApp." : "Our form is offline right now. Please reach us directly using the details on this page.");
      if (link) window.open(link, "_blank", "noopener");
    } catch {
      setFallbackText(text);
      setStatus("fallback");
      setNote("We couldn't send that. Your message is ready to send on WhatsApp.");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-6 rounded-3xl border border-forest/40 bg-forest/10 p-8" role="status" aria-live="polite">
        <Aperture className="opening h-24 w-24" label="Aperture opening" />
        <p className="t-display text-3xl">Message received.</p>
        <p className="text-lg text-sand-light">{note}</p>
      </div>
    );
  }

  const err = (k: string) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });
  const wa = waLink(whatsapp, fallbackText);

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
        <Field id="email" label="Email" error={errors.email}>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" required className={input} {...err("email")} />
        </Field>
        <Field id="city" label="City" error={errors.city}>
          <select id="city" name="city" required defaultValue="" className={input} {...err("city")}>
            <option value="" disabled>Choose a city</option>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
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

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-coral px-7 font-semibold text-ink disabled:opacity-60">
          {status === "sending" ? <Aperture className="h-5 w-5 animate-spin [animation-duration:2.4s]" /> : null}
          {status === "sending" ? "Sending" : "Send message"} <ArrowIcon className="h-4 w-4" />
        </button>
        {status === "fallback" && wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-forest px-6 font-semibold text-ink">
            <WhatsAppGlyph /> Send on WhatsApp
          </a>
        )}
      </div>
      <p className="text-sm text-sage">
        By sending this form you agree that we use these details only to reply to you, as explained in our{" "}
        <a href="/privacy" className="underline underline-offset-4 hover:text-sand">privacy policy</a>.
      </p>
      {status === "fallback" && !wa && email && <p className="text-sand">Email us at <span className="select-all font-semibold">{email}</span></p>}
    </form>
  );
}

function summary(d: ContactInput) {
  return [
    `Hi Nexora, I'm ${d.name} from ${d.business} (${d.city}).`,
    `Interested in: ${d.services.join(", ")}. Budget: ${d.budget}.`,
    d.message,
    `Phone: ${d.phone} · Email: ${d.email}`,
  ].join("\n\n");
}

/** Startups waitlist: email only, posts to the same API with type "waitlist". */
export function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = { type: "waitlist" as const, email: String(fd.get("email") ?? ""), website: String(fd.get("website") ?? "") };
    const parsed = waitlistSchema.safeParse(data);
    if (!parsed.success) { setStatus("error"); setMsg(fieldErrors(parsed.error).email ?? "Enter a valid email address"); return; }
    setStatus("sending"); setMsg("Adding you…");
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) }).catch(() => null);
    const json = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok && json.ok) { setStatus("sent"); setMsg("You're on the list. We'll email you when it opens."); }
    else { setStatus("error"); setMsg(res?.status === 429 ? "Too many attempts. Please try again shortly." : "The waitlist isn't connected yet. Please try again soon."); }
  }
  return (
    <form onSubmit={onSubmit} noValidate className="flex w-full max-w-xl flex-col gap-3">
      <label htmlFor="wl-email" className="text-sand-light">Your email</label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input id="wl-email" name="email" type="email" inputMode="email" autoComplete="email" required disabled={status === "sent"}
          aria-invalid={status === "error" ? true : undefined} aria-describedby="wl-status"
          className="min-h-12 flex-1 rounded-full border border-sand/25 bg-ink-deep px-5 text-[16px] text-sand-light focus:border-sand-light" />
        <button type="submit" disabled={status === "sending" || status === "sent"} className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-sand-light px-6 font-semibold text-moss disabled:opacity-60">
          Join the waitlist <ArrowIcon className="h-4 w-4" />
        </button>
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="text-xs text-sand/80">We&apos;ll only use your email for this. <a href="/privacy" className="underline underline-offset-4">Privacy policy</a>.</p>
      <p id="wl-status" role="status" aria-live="polite" className={`min-h-6 text-sm ${status === "error" ? "text-clay" : "text-sand"}`}>{msg}</p>
    </form>
  );
}
