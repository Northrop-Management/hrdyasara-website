export type NewsMediaCategoryId = "interviews" | "events" | "press" | "stories";
export type NewsMediaFilter = "all" | NewsMediaCategoryId;

export type NewsMediaStory = {
  id: string;
  category: NewsMediaCategoryId;
  categoryLabel: string;
  date: string;
  dateTime: string;
  title: string;
  description: string;
  article: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
};

export const newsMediaData = {
  metadata: {
    title: "News & Media | HrdyaSara Foundation",
    description:
      "Updates, interviews, events, and stories reflecting HrdyaSara Foundation’s journey of impact.",
  },
  hero: {
    eyebrow: "OUR STORIES",
    heading: "News & Media",
    description:
      "Updates, interviews, events, and moments that reflect our journey of impact.",
  },
  categories: [
    { id: "all", label: "All" },
    { id: "interviews", label: "Interviews" },
    { id: "events", label: "Events" },
    { id: "press", label: "Press" },
    { id: "stories", label: "Stories" },
  ] satisfies { id: NewsMediaFilter; label: string }[],
  stories: [
    {
      id: "plantation-interview",
      category: "interviews",
      categoryLabel: "Interview",
      date: "September 10, 2020",
      dateTime: "2020-09-10",
      title: "Plantation Interview",
      description:
        "A conversation on our plantation initiative and its role in building a greener, healthier community.",
      article:
        "In this conversation, we reflect on how the plantation initiative encourages environmental awareness and brings people together around a greener, healthier community.",
      image: "/about/annual-day-2022-7.jpg",
      imageAlt: "A woman speaking at a community event",
      imagePosition: "center 22%",
    },
    {
      id: "vidyanjali-programme",
      category: "events",
      categoryLabel: "Event",
      date: "February 23, 2024",
      dateTime: "2024-02-23",
      title: "Vidyanjali Programme",
      description:
        "Highlights from the Vidyanjali Programme, focused on supporting and empowering students through education.",
      article:
        "The Vidyanjali Programme celebrates the role of education in creating opportunities for students and reflects our continued commitment to supporting every learner.",
      image: "/hero/Caring Teacher and Smiling Child.png",
      imageAlt: "A teacher sharing a warm moment with a student",
    },
  ] satisfies NewsMediaStory[],
  readMoreLabel: "Read More",
  emptyState:
    "There are no stories in this category yet. Please check back soon.",
};
