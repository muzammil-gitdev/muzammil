import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Boot from "@/components/ui/Boot";
import Cursor from "@/components/ui/Cursor";
import EffectsController from "@/components/ui/EffectsController";
import GrainOverlay from "@/components/ui/GrainOverlay";
import { site } from "@/data/portfolio";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["700"], variable: "--font-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

// Set NEXT_PUBLIC_SITE_URL for a custom domain; Vercel's own URL is used otherwise.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: site.title,
    description: site.description,
    siteName: site.name,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport = { themeColor: "#050505", colorScheme: "dark" };

// Runs before first paint: picks the effects mode so nothing flashes.
const preflight = `(function(){var d=document.documentElement;d.classList.add('js');try{var r=matchMedia('(prefers-reduced-motion: reduce)').matches||localStorage.getItem('smas-reduce-effects')==='1';d.dataset.effects=r?'reduced':'full';if(r)d.dataset.boot='done'}catch(e){d.dataset.effects='full'}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preflight }} />
      </head>
      <body>
        <Boot />
        {children}
        <GrainOverlay />
        <Cursor />
        <EffectsController />
      </body>
    </html>
  );
}
