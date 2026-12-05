
export type InitiativeIcon = "users" | "masks";

export type Initiative = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: InitiativeIcon;
  href: string;
};

export const ourInitiativesData = {
  eyebrow: "OUR INITIATIVES",

  heading: {
    normal: "Our",
    highlighted: "Initiatives",
  },

  description:
    "Programs that nurture talent, inclusion, and independence.",

  imageFallback: "Initiative image coming soon",
  actionLabel: "Explore Initiative",

  initiatives: [
    {
      id: "pehchaan",
      title: "Pehchaan",
      description:
        "Nurturing creativity, recognizing talent, and encouraging individual potential.",
      image: "/initiatives/pehchaan/pehchaan-creative-arts-and-talent-illustration.webp",
      imageAlt: "Pehchaan initiative by HrdyaSara Foundation",
      icon: "users",
      href: "/initiatives/pehchaan",
    },
    /* RaSa temporarily hidden
    {
      id: "rasa",
      title: "RaSa",
      description:
        "Celebrating creativity and meaningful opportunities through the RaSa initiative.",
      image: "/initiatives/rasa/elegant-rasa-handcrafted-floral-portrait.webp",
      imageAlt: "RaSa initiative by HrdyaSara Foundation",
      icon: "masks",
      href: "https://rasa-sampoorna.vercel.app/",
    },
    */
    {
      id: "self-help-group",
      title: "Self-Help Group",
      description:
        "Empowering individuals through community support, skill development, and independence.",
      image: "/initiatives/self-help-group/saras-masala-womens-self-help-group-banner.webp",
      imageAlt: "Women participating in HrdyaSara self-help group",
      icon: "users",
      href: "/initiatives/self-help-group",
    },
  ] satisfies Initiative[],
};
