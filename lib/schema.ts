import { z } from "zod";
import { services } from "@/content/services";

// No eval-based JIT: our CSP blocks eval, and zod's probe would otherwise log a violation.
z.config({ jitless: true });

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

/** Contact form (client-side only: the enquiry is handed to WhatsApp, never sent to our server). */
export const contactSchema = z.object({
  name: z.string({ error: "Please tell us your name" }).trim().min(2, "Please tell us your name").max(80),
  business: z.string({ error: "Please add your business name" }).trim().min(2, "Please add your business name").max(120),
  phone,
  city: z.string({ error: "Please add your city" }).trim().min(2, "Please add your city").max(80),
  services: z.array(z.enum(SERVICE_OPTIONS as [string, ...string[]]), { error: "Pick at least one service" }).min(1, "Pick at least one service"),
  budget: z.enum(BUDGETS, { error: "Choose a budget range" }),
  message: z.string({ error: "A line or two about what you need, please" }).trim().min(10, "A line or two about what you need, please").max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;

/** Flattens zod issues into { field: message } for inline errors. */
export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
