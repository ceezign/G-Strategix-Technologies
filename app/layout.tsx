import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "G-Strategix | Greatness Strategix Tech: IT, Digital, Security and Technology Supplies in Nigeria", template: "%s | G-Strategix" },
  description: site.description,
  applicationName: site.name,
  keywords: ["G-Strategix", "Greatness Strategix Tech", "IT Support Nigeria", "Software Development", "Digital Solutions", "CCTV Solutions", "Technology Supplies", "Business IT Support"],
  openGraph: { type: "website", siteName: site.name, locale: "en_NG", title: "G-Strategix | Greatness, Engineered.", description: site.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0B1F3F", width: "device-width", initialScale: 1 };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  alternateName: site.name,
  slogan: site.tagline,
  url: site.url,
  logo: new URL("/logo/g-mark-color.svg", site.url).toString(),
  telephone: [site.phoneTel, site.phone2Tel],
  sameAs: Object.values(site.social).filter((u) => u.trim()),
  areaServed: "NG",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Montserrat:wght@800&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
