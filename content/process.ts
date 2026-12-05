import { pending, type Maybe } from "./pending";

/** The Nexora 6D Process. Step names are fixed; the detail comes from the blueprint. */
export const sixD: readonly {
  name: string;
  /** Plain gloss of the step name. */
  gist: string;
  happens: Maybe<string>;
  receives: Maybe<string>;
}[] = [
  { name: "Discover", gist: "Learn the business, the market and the customer.", happens: pending("BLUEPRINT_6D_DISCOVER_HAPPENS"), receives: pending("BLUEPRINT_6D_DISCOVER_RECEIVES") },
  { name: "Diagnose", gist: "Find what's actually holding growth back.", happens: pending("BLUEPRINT_6D_DIAGNOSE_HAPPENS"), receives: pending("BLUEPRINT_6D_DIAGNOSE_RECEIVES") },
  { name: "Define", gist: "Agree the strategy, the goals and how we'll measure them.", happens: pending("BLUEPRINT_6D_DEFINE_HAPPENS"), receives: pending("BLUEPRINT_6D_DEFINE_RECEIVES") },
  { name: "Design", gist: "Make the brand, content and experiences.", happens: pending("BLUEPRINT_6D_DESIGN_HAPPENS"), receives: pending("BLUEPRINT_6D_DESIGN_RECEIVES") },
  { name: "Deploy", gist: "Launch it in the real world.", happens: pending("BLUEPRINT_6D_DEPLOY_HAPPENS"), receives: pending("BLUEPRINT_6D_DEPLOY_RECEIVES") },
  { name: "Develop", gist: "Measure, learn and keep improving.", happens: pending("BLUEPRINT_6D_DEVELOP_HAPPENS"), receives: pending("BLUEPRINT_6D_DEVELOP_RECEIVES") },
];

/** Signature offer. The 11 step names come from the blueprint; only the first and last are known. */
export const launchFromZero = {
  title: "Brand Launch from Zero",
  line: "Our signature offer: eleven steps, from discovery to optimisation.",
  first: "Discovery",
  last: "Optimisation",
  steps: pending("BLUEPRINT_LAUNCH_11_STEPS") as Maybe<readonly string[]>,
  stepCount: 11,
};

export const comparison = {
  typical: [
    "Starts with designs",
    "Reports followers and likes",
    "Promises overnight results",
    "Open-ended revisions and surprises",
  ],
  nexora: [
    "Starts with research",
    "Measures business outcomes",
    "No guaranteed followers, leads or sales. Honest scope instead",
    "Revisions defined in writing",
  ],
} as const;

export const promise =
  "We don't promise overnight success. We promise thoughtful strategy, original creativity, disciplined execution and continuous improvement.";
