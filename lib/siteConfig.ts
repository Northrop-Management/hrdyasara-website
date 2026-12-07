const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://hrdyasarafoundation.org";

export const siteConfig = {
  name: "HrdyaSara Foundation",
  shortName: "HrdyaSara",
  alternateNames: ["Hrdya Sara Foundation", "HrdyaSara", "HSF"],
  url: SITE_URL,
  foundingYear: "2019",
  registrationNumber: "ACTH30671E20219",
  description:
    "HrdyaSara Foundation is a non-profit organization founded in 2019 supporting special children, individuals with disabilities, and women through holistic care, nutrition, educational scholarships, music and arts therapy, and community initiatives.",
  defaultOgImage: "/shared/logo/hrdyasara-foundation-heart-logo.webp",
  contact: {
    streetAddress: "130-B, Ashirvad Apartments, Gautam Nagar",
    city: "New Delhi",
    region: "Delhi",
    postalCode: "110049",
    country: "IN",
    fullAddress: "130-B, Ashirvad Apartments, Gautam Nagar, New Delhi - 110049",
    phone: "+91 98732 04215",
    phoneHref: "tel:+919873204215",
    primaryEmail: "contact@hrdyasara.org",
    emails: [
      "jayashree@hrdyasara.org",
      "contact@hrdyasara.org",
      "rasacustomersupport@hrdyasarafoundation.org",
    ],
    mapHref:
      "https://www.google.com/maps/search/?api=1&query=130-B%2C+Ashirvad+Apartments%2C+Gautam+Nagar%2C+New+Delhi+110049",
  },
  socialLinks: {
    facebook: "https://www.facebook.com/hrdyasarango",
    instagram: "https://www.instagram.com/hrdyasara/",
    youtube: "https://www.youtube.com/@hrdyasarafoundation",
    linkedin: "https://www.linkedin.com/in/hrdya-sara-foundation-aa4637207/",
    twitter: "https://x.com/hrdyasara",
  },
} as const;
