import type { Metadata, Viewport } from "next";
import { Archivo_Black, Instrument_Serif, Instrument_Sans, DM_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ApertureCursor } from "@/components/motion/Pointer";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BottomNav, ScrollProgress, WhatsAppFab } from "@/components/layout/Chrome";
import { site } from "@/content/site";
import { SITE_URL, whatsappHref } from "@/lib/links";
import { siteJsonLd } from "@/lib/jsonld";
import "./globals.css";

// All fonts: Latin subset only, display swap (no invisible text while loading).
const display = Archivo_Black({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-archivo-black" });
// Accent and data fonts are never the LCP element, so they are not preloaded (fewer critical bytes).
const serif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"], display: "swap", preload: false, variable: "--font-instrument-serif" });
const sans = Instrument_Sans({ subsets: ["latin"], display: "swap", variable: "--font-instrument-sans" });
const mono = DM_Mono({ weight: ["400", "500"], subsets: ["latin"], display: "swap", preload: false, variable: "--font-dm-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} · Branding & social media agency in Hubballi`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "/",
    title: `${site.name}: strategy meets creativity`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#22232A",
  colorScheme: "dark",
  viewportFit: "cover", // lets us respect safe-area insets
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} antialiased`}>
      <body className="grain flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-coral focus:px-4 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        {/* Without JavaScript, scroll reveals never run: show their content anyway */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          // JSON-LD is static, built from content/site.ts
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>
          <ScrollProgress />
          <Header />
          {children}
          <Footer />
          <BottomNav whatsapp={whatsappHref()} />
          <WhatsAppFab href={whatsappHref()} />
          <ApertureCursor />
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
