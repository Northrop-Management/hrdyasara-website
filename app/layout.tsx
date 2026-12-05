import { Suspense } from "react";
import type { Metadata } from "next";
import { PublicFooter, PublicHeader } from "@/components/layout/SiteChrome";
import AnnualDayPopup from "@/components/layout/AnnualDayPopup";
import { RasaCartProvider } from "@/components/initiatives/rasa/cart/RasaCartContext";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";
import { getOrganizationJsonLd, getWebSiteJsonLd } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "HrdyaSara Foundation",
    "NGO in New Delhi",
    "Disability Support India",
    "Inclusive Education",
    "Special Children Care",
    "Music and Arts Therapy",
    "Hrdya Sara Awards and Scholarships",
    "Pehchaan",
    "RaSa",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: "/",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    images: [siteConfig.defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.defaultOgImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-screen bg-white antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#A70F24] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <JsonLd data={[getOrganizationJsonLd(), getWebSiteJsonLd()]} />
        <RasaCartProvider>
          <Suspense fallback={null}>
            <PublicHeader />
          </Suspense>
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Suspense fallback={null}>
            <PublicFooter />
          </Suspense>
          <Suspense fallback={null}>
            <AnnualDayPopup />
          </Suspense>
        </RasaCartProvider>
      </body>
    </html>
  );
}
