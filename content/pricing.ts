import { pending, type Maybe } from "./pending";

/**
 * Prices are not published (Chinmay's decision, 5 Dec 2026): every package and project is
 * quoted on a call. To publish a price later, set `price` to a string such as "₹14,999 / month".
 */
export const PRICE_ON_CALL = "Quote on a call";

export const packages: readonly {
  name: string;
  cadence: string;
  price: string | null;
  recommended?: boolean;
  inclusions: Maybe<readonly string[]>;
}[] = [
  { name: "Essential", cadence: "Monthly retainer", price: null, inclusions: pending("BLUEPRINT_PACKAGE_ESSENTIAL") },
  { name: "Growth", cadence: "Monthly retainer", price: null, recommended: true, inclusions: pending("BLUEPRINT_PACKAGE_GROWTH") },
  { name: "Signature", cadence: "Monthly retainer", price: null, inclusions: pending("BLUEPRINT_PACKAGE_SIGNATURE") },
];

/** Individual projects, also quoted on a call. */
export const projects = [
  "Brand strategy & identity",
  "Video or photo shoot",
  "Campaign or launch",
  "AI & creative technology",
] as const;

export const pricingRules = [
  "50% advance on projects.",
  "Retainers are paid in advance.",
  "Ad spend is separate from our fees.",
  "Revisions are defined in writing.",
  "Taxes extra.",
  "No guaranteed followers, leads or sales.",
] as const;

export const callSteps = [
  "Tell us about your business on WhatsApp or the contact form.",
  "We set up a short call to understand your goals.",
  "You get a written scope and quote. No surprises later.",
] as const;
