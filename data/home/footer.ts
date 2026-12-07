
export const getInvolvedData = {
  heading: "Get Involved",
  tagline: "Small Actions. Big Impact.",
  mobileDescription:
    "Join us through music, art, or compassion. Let's work together.",
  description:
    "We welcome you to join us in any capacity you can, whether it’s through music, art, or compassion. Explore our campaigns, and reach out to us. Let’s find a way to work together.",

  image: "/shared/footer/cheerful-girl-get-involved-campaign.webp",

  buttons: [
    {
      label: "Volunteer With Us",
      href: "/connect/volunteer-with-us",
      primary: true,
    },
    {
      label: "Work With Us",
      href: "/connect/work-with-us",
      primary: false,
    },
    {
      label: "Contact Us",
      href: "/connect/contact-us",
      primary: false,
    },
  ],
};

const bottomLinks: { label: string; href: string }[] = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms and Conditions",
    href: "/terms-and-conditions",
  },
];

export const footerData = {
  logo: "/shared/logo/hrdyasara-foundation-heart-logo.webp",

  description:
    "HrdyaSara Foundation is a non-profit dedicated to fostering inclusion, compassion, and opportunity for children and individuals with disabilities through care, education, therapy, and community support.",

  initiatives: [
    {
      label: "Self Help Group",
      href: "/initiatives/self-help-group",
    },
    {
      label: "Pehchaan",
      href: "/initiatives/pehchaan",
    },
    /* RaSa temporarily hidden
    {
      label: "RaSa",
      href: "https://rasa-sampoorna.vercel.app/",
    },
    */
    {
      label: "Annual Report 2022–23",
      href: "/resources/annual-reports/hrdyasara-annual-report-2022-23.pdf",
    },
    {
      label: "Annual Report 2023–24",
      href: "/resources/annual-reports/hrdyasara-annual-report-2023-24.pdf",
    },
  ],

  rasa: [
    /* RaSa & Shop links temporarily hidden
    {
      label: "Shop",
      href: "/initiatives/rasa/shop",
    },
    {
      label: "Privacy Policy RaSa",
      href: "/privacy-policy",
    },
    {
      label: "Refund & Exchange Policy Rasa",
      href: "/initiatives/rasa/refund-exchange-policy",
    },
    {
      label: "Shipping Policy",
      href: "/initiatives/rasa/shipping-policy",
    },
    {
      label: "Terms And Condition",
      href: "/terms-and-conditions",
    },
    */
  ] as { label: string; href: string }[],

  contact: {
    address:
      "130-B, Ashirvad Apartments, Gautam Nagar, New Delhi - 110049",
    phone: "+91 98732 04215",
    phoneHref: "tel:+919873204215",
    emails: [
      "jayashree@hrdyasara.org",
      "contact@hrdyasara.org",
      "rasacustomersupport@hrdyasarafoundation.org",
    ],
  },

  socialLinks: {
    facebook: "https://www.facebook.com/hrdyasarango",
    instagram: "https://www.instagram.com/hrdyasara/",
    youtube: "https://www.youtube.com/@hrdyasarafoundation",
    linkedin: "https://www.linkedin.com/in/hrdya-sara-foundation-aa4637207/",
    twitter: "https://x.com/hrdyasara",
  },

  bottomLinks,
};
