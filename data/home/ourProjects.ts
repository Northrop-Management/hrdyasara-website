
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
  image: string;
  imageAlt: string;
  icon: ProjectIcon;
  href: string;
};

export const ourProjectsData = {
  eyebrow: "WHAT WE DO",

  heading: {
    normal: "Our",
    highlighted: "Projects",
  },

  description:
    "A range of meaningful initiatives creating inclusion, care, and opportunity.",

  labels: {
    carousel: "HrdyaSara foundation projects",
    previous: "Previous project",
    next: "Next project",
    goToProject: "Go to",
    action: "Explore Project",
  },

  projects: [
    {
      id: "care-giving",
      title: "Care Giving",
      description:
        "Providing compassionate support to children and families while encouraging understanding, comfort, and emotional wellbeing.",
      image: "/about/our-projects/family-counseling-and-inclusive-learning.webp",
      imageAlt: "Caregiver supporting a child during a learning activity",
      icon: "hand-heart",
      href: "/about/our-projects",
    },
    {
      id: "food-for-soul",
      title: "Food For Soul",
      description:
        "Nourishing lives through food, compassion, and community support, because every individual deserves care and dignity.",
      image: "/about/our-projects/food-for-soul-volunteers-preparing-meals.webp",
      imageAlt: "Community volunteers preparing food for distribution",
      icon: "utensils",
      href: "/about/our-projects",
    },
    {
      id: "music-arts",
      title: "Music & Arts Therapy",
      description:
        "Using creativity, music, and artistic expression to build confidence, encourage communication, and support emotional wellbeing.",
      image: "/about/our-projects/young-artist-painting-floral-fabric.webp",
      imageAlt: "A young artist painting a colorful design",
      icon: "palette",
      href: "/about/our-projects",
    },
    {
      id: "wellbeing",
      title: "Wellbeing",
      description:
        "Encouraging physical, mental, and emotional wellbeing through supportive activities and community connections.",
      image: "/about/our-projects/community-nutrition-and-supply-sponsorship.webp",
      imageAlt: "Community members supporting one another",
      icon: "heart-pulse",
      href: "/about/our-projects",
    },
     {
      id: "hearing-voiceless",
      title: "Hearing the Voiceless",
      description:
        "Creating space for unheard voices, encouraging expression, inclusion, and equal opportunities for every individual.",
      image: "/about/our-projects/animal-care-and-water-tanks-initiative.webp",
      imageAlt: "A gentle cow standing by a gate",
      icon: "ear",
      href: "/about/our-projects",
    },
    {
      id: "awards-scholarships",
      title: "HSF Awards & Scholarships",
      description:
        "Recognizing potential and encouraging educational growth through opportunities, appreciation, and support.",
      image: "/about/our-projects/sara-j-godwin-memorial-award-trophy.webp",
      imageAlt: "Sara J. Godwin award trophy",
      icon: "graduation-cap",
      href: "/about/our-projects",
    },
    
    {
      id: "hsf-nurture-hope",
      title: "HSF Nurture Hope",
      description:
        "Nurturing hope through compassionate care, meaningful opportunities, and support for children and their families.",
      image: "/about/our-projects/sara-memorial-tree-plantation-gathering.webp",
      imageAlt: "HrdyaSara community members gathered outdoors",
      icon: "sprout",
      href: "/about/our-projects",
    },
    
  ] satisfies Project[],
};
