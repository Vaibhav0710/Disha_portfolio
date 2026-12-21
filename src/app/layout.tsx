import type { Metadata, Viewport } from "next";
import { Anton, Courier_Prime, Great_Vibes } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const courierPrime = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-courier-prime" });
const greatVibes = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-great-vibes" });

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
  metadataBase: site.seo.url ? new URL(site.seo.url) : undefined,
  openGraph: { title: site.seo.title, description: site.seo.description, type: "website" },
  robots: { index: site.published, follow: site.published },
};

export const viewport: Viewport = { themeColor: "#ffd1e3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${courierPrime.variable} ${greatVibes.variable}`}>
      <body>{children}</body>
    </html>
  );
}
