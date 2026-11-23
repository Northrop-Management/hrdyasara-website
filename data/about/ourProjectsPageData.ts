export type ProjectIcon =
  | "utensils"
  | "graduation-cap"
  | "hand-heart"
  | "ear"
  | "palette"
  | "sprout"
  | "heart-pulse";

export type Project = {
  id: string;
  title: string;
  description: string;
  pageDescription: string;
  image: string;
  imageAlt: string;
  icon: ProjectIcon;
  href: string;
};

export const ourProjectsPageData = {
  metadata: {
    title: "Our Projects | HrdyaSara Foundation",
    description:
      "Explore the projects bringing care, opportunity, inclusion, and support to children and families.",
  },
  hero: {
    eyebrow: "OUR WORK",
    heading: {
      normal: "Our",
      highlighted: "Projects",
    },
    description:
      "Meaningful initiatives that bring care, opportunity, and inclusion—creating lasting change in the lives of special children, their families, and our community.",
  },
  projects: [
    {
      id: "food-for-soul",
      title: "Food For Soul",
      description:
        "Nourishing lives through food, compassion, and community support, because every individual deserves care and dignity.",
      pageDescription:
        "Food For Soul is one thing that we did from the very first year of Sara's birth. However, after the registration of the HSF foundation, we increased our frequency of food distribution multifold. Fortunately, with the help of police and other local authorities, we were able to continue Food For Soul and successfully and routinely fed the needy despite the 2020 global COVID pandemic.",
      image: "/hero/Community Volunteers Preparing Meals Together.png",
      imageAlt: "Community volunteers preparing food for distribution",
      icon: "utensils",
      href: "/hero/Community Volunteers Preparing Meals Together.png",
    },
    {
      id: "awards-scholarships",
      title: "HSF Awards & Scholarships",
      description:
        "Recognizing potential and encouraging educational growth through opportunities, appreciation, and support.",
      pageDescription:
        "At the HrdyaSara Foundation, we believe that appreciation does more than bring a smile—it changes lives. That's why we provide Hrdya Sara Awards & Scholarships to recognize and reward academic excellence for special children and any deserving student, in collaboration with both formal and special schools. By acknowledging their efforts and resilience despite various challenges, these awards and cash prizes serve as tokens of encouragement, supporting their journey and inspiring them to achieve even more in the future.",
      image: "/hero/SARA J. GODWIN Award Trophy.png",
      imageAlt: "Sara J. Godwin award trophy",
      icon: "graduation-cap",
      href: "/hero/SARA J. GODWIN Award Trophy.png",
    },
    {
      id: "care-giving",
      title: "Care Giving",
      description:
        "Providing compassionate support to children and families while encouraging understanding, comfort, and emotional wellbeing.",
      pageDescription:
        "More often than not, care is more important than cure. Being at home with a person with special needs requires repeated counseling sessions, interactive support, and holistic mentorship to routinely energize both- the special child and the caregiver. This is why, HrdyaSara provides care, space, and support to both- the child and the family. We work to build an empathetic and individualized approach to routinely entertain and motivate their lives by adding fun and music to their everyday.",
      image: "/hero/Family Learning Together with Tablet.png",
      imageAlt: "Caregiver supporting a child during a learning activity",
      icon: "hand-heart",
      href: "/hero/Family Learning Together with Tablet.png",
    },
    {
      id: "hearing-voiceless",
      title: "Hearing the Voiceless",
      description:
        "Creating space for unheard voices, encouraging expression, inclusion, and equal opportunities for every individual.",
      pageDescription:
        "In partnership with local authorities, we’ve installed water tanks for stray dogs, cats, monkeys, cows, and birds in Vrindavan, and we’re expanding this effort to Delhi and beyond. We also work closely with various animal welfare organisations to ensure these animals receive the essentials—food, water, and care. This initiative is more than just service; it’s a community-driven effort to extend compassion and support to the animals that often go unnoticed.",
      image: "/hero/Gentle Cow Portrait by the Gate.png",
      imageAlt: "A gentle cow standing by a gate",
      icon: "ear",
      href: "/hero/Gentle Cow Portrait by the Gate.png",
    },
    {
      id: "music-arts",
      title: "Music & Arts Therapy",
      description:
        "Using creativity, music, and artistic expression to build confidence, encourage communication, and support emotional wellbeing.",
      pageDescription:
        "When nothing makes sense, music does. Music engages, eases, and therapizes. ​HrdyaSara provides opportunities and platforms for children with disabilities to perform and exhibit their talent to the world. And while we do that, these sessions do their own magic and therapize the child in the process.",
      image: "/hero/Young Artist Painting Floral Cloth.png",
      imageAlt: "A young artist painting a colorful design",
      icon: "palette",
      href: "/hero/Young Artist Painting Floral Cloth.png",
    },
    {
      id: "hsf-nurture-hope",
      title: "HSF Nurture Hope",
      description:
        "Nurturing hope through compassionate care, meaningful opportunities, and support for children and their families.",
      pageDescription:
        "In collaboration with SDMC's horticulture department, we planted trees in Sara's name, with a certificate attached to the fencing. Inspired by Sara, we’re committed to planting trees across all 56 SDMC parks. At HrdyaSara, we believe that where plants bloom, hope grows. Partnering with various organisations, we’ve made tree planting and caring for birds and animals a bimonthly activity for our special children and their families, fostering a deeper connection to nature and our earth.",
      image: "/hero/Community Foundation Gathering in the Garden.png",
      imageAlt: "HrdyaSara community members gathered outdoors",
      icon: "sprout",
      href: "/hero/Community Foundation Gathering in the Garden.png",
    },
    {
      id: "wellbeing",
      title: "Wellbeing",
      description:
        "Encouraging physical, mental, and emotional wellbeing through supportive activities and community connections.",
      pageDescription:
        "Be it health, education, or economic support, we sponsor. HrdyaSara is dedicated to providing all forms of support to special children and their families, including nutritional, medical, and educational needs.",
      image: "/hero/Four People in a Supply-Filled Room.png",
      imageAlt: "Community members supporting one another",
      icon: "heart-pulse",
      href: "/hero/Four People in a Supply-Filled Room.png",
    },
  ] satisfies Project[],
  closing: {
    heading: "Support Our Projects",
    description:
      "Be part of meaningful change. Help us continue our work for children, families, and our community.",
    buttonLabel: "Support Now",
    href: "/connect/contact-us",
  },
};
