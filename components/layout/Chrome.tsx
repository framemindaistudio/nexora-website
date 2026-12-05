"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as m from "motion/react-m";
import { useScroll, useSpring } from "motion/react";
import { site } from "@/content/site";
import { WhatsAppGlyph } from "@/components/ui/Cta";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

/** Mobile bottom-thumb navigation: Home, Services, Work, Contact. Respects the safe-area inset. */
export function BottomNav({ whatsapp }: { whatsapp: string }) {
  const path = usePathname();
  const items = site.bottomNav;
  const external = whatsapp.startsWith("http");
  return (
    <nav
      aria-label="Primary (mobile)"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-sand/10 bg-ink-deep/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto grid h-16 max-w-md grid-cols-5">
        {[...items.slice(0, 2), null, ...items.slice(2)].map((item) => {
          if (!item)
            return (
              <li key="wa" className="relative flex justify-center">
                {/* WhatsApp sits in the bar (raised), so it never covers page content or CTAs */}
                <a
                  href={whatsapp}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label="Chat with Nexora on WhatsApp"
                  className="absolute -top-5 grid h-14 w-14 place-items-center rounded-full bg-forest text-ink shadow-[0_6px_20px_rgba(0,0,0,0.4)] ring-4 ring-ink-deep"
                >
                  <WhatsAppGlyph className="h-6 w-6" />
                </a>
              </li>
            );
          const active = isActive(path, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium ${active ? "text-coral" : "text-sand/80"}`}
              >
                <NavIcon name={item.icon} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function NavIcon({ name }: { name: string }) {
  const common = { className: "h-5 w-5", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true } as const;
  switch (name) {
    case "home":
      return <svg viewBox="0 0 24 24" {...common}><path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z" /></svg>;
    case "grid":
      return <svg viewBox="0 0 24 24" {...common}><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></svg>;
    case "aperture":
      return <svg viewBox="0 0 24 24" {...common}><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5 15 12M20.4 10.5 12 15M17 18.9 9 12.6M7 18.9 9.5 9.5M3.6 10.5 12 9" /></svg>;
    default:
      return <svg viewBox="0 0 24 24" {...common}><path d="M5 5h14v10H9l-4 4z" /></svg>;
  }
}

/** Floating WhatsApp button for tablet/desktop (on mobile it lives inside the bottom bar). */
export function WhatsAppFab({ href }: { href: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label="Chat with Nexora on WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-forest text-ink shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform hover:scale-105 md:grid"
    >
      <WhatsAppGlyph className="h-6 w-6" />
    </a>
  );
}

/** Scroll progress: a forest growth line along the top edge (transform only). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-forest"
      style={{ scaleX: x }}
    />
  );
}
