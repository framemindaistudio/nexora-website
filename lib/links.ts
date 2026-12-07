import { site, whatsappGreeting } from "@/content/site";
import { isPending, type Pending } from "@/content/pending";

/**
 * Canonical origin for metadata, sitemap, robots and JSON-LD.
 * NEXT_PUBLIC_SITE_URL wins; on Vercel we fall back to the project's production domain
 * (a system env var), so a missing setting can never publish localhost URLs.
 */
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelProd ? `https://${vercelProd}` : "http://localhost:3050")
).replace(/\/$/, "");

/** A content value if it's real, otherwise null. */
export const real = <V,>(v: V): Exclude<V, Pending> | null =>
  isPending(v) ? null : (v as Exclude<V, Pending>);

export const whatsappNumber = () => real(site.contact.whatsapp)?.replace(/\D/g, "") || null;

/** "+91 63642 45694" for display (Indian 12-digit numbers), otherwise "+<digits>". */
export function whatsappDisplay() {
  const n = whatsappNumber();
  if (!n) return null;
  const m = n.match(/^(91)(\d{5})(\d{5})$/);
  return m ? `+${m[1]} ${m[2]} ${m[3]}` : `+${n}`;
}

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
