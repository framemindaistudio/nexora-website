import Link from "next/link";
import { ArrowIcon } from "@/components/brand/Motifs";

type Variant = "coral" | "outline" | "ink" | "ink-outline";
const styles: Record<Variant, string> = {
  coral: "bg-coral text-ink hover:bg-[#cf8a71]",
  outline: "border border-sand/45 text-sand hover:border-sand-light hover:text-sand-light",
  ink: "bg-ink text-sand-light hover:bg-ink-deep",
  "ink-outline": "border border-ink/55 text-ink hover:border-ink",
};

/** Call to action with the arrow motif, which nudges up-right on hover/focus. Tap target ≥ 48px. */
export function Cta({
  href,
  children,
  variant = "coral",
  className = "",
  icon,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  icon?: React.ReactNode;
}) {
  const external = /^https?:/.test(href);
  const cls = `group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 text-[1rem] font-semibold transition-colors ${styles[variant]} ${className}`;
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      <ArrowIcon className="h-4 w-4 shrink-0" />
    </>
  );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function WhatsAppGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.2 3.7 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.4Z" />
    </svg>
  );
}
