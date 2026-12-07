import type { Metadata } from "next";
import { siteConfig } from "./siteConfig";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function normalizeTitle(rawTitle: string): string {
  return rawTitle.replace(/\s*\|\s*HrdyaSara Foundation$/i, "").trim();
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized === "/" ? "" : normalized}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = siteConfig.defaultOgImage,
  type = "website",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const cleanTitle = normalizeTitle(title);
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const fullTitle =
    cleanTitle === siteConfig.name
      ? siteConfig.name
      : `${cleanTitle} | ${siteConfig.name}`;

  return {
    title: cleanTitle,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalPath,
      siteName: siteConfig.name,
      locale: "en_IN",
      type,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.defaultOgImage),
    description: siteConfig.description,
    foundingDate: siteConfig.foundingYear,
    identifier: {
      "@type": "PropertyValue",
      name: "80G Unique Registration Number",
      value: siteConfig.registrationNumber,
    },
    areaServed: [
      { "@type": "City", name: "New Delhi" },
      { "@type": "Country", name: "India" },
    ],
    knowsAbout: [
      "Special Needs Education",
      "Disability Inclusion",
      "Women Empowerment",
      "Self-Help Groups",
      "Music and Arts Therapy",
      "Educational Scholarships",
      "Environmental Sustainability",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.streetAddress,
      addressLocality: siteConfig.contact.city,
      addressRegion: siteConfig.contact.region,
      postalCode: siteConfig.contact.postalCode,
      addressCountry: siteConfig.contact.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-98732-04215",
        email: siteConfig.contact.primaryEmail,
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
    ],
    sameAs: [
      siteConfig.socialLinks.facebook,
      siteConfig.socialLinks.instagram,
      siteConfig.socialLinks.youtube,
      siteConfig.socialLinks.linkedin,
      siteConfig.socialLinks.twitter,
    ],
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function getBreadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getFaqJsonLd(
  faqs: ReadonlyArray<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
