import { pending, type Maybe } from "./pending";

/**
 * Site-wide facts. Edit here; components read from this file.
 * Leave a value as pending(...) until the founder confirms it. Pending contact
 * details are simply not shown (WhatsApp buttons fall back to the contact page).
 */
export const site = {
  name: "Nexora Creative",
  shortName: "Nexora",
  masterLine: "Two minds. One studio of ideas.",
  motto: ["Noise", "Nerve", "New"],
  description:
    "Brand, content and digital growth for businesses in Hubballi, Gadag, Dharwad and Bengaluru.",
  areas: ["Hubballi", "Gadag", "Dharwad", "Bengaluru"],

  contact: {
    /** International format, digits only, e.g. "9198XXXXXXXX". */
    whatsapp: pending("WHATSAPP_NUMBER") as Maybe<string>,
    /** Shown as plain text on the site. */
    email: pending("NEXORA_EMAIL") as Maybe<string>,
  },
  social: {
    instagram: pending("INSTAGRAM_HANDLE") as Maybe<string>, // full URL
    youtube: pending("YOUTUBE_CHANNEL_URL") as Maybe<string>, // full URL
  },

  credit: { label: "Brand and website by FrameMind AI Studio", href: "https://framemindaistudio.com" },

  nav: [
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/process", label: "Process" },
    { href: "/pricing", label: "Pricing" },
    { href: "/startups", label: "Startups" },
    { href: "/contact", label: "Contact" },
  ],
  bottomNav: [
    { href: "/", label: "Home", icon: "home" },
    { href: "/services", label: "Services", icon: "grid" },
    { href: "/work", label: "Work", icon: "aperture" },
    { href: "/contact", label: "Contact", icon: "chat" },
  ],
} as const;

/** Prefilled WhatsApp message used by every WhatsApp button. */
export const whatsappGreeting = "Hi Nexora, I'd like to talk about my brand.";
