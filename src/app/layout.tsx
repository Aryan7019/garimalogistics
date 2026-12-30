import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { AnnouncementBar } from "@/components/ui/AnnouncementBar";
import { LaunchPopup } from "@/components/ui/LaunchPopup";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || COMPANY.website),
  title: {
    default: "Garima Logistics — Business Beyond Boundaries | Pan-India Transportation & Car Rental",
    template: "%s | Garima Logistics",
  },
  description:
    "Garima Logistics (Est. 2005, Ghaziabad / Delhi–UP Border): Pan-India road transportation (FTL, LCV, containers), Car Rental Service (corporates, govt, NGOs, outstation & monthly), and turnkey project logistics. Call 0120-425-4974.",
  keywords: [
    "Garima Logistics",
    "Garima Logistics Ghaziabad",
    "road transportation India",
    "FTL transport Delhi NCR",
    "car rental service Ghaziabad",
    "corporate car rental Delhi NCR",
    "monthly car rental India",
    "tempo traveller rental corporate",
    "mini bus rental Ghaziabad",
    "ODC transport India",
    "North-East India project logistics",
    "cement plant shifting Agartala",
    "railway sleepers transport Jammu",
    "3PL warehousing Delhi UP border",
    "truck transport Lucknow Varanasi Patna",
    "logistics company Ernakulam",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    title: "Garima Logistics — Business Beyond Boundaries",
    description:
      "Pan-India road transportation, Car Rental Service, turnkey project logistics & 3PL warehousing since 2005.",
    url: "/",
    type: "website",
    locale: "en_IN",
    siteName: "Garima Logistics",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garima Logistics — Business Beyond Boundaries",
    description:
      "Pan-India road transportation, Car Rental Service, turnkey project logistics & 3PL warehousing since 2005.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || COMPANY.website;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Organization"],
    name: COMPANY.name,
    url: siteUrl,
    logo: `${siteUrl}/icon.png`,
    image: `${siteUrl}/opengraph-image.png`,
    telephone: "+91-120-425-4974",
    email: COMPANY.email,
    foundingDate: "2005",
    slogan: COMPANY.tagline,
    founder: {
      "@type": "Person",
      name: COMPANY.chairman.name,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${COMPANY.hqAddress.line1}, ${COMPANY.hqAddress.line2}, ${COMPANY.hqAddress.line3}`,
      addressLocality: "Ghaziabad",
      addressRegion: "Uttar Pradesh",
      postalCode: "201006",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-120-425-4974",
      email: COMPANY.email,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Transportation & Car Rental Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Road Transportation (FTL, LCV & Containers)" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Car Rental Service (Corporate, Government, NGO, Outstation & Monthly)" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "ODC & Heavy Industries Projects" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Third-Party Logistics (3PL) & WMS" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Material Handling Equipment Hire" } },
      ],
    },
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
          <AnnouncementBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <LaunchPopup />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
