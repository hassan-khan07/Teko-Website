import type { Metadata, Viewport } from "next";
import { Inter, Archivo } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Body: clean neutral sans, like the logo's "Engineering & Scientific Solutions" line.
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// Display: heavy, expanded grotesque that echoes the TEKO wordmark (variable width axis).
const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://teko.com.pk"),
  title: { default: "TEKO Engineering & Scientific Solutions · Precision. Engineering. Integrity.", template: "%s · TEKO" },
  description: "Multi-sector sourcing and supply since 1998. Strategic & government, energy & infrastructure, healthcare and industrial equipment, delivered end to end from factory to site. ISO 9001:2015, PEC licensed, security cleared.",
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <filter id="grain" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="38" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
