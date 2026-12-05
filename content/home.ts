import { pending, type Maybe } from "./pending";

export const hero = {
  eyebrow: "Branding and social media agency in Hubballi",
  headline: ["Strategy", "meets", "creativity."],
  accent: "Creativity drives growth.",
  sub: "Brand, content and digital growth for businesses in Hubballi, Gadag, Dharwad and Bengaluru.",
  primaryCta: { label: "Start your brand", href: "/contact" },
  whatsappCta: "WhatsApp us",
};

export const series = {
  title: "Building Nexora from Zero",
  accent: "Watch the agency build itself.",
  body: "We're building this agency's brand and website in public, one episode at a time.",
  /** YouTube video ID of the latest episode, e.g. "dQw4w9WgXcQ". */
  latestEpisodeId: pending("YOUTUBE_LATEST_EPISODE_ID") as Maybe<string>,
  latestEpisodeTitle: pending("YOUTUBE_LATEST_EPISODE_TITLE") as Maybe<string>,
  /** Three Instagram reels: link + thumbnail path under /public. */
  reels: pending("INSTAGRAM_REELS_3") as Maybe<readonly { href: string; thumb: string; alt: string }[]>,
};

export const ctaBand = {
  headline: "Let's build your brand.",
  accent: "Start with a conversation.",
};
