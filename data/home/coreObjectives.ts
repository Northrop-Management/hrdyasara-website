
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
    "Our six core objectives focus on improving lives through healthcare, education, nutrition, therapy, and creativity.",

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
  id: "therapeutic-services",
  number: "01",
  title: "Integrated Therapeutic Care",
  description:
    "Provide physiotherapy, speech therapy, AAC, occupational therapy, and music therapy to support physical, cognitive, and emotional development while promoting independence and overall well-being.",
  icon: "hand-heart",
  color: "red",
  href: "/about/our-objectives",
},
{
  id: "educational-support",
  number: "02",
  title: "Inclusive Education",
  description:
    "Create inclusive learning opportunities, recognize academic achievements, and nurture individual abilities, empowering every child to grow, learn, and reach their full potential regardless of circumstances.",
  icon: "graduation-cap",
  color: "orange",
  href: "/about/our-objectives",
},
{
  id: "emotional-nurturing",
  number: "03",
  title: "Emotional Nurturing",
  description:
    "Create a safe and compassionate environment where children feel valued, understood, and emotionally secure through empathy, patience, meaningful connections, and continuous support.",
 icon: "hand-heart",
  color: "red",
  href: "/about/our-objectives",
},
{
  id: "artistic-development",
  number: "04",
  title: "Creative Expression",
  description:
    "Encourage artistic expression through art, music, and fabric painting, helping individuals discover their talents, build confidence, and explore opportunities for financial empowerment.",
  icon: "palette",
  color: "orange",
  href: "/about/our-objectives",
},
{
  id: "community-inclusion",
  number: "05",
  title: "Family & Community Inclusion",
  description:
    "Build a continuous support system for children and families while promoting meaningful connections, community participation, equal opportunities, dignity, and long-term social inclusion.",
  icon: "users",
  color: "red",
  href: "/about/our-objectives",
},
{
  id: "medical-support",
  number: "06",
  title: "Medical Support",
  description:
    "Provide essential medicines, vitamins, wheelchairs, assistive devices, and hygiene products to support children's health, improve physical comfort, and ensure dignity through consistent care.",
  icon: "heart-pulse",
  color: "orange",
  href: "/about/our-objectives",
},

{
  id: "environmental-contribution",
  number: "07",
  title: "Environmental Contribution",
  description:
    "Honor the memories of loved ones through tree plantation initiatives in collaboration with the Municipal Corporation of Delhi, promoting environmental responsibility and a greener future.",
  icon: "leaf",
  color: "orange",
  href: "/about/our-objectives",
},
  ] satisfies Objective[],
} as const;
