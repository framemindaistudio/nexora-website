import { site, whatsappGreeting } from "@/content/site";
import { isPending, type Pending } from "@/content/pending";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3050").replace(/\/$/, "");

/** A content value if it's real, otherwise null. */
export const real = <V,>(v: V): Exclude<V, Pending> | null =>
  isPending(v) ? null : (v as Exclude<V, Pending>);

export const whatsappNumber = () => real(site.contact.whatsapp)?.replace(/\D/g, "") || null;
export const contactEmail = () => real(site.contact.email);

/** wa.me link with a prefilled message, or the contact page while the number is pending. */
export function whatsappHref(message: string = whatsappGreeting) {
  const n = whatsappNumber();
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(message)}` : "/contact#whatsapp";
}

/**
 * Pending-content chips are OFF everywhere (dev included) unless NEXT_PUBLIC_SHOW_PENDING=1,
 * e.g. on a content-review preview. Normally the page shows clean fallback copy instead.
 */
export const SHOW_PENDING = process.env.NEXT_PUBLIC_SHOW_PENDING === "1";
