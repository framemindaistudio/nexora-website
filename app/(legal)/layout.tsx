import { container } from "@/components/ui/Section";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" className={`${container} max-w-3xl py-12 md:py-20`}>
      {children}
    </main>
  );
}
