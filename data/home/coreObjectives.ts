
export type ObjectiveIcon =
  | "heart-pulse"
  | "apple"
  | "graduation-cap"
  | "leaf"
  | "hand-heart"
  | "palette"
  | "handshake"
  | "users";

export type Objective = {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ObjectiveIcon;
  color: "red" | "orange";
  href: string;
};

export const coreObjectivesData = {
  eyebrow: "FOUNDATION PILLARS",

  heading: {
    normal: "Our Core",
    highlighted: "Objectives",
  },

  description:
    "Our eight core objectives focus on improving lives through healthcare, education, nutrition, therapy, creativity, and community empowerment.",

  labels: {
    carousel: "Foundation core objectives carousel",
    previous: "Previous objectives",
    next: "Next objectives",
    slide: "Go to objectives slide",
    pillar: "PILLAR",
    learnMore: "Learn More",
  },

  objectives: [
    {
      id: "medical-support",
      number: "01",
      title: "Medical Support",
      description:
        "Offer essential medical support to special children, including the provision of medicines, vitamins, wheelchairs, and hygiene products to ensure their well-being.",
      icon: "heart-pulse",
      color: "red",
      href: "/about/our-objectives",
    },
    {
      id: "nutritional-support",
      number: "02",
      title: "Nutritional Support",
      description:
        "Supply nutritional supplements such as food and milk supplements to enhance the dietary intake and overall health of special children.",
      icon: "apple",
      color: "orange",
      href: "/about/our-objectives",
    },
    {
      id: "educational-support",
      number: "03",
      title: "Educational Support",
      description:
        "Promote academic excellence by awarding children who achieve outstanding performance in their studies, motivating them to strive for educational success.",
      icon: "graduation-cap",
      color: "red",
      href: "/about/our-objectives",
    },
    {
      id: "environmental-contribution",
      number: "04",
      title: "Environmental Contribution",
      description:
        "Plant trees in memory of loved ones in collaboration with the Municipal Corporation of Delhi (MCD), contributing to a greener environment.",
      icon: "leaf",
      color: "orange",
      href: "/about/our-objectives",
    },
    {
      id: "therapeutic-services",
      number: "05",
      title: "Therapeutic Services",
      description:
        "Provide a range of therapeutic services, including physiotherapy, speech therapy, augmentative and alternative communication (AAC) therapy, and occupational therapy to aid in the holistic development of special children. Implement music therapy programs by teaching music to special children and organizing performances to enhance their emotional and cognitive development.",
      icon: "hand-heart",
      color: "red",
      href: "/about/our-objectives",
    },
    {
      id: "artistic-development",
      number: "06",
      title: "Artistic Development",
      description:
        "Teach children the art of painting sarees and facilitate the sale of their creations, fostering creativity and providing a source of income.",
      icon: "palette",
      color: "orange",
      href: "/about/our-objectives",
    },
    {
      id: "corporate-social-responsibility",
      number: "07",
      title: "Corporate Social Responsibility (CSR)",
      description:
        "Collaborate closely with corporates and other organizations on CSR activities to support and enhance the foundation’s initiatives and reach.",
      icon: "handshake",
      color: "red",
      href: "/about/our-objectives",
    },
    {
      id: "self-help-groups",
      number: "08",
      title: "Self-Help Groups",
      description:
        "Form self-help groups for mothers of special children in the Delhi/NCR region to provide mutual support, share resources, and empower them to address common challenges.",
      icon: "users",
      color: "orange",
      href: "/initiatives/self-help-group",
    },
  ] satisfies Objective[],
} as const;
