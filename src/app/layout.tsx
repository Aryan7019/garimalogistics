import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || COMPANY.website),
  title: {
    default: "Garima Logistics — Business Beyond Boundaries | Pan-India ODC, Road & 3PL",
    template: "%s | Garima Logistics",
  },
  description:
    "Garima Logistics (Est. 2005): Pan-India multi-modal logistics, heavy ODC engineering, railway project haulage, 3PL warehousing with proprietary WMS, and equipment hire. Customer Care: 0120-425-4974.",
  keywords: [
    "Garima Logistics",
    "ODC transport India",
    "North-East India project logistics",
    "3PL warehousing Ghaziabad",
    "FTL road transportation India",
    "railway sleepers transport Jammu",
    "cement plant shifting Agartala",
    "equipment hire cranes trailers India",
  ],
  openGraph: {
    title: "Garima Logistics — Business Beyond Boundaries",
    description:
      "Trusted Pan-India multi-modal freight, heavy ODC projects, railway logistics & 3PL warehousing since 2005.",
    type: "website",
    locale: "en_IN",
    siteName: "Garima Logistics",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LogisticsBusiness",
    name: COMPANY.name,
    url: COMPANY.website,
    telephone: "+91-120-425-4974",
    foundingDate: "2005",
    slogan: COMPANY.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${COMPANY.hqAddress.line1}, ${COMPANY.hqAddress.line2}, ${COMPANY.hqAddress.line3}`,
      addressLocality: "Ghaziabad",
      addressRegion: "UP",
      postalCode: "201006",
      addressCountry: "IN",
    },
    areaServed: "IN",
    email: COMPANY.email,
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white font-sans text-[#0F1F18] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
