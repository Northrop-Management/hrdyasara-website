export type GalleryCategoryId =
  | "godwin-family"
  | "children"
  | "rasa"
  | "self-help-group"
  | "annual-day-2022"
  | "annual-day-2023"
  | "annual-day-2025-26";

export type GalleryCategoryIcon =
  | "family"
  | "children"
  | "rasa"
  | "self-help-group"
  | "annual-day";

export type GalleryTileLayout = "wide" | "square" | "portrait";

export type GalleryPhoto = {
  id: string;
  category: GalleryCategoryId;
  image: string;
  imageAlt: string;
  layout: GalleryTileLayout;
  presentation?: "logo";
};

export const galleryData = {
  metadata: {
    title: "Gallery | HrdyaSara Foundation",
    description:
      "A glimpse into HrdyaSara Foundation’s journey of care, creativity, and inclusion.",
  },
  hero: {
    eyebrow: "OUR MOMENTS",
    heading: "Gallery",
    description:
      "A glimpse into our journey of care, creativity, and inclusion.",
    backgroundImage: "/initiatives/rasa-hero-background.png",
    backgroundImageAlt: "",
  },
  categories: [
    { id: "godwin-family", label: "Godwin Family", icon: "family" },
    { id: "children", label: "Children", icon: "children" },
    { id: "rasa", label: "Rasa", icon: "rasa" },
    { id: "self-help-group", label: "Self Help Group", icon: "self-help-group" },
    { id: "annual-day-2022", label: "Annual Day 2022", icon: "annual-day" },
    { id: "annual-day-2023", label: "Annual Day 2023", icon: "annual-day" },
    { id: "annual-day-2025-26", label: "Annual Day 2025–26", icon: "annual-day" },
  ] satisfies {
    id: GalleryCategoryId;
    label: string;
    icon: GalleryCategoryIcon;
  }[],
  photos: [
    {
      id: "foundation-logo",
      category: "godwin-family",
      image: "/logo/HRDYA SARA Heart Logo.png",
      imageAlt: "HrdyaSara Foundation logo",
      layout: "wide",
      presentation: "logo",
    },
    {
      id: "family-outdoors",
      category: "godwin-family",
      image: "/about/ChatGPT Image Nov 21, 2026, 04_30_23 PM-1.png",
      imageAlt: "A family spending time together outdoors",
      layout: "wide",
    },
    {
      id: "family-at-home",
      category: "godwin-family",
      image: "/about/ChatGPT Image Nov 21, 2026, 04_30_25 PM-2.png",
      imageAlt: "Parents sharing a warm moment with their children",
      layout: "square",
    },
    {
      id: "grandmother-and-child",
      category: "godwin-family",
      image: "/about/story-images-5-enhanced.png",
      imageAlt: "A grandmother holding a young child",
      layout: "portrait",
    },
    {
      id: "family-celebration",
      category: "godwin-family",
      image: "/about/ChatGPT Image Nov 21, 2026, 03_31_28 PM-5.png",
      imageAlt: "A family gathered to celebrate a child",
      layout: "wide",
    },
    {
      id: "newborn-family",
      category: "godwin-family",
      image: "/about/ChatGPT Image Nov 21, 2026, 03_31_29 PM-6.png",
      imageAlt: "Parents welcoming their newborn",
      layout: "square",
    },
    {
      id: "child-portrait",
      category: "godwin-family",
      image: "/about/story-images-6-enhanced.png",
      imageAlt: "A young child resting on a pillow",
      layout: "portrait",
    },
    {
      id: "family-together",
      category: "godwin-family",
      image: "/about/story-images-14-1-enhanced.png",
      imageAlt: "A family gathered together with their child",
      layout: "wide",
    },
    {
      id: "inclusive-art-workshop",
      category: "children",
      image: "/hero/Inclusive Art Workshop Joy.png",
      imageAlt: "Children creating artwork together at a workshop",
      layout: "wide",
    },
    {
      id: "child-smiling",
      category: "children",
      image: "/about/story-images-15-enhanced.png",
      imageAlt: "A child smiling during a joyful moment",
      layout: "portrait",
    },
    {
      id: "teacher-and-student",
      category: "children",
      image: "/hero/Caring Teacher and Smiling Child.png",
      imageAlt: "A teacher sharing a warm moment with a student",
      layout: "square",
    },
    {
      id: "rasa-handprint-art",
      category: "rasa",
      image: "/about/ChatGPT Image Nov 21, 2026, 03_31_24 PM-2.png",
      imageAlt: "A colorful handprint artwork made by a young artist",
      layout: "square",
    },
    {
      id: "rasa-fabric-art",
      category: "rasa",
      image: "/hero/Young Artist Painting Floral Cloth.png",
      imageAlt: "An artist painting a colorful design on fabric",
      layout: "wide",
    },
    {
      id: "self-help-group-banner",
      category: "self-help-group",
      image: "/hero/Women’s Self Help Group Banner.png",
      imageAlt: "Sara’s Masala Women’s Self Help Group",
      layout: "wide",
    },
    {
      id: "community-meal",
      category: "self-help-group",
      image: "/hero/Community Volunteers Preparing Meals Together.png",
      imageAlt: "Community volunteers preparing meals together",
      layout: "square",
    },
    {
      id: "annual-day-2022",
      category: "annual-day-2022",
      image: "/about/annual-day-2022-7.jpg",
      imageAlt: "A speaker addressing the audience at an annual day event",
      layout: "portrait",
    },
    {
      id: "annual-day-2023",
      category: "annual-day-2023",
      image: "/hero/Celebratory Certificate Presentation on Stage.png",
      imageAlt: "A child being celebrated on stage at a foundation event",
      layout: "wide",
    },
    {
      id: "annual-day-2023-participant",
      category: "annual-day-2023",
      image: "/initiatives/annual-day-1.png",
      imageAlt: "A young participant at a foundation celebration",
      layout: "square",
    },
    {
      id: "annual-day-2025-26-01",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-01.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 01",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-02",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-02.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 02",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-03",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-03.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 03",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-04",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-04.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 04",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-05",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-05.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 05",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-06",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-06.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 06",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-07",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-07.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 07",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-08",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-08.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 08",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-09",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-09.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 09",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-10",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-10.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 10",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-11",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-11.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 11",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-12",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-12.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 12",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-13",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-13.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 13",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-14",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-14.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 14",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-15",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-15.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 15",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-16",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-16.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 16",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-17",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-17.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 17",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-18",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-18.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 18",
      layout: "portrait",
    },
    {
      id: "annual-day-2025-26-19",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-19.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 19",
      layout: "portrait",
    },
    {
      id: "annual-day-2025-26-20",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-20.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 20",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-21",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-21.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 21",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-22",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-22.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 22",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-23",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-23.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 23",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-24",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-24.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 24",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-25",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-25.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 25",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-26",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-26.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 26",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-27",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-27.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 27",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-28",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-28.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 28",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-29",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-29.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 29",
      layout: "wide",
    },
    {
      id: "annual-day-2025-26-30",
      category: "annual-day-2025-26",
      image: "/resources/gallery/annual-day-2025-26/annual-day-2025-26-30.webp",
      imageAlt: "HrdyaSara Foundation Annual Day 2025-26, photo 30",
      layout: "wide",
    },
  ] satisfies GalleryPhoto[],
  emptyState: "There are no photos in this album yet.",
};
