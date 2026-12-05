export type HeroSlide = {
  id: string;
  src: string;
  alt: string;
  badge: string;
  caption: string;
  width: number;
  height: number;
};

// Update these values to change homepage hero and About content.
export const homepageContent = {
  hero: {
    eyebrow: "Every Child Deserves Hope & Dignity",
    heading: {
      before: "Every Child Deserves to Grow with",
      highlight: "Pride, Hope & Dignity.",
    },
    description:
      "HrdyaSara Foundation brings inclusive developmental care, creative expression, and community support to children and families — helping every individual thrive with confidence.",
    actions: {
      donate: {
        label: "Donate Today",
        href: "/donate",
      },
      explore: {
        label: "Explore Initiatives",
        href: "/initiatives/pehchaan",
      },
    },
    slides: [
      {
        id: "annual-day-2025-26-honoured-guests-awards",
        src: "/home/hero/annual-day-2025-26-honoured-guests-awards.webp",
        alt: "HrdyaSara Foundation Annual Day Celebration 2025–26 hero banner showcasing our honoured guests receiving plaques of honour from Founder Jayashree S. Godwin",
        badge: "Annual Day 2025–26",
        caption:
          "Honouring our esteemed guests and champions of inclusion at HrdyaSara Annual Day Celebration 2025–26.",
        width: 1920,
        height: 1080,
      },
      {
        id: "annual-day-2025-26-speakers-panel",
        src: "/home/hero/annual-day-2025-26-speakers-panel.webp",
        alt: "Speakers addressing the audience from the podium during HrdyaSara Foundation Annual Day 2025–26",
        badge: "Voices of Inclusion",
        caption:
          "Inspiring educators, advocates, and community leaders uniting to build an inclusive future.",
        width: 1600,
        height: 900,
      },
      {
        id: "annual-day-2025-26-community-celebration-collage",
        src: "/home/hero/annual-day-2025-26-community-celebration-collage.webp",
        alt: "Founder Jayashree S. Godwin with RaSa saree showcase participants, women's community members, and award honourees at Annual Day 2025–26",
        badge: "Celebration & Empowerment",
        caption:
          "Showcasing artistry, women's empowerment, and shared moments of pride at HrdyaSara Annual Day 2025–26.",
        width: 1672,
        height: 941,
      },
    ] satisfies HeroSlide[],
    autoplayIntervalMs: 3000,
    labels: {
      carousel: "HrdyaSara Foundation highlights carousel",
      previous: "Previous highlight slide",
      next: "Next highlight slide",
      goToSlide: "Go to slide",
    },
  },
  about: {
    eyebrow: "About HrdyaSara",
    heading: "Who We Are",
    tagline: "Understanding beyond what we can see.",
    paragraphs: [
      "Established in 2019, Hrdya Sara's Foundation (HSF) is a not-for-profit organization rooted in compassion, understanding, and lived experience.",

      "We believe disability support goes beyond clinical care. Every individual deserves emotional security, meaningful human connections, opportunities for creative expression, and a sense of belonging.",

      "At Hrdya Sara, we are committed to creating a supportive and inclusive environment where children and individuals with disabilities can grow, express themselves, and live with dignity.Through consistency, patience, and compassionate care, we strive to create meaningful and lasting change.",
    ],
    action: {
      label: "Discover Our Story",
      href: "/about/hrdyasara",
    },
    imageGrid: {
      images: [
        {
          src: "/home/who-we-are/hrdyasara-children-and-families-portrait.webp",
          alt: "Children participating in community activities",
        },
        {
          src: "/home/who-we-are/children-learning-together-at-hrdyasara.webp",
          alt: "Children learning together",
        },
        {
          src: "/home/who-we-are/hrdyasara-foundation-community-group-portrait.webp",
          alt: "Children receiving care and support",
        },
      ],
      highlight: {
        title: "Care & Inclusion",
        description: "Creating a more compassionate community",
      },
    },
    impactCounters: [
      {
        label: "Years of Service",
        value: 6,
        suffix: "+",
      },
      {
        label: "Lives Touchedd",
        value: 200000,
        suffix: "+",
      },
      {
        label: "Successful Programs",
        value: 1652,
        suffix: "",
      },
    ],
    counterFallback: "—",
  },
} as const;
