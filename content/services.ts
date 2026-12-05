import { pending, type Maybe } from "./pending";

export type Service = {
  slug: string;
  title: string;
  /** One-line description of the discipline (written by FrameMind; founder to confirm). */
  summary: string;
  /** One-line business outcome (from the blueprint). */
  outcome: Maybe<string>;
  /** Exactly three deliverables (from the blueprint). */
  deliverables: Maybe<readonly string[]>;
  featured?: boolean;
};

export const services: readonly Service[] = [
  {
    slug: "brand-strategy-identity",
    title: "Brand Strategy & Identity",
    summary: "Who you are, who you're for and how you look and sound, decided before anything is designed.",
    outcome: pending("BLUEPRINT_SERVICE_OUTCOME_BRAND"),
    deliverables: pending("BLUEPRINT_SERVICE_DELIVERABLES_BRAND"),
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    summary: "Social media and campaigns planned around business goals, not vanity numbers.",
    outcome: pending("BLUEPRINT_SERVICE_OUTCOME_MARKETING"),
    deliverables: pending("BLUEPRINT_SERVICE_DELIVERABLES_MARKETING"),
  },
  {
    slug: "creative-media-production",
    title: "Creative Media Production",
    summary: "Video and photo, shot and edited in-house by the founder's own team.",
    outcome: pending("BLUEPRINT_SERVICE_OUTCOME_MEDIA"),
    deliverables: pending("BLUEPRINT_SERVICE_DELIVERABLES_MEDIA"),
    featured: true,
  },
  {
    slug: "digital-experiences",
    title: "Digital Experiences",
    summary: "Websites and landing pages built to load fast on a phone and turn visits into enquiries.",
    outcome: pending("BLUEPRINT_SERVICE_OUTCOME_WEB"),
    deliverables: pending("BLUEPRINT_SERVICE_DELIVERABLES_WEB"),
  },
  {
    slug: "ai-creative-technology",
    title: "AI & Creative Technology",
    summary: "Practical AI tools and workflows that make content faster to produce, without losing the craft.",
    outcome: pending("BLUEPRINT_SERVICE_OUTCOME_AI"),
    deliverables: pending("BLUEPRINT_SERVICE_DELIVERABLES_AI"),
  },
];

/** Showreel for the Creative Media Production card: muted loop under 2 MB plus a poster. */
export const showreel = {
  mp4: pending("SHOWREEL_MP4") as Maybe<string>, // e.g. "/media/showreel.mp4"
  poster: pending("SHOWREEL_POSTER") as Maybe<string>, // e.g. "/media/showreel-poster.jpg"
};

export const industries = [
  { name: "Technology & IT" },
  { name: "Professional services" },
  { name: "Education" },
  { name: "Retail & D2C" },
  { name: "Healthcare", note: "Subject to medical advertising rules" },
  { name: "Hospitality" },
] as const;
