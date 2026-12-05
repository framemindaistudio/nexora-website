import { z } from "zod";
import { site } from "@/content/site";
import { services } from "@/content/services";

// No eval-based JIT: our CSP blocks eval, and zod's probe would otherwise log a violation.
z.config({ jitless: true });

/** One schema for client-side and server-side validation of the contact and waitlist forms. */
export const CITIES = [...site.areas, "Other"] as const;
export const SERVICE_OPTIONS = services.map((s) => s.title);
export const BUDGETS = [
  "Prefer to discuss on a call",
  "Under ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹2,00,000",
  "Above ₹2,00,000",
] as const;

const phone = z
  .string({ error: "Enter your phone or WhatsApp number" })
  .trim()
  .regex(/^[+\d][\d\s-]{8,16}$/, "Enter a valid phone or WhatsApp number, e.g. +91 98xxxxxxxx");

export const contactSchema = z.object({
  type: z.literal("contact"),
  name: z.string({ error: "Please tell us your name" }).trim().min(2, "Please tell us your name").max(80),
  business: z.string({ error: "Please add your business name" }).trim().min(2, "Please add your business name").max(120),
  phone,
  email: z.email("Enter a valid email address").max(160),
  city: z.enum(CITIES, { error: "Choose your city" }),
  services: z.array(z.enum(SERVICE_OPTIONS as [string, ...string[]]), { error: "Pick at least one service" }).min(1, "Pick at least one service"),
  budget: z.enum(BUDGETS, { error: "Choose a budget range" }),
  message: z.string({ error: "A line or two about what you need, please" }).trim().min(10, "A line or two about what you need, please").max(2000),
  /** Honeypot: real people never see or fill this. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export const waitlistSchema = z.object({
  type: z.literal("waitlist"),
  email: z.email("Enter a valid email address").max(160),
  website: z.string().max(0).optional().or(z.literal("")),
});

export const formSchema = z.discriminatedUnion("type", [contactSchema, waitlistSchema]);
export type ContactInput = z.infer<typeof contactSchema>;
export type FormInput = z.infer<typeof formSchema>;

/** Flattens zod issues into { field: message } for inline errors. */
export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
