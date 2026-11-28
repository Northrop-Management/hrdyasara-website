// Update these values to change homepage hero and About content.
export const homepageContent = {
  hero: {
    eyebrow: "Every Child Deserves Hope & Dignity",
    heading: {
      before: "Every Child Deserves to Grow with",
      highlight: "Pride, Hope & Dignity.",
    },
    description:
      "HrdyaSara Foundation brings inclusive developmental care, mindful learning, and essential support to children and families across underserved communities — helping every child reach their fullest potential.",
    actions: {
      donate: {
        label: "Donate Today",
        href: "/connect/contact-us",
      },
      explore: {
        label: "Explore Initiatives",
        href: "/initiatives/pehchan",
      },
    },
    image: {
      src: "/hero/IMG_0924 (1).JPG",
      alt: "Children participating in learning and community activities",
    },
    quote: {
      text: "Every child deserves the opportunity to learn, grow and thrive.",
      attribution: "HrdyaSara Foundation",
    },
    infoCards: [
      {
        title: "Disabilities are not always visible",
        description:
          "Every child deserves understanding, inclusive care and opportunities to grow with confidence.",
        image: "/hero/ChatGPT Image Nov 26, 2026, 04_25_57 PM-1.png",
        alt: "Child participating in an inclusive learning activity",
      },
      {
        title: "Early Intervention is important",
        description:
          "Timely developmental support can help children and families overcome challenges and build a stronger future.",
        image: "/hero/ChatGPT Image Nov 26, 2026, 04_25_58 PM-2.png",
        alt: "Child receiving early learning and developmental support",
      },
    ],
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
          src: "/hero/Vibrant Indian Family Group Portrait (1).png",
          alt: "Children participating in community activities",
        },
        {
          src: "/hero/IMG_1257.JPG",
          alt: "Children learning together",
        },
        {
          src: "/hero/Hrdya Sara’s Foundation Group Portrait.png",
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
