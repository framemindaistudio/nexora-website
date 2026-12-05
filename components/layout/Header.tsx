import Link from "next/link";
import { site } from "@/content/site";
import { LogoHorizontal } from "@/components/brand/Logo";
import { Cta } from "@/components/ui/Cta";
import { container } from "@/components/ui/Section";

/** Top bar. Mobile shows only the logo (navigation lives in the bottom bar). */
export function Header() {
  return (
    <header className="relative z-30">
      <div className={`${container} flex h-16 items-center justify-between gap-6 md:h-20`}>
        <Link href="/" aria-label="Nexora Creative, home" className="relative -m-2 p-2">
          <LogoHorizontal className="h-7 w-auto md:h-8" title="Nexora Creative" />
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 lg:gap-2">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-[0.95rem] text-sand/85 hover:text-sand-light lg:px-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <Cta href="/contact" className="!min-h-11 !px-5">
            Start your brand
          </Cta>
        </div>
      </div>
    </header>
  );
}
