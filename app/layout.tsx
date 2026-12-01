import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Schibsted_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { site } from "@/content/site";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  // Netlify sets URL at build time; override with NEXT_PUBLIC_SITE_URL if needed.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "http://localhost:3000"),
  title: site.name,
  description: site.description,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f6f0e6" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${schibsted.variable} ${instrument.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="btn btn-primary fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
