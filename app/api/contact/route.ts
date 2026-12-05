import { Resend } from "resend";
import { formSchema, fieldErrors } from "@/lib/schema";
import { rateLimited } from "@/lib/rateLimit";

/**
 * POST /api/contact handles both the contact form and the Startups waitlist (type: "waitlist").
 * Validates with the same schema as the client, drops honeypot hits silently, rate-limits per IP,
 * and emails CONTACT_TO_EMAIL through Resend. With no Resend setup it answers 503
 * { fallback: "whatsapp" } and the browser opens WhatsApp with the message prefilled.
 */
export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  // Contact payloads are tiny; refuse anything large before parsing it.
  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > 16_000) {
    return Response.json({ ok: false, error: "Message too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled: pretend success so bots learn nothing.
  if (body && typeof body === "object" && "website" in body && (body as { website?: string }).website) {
    return Response.json({ ok: true });
  }

  const parsed = formSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    return Response.json({ ok: false, fallback: "whatsapp" }, { status: 503 });
  }

  const d = parsed.data;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Nexora Website <onboarding@resend.dev>";
  const subject = d.type === "waitlist" ? `Startups waitlist: ${d.email}` : `New enquiry: ${d.business} (${d.city})`;
  const text =
    d.type === "waitlist"
      ? `New Nexora Startups waitlist sign-up\n\nEmail: ${d.email}`
      : [
          `Name: ${d.name}`,
          `Business: ${d.business}`,
          `Phone/WhatsApp: ${d.phone}`,
          `Email: ${d.email}`,
          `City: ${d.city}`,
          `Services: ${d.services.join(", ")}`,
          `Budget: ${d.budget}`,
          "",
          d.message,
        ].join("\n");

  const resend = new Resend(key);
  const { error } = await resend.emails.send({ from, to, subject, text, replyTo: d.email });
  if (error) {
    console.error("Resend error", error.name, error.message);
    return Response.json({ ok: false, fallback: "whatsapp" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
