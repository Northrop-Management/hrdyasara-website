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
  externalReadMoreUrl?: string | null;
  videoUrl?: string | null;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  articleSections?: string[];
  galleryImages?: {
    src: string;
    alt: string;
    orientation: "portrait" | "landscape";
  }[];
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
      externalReadMoreUrl: null,
      videoUrl: null,
      articleSections: [
        "After Sara’s departure in 2020, Hrdya Sara began a heartfelt plantation drive in her memory. In October 2022, we were fortunate to hold a formal plantation drive led by the Tree Man of India, Mr. Vishnu Lamba, President of Kalpavriksh Sansthan.",
        "This collaboration marked a significant milestone for us. Hrdya Sara was recognized for its plantation efforts at the organization’s annual event, and we gave our first media interview—sharing the impact of our work and our commitment to the environment in Sara’s honor.",
      ],
      image: "/resources/news-media/hrdyasara-plantation-media-interview.webp",
      imageAlt: "A Hrdya Sara Foundation representative speaking in an interview",
      imagePosition: "center 22%",
      galleryImages: [
        {
          src: "/resources/news-media/plantation-sapling.webp",
          alt: "A volunteer planting a sapling during the plantation drive",
          orientation: "portrait",
        },
        {
          src: "/resources/news-media/plantation-drive-community-gathering.webp",
          alt: "Community members gathered at the plantation drive",
          orientation: "landscape",
        },
      ],
    },
    {
      id: "vidyanjali-programme",
      category: "events",
      categoryLabel: "Event",
      date: "February 23, 2024",
      dateTime: "2024-02-23",
      title: "Vidyanjali Programme",
      description:
        "Hrdya Sara received the SCERT award for supporting MCD schools and out-of-school children in West Delhi through the Vidyanjali Programme.",
      article:
        "The Vidyanjali programme is a school volunteer management program by the Ministry of Education, Government of India, run by the State Council of Educational Research and Training (SCERT).",
      articleSections: [
        "The Vidyanjali programme is a school volunteer management program by the Ministry of Education, Government of India, run by the State Council of Educational Research and Training (SCERT). The program’s goals are to: improve the quality of school education; transform the education system; strengthen government and government-aided schools; and involve the community and private sector in schools. This initiative would connect schools with varied volunteers from the Indian Diaspora, namely, young professionals, retired teachers, retired government officials, retired professionals, NGOs, private sector and public sector companies, corporate institutions, and many others.",
        "Hrdya Sara was bestowed with the prestigious SCERT (State Council of Educational Research and Training) award for our dedicated contribution towards providing support to MCD schools for out-of-school children in West Delhi.",
        "On January 16, 2024, at the Islamic Centre, Lodhi Road, we were privileged to receive this esteemed accolade from distinguished personalities in the education sector. The applause from Mr. Ashok Kumar, Secretary (MoE), Mr. MP Singh, Dy Secretary MoE, Dr. Rita Sharma, Director, SCERT, and other esteemed dignitaries was truly overwhelming.",
        "The journey from nomination to being chosen among thousands of organisations by a panel of experts was a testament to our team’s relentless efforts and commitment. It is a moment of immense pride to see Hrdya Sara standing out for its impactful work in the realm of education.",
      ],
      externalReadMoreUrl:
        "https://www.youtube.com/shorts/W3FT5XxZCr8?si=frq0APtTDaZ_0abH",
      videoUrl:
        "https://www.youtube.com/shorts/W3FT5XxZCr8?si=frq0APtTDaZ_0abH",
      image: "/resources/news-media/vidyanjali-programme-scert-ceremony.webp",
      imageAlt: "A Vidyanjali Programme representative speaking at an event",
      galleryImages: [
        {
          src: "/resources/news-media/vidyanjali-educator-interview.webp",
          alt: "An educator speaking at a Vidyanjali Programme event",
          orientation: "landscape",
        },
        {
          src: "/resources/news-media/vidyanjali-school-classroom-visit.webp",
          alt: "Educators and students together during a school visit",
          orientation: "portrait",
        },
        {
          src: "/resources/news-media/vidyanjali-programme-award-recipient.webp",
          alt: "A Vidyanjali Programme representative holding an award",
          orientation: "portrait",
        },
        {
          src: "/resources/news-media/vidyanjali-school-water-station.webp",
          alt: "Educators and students beside a water station at school",
          orientation: "portrait",
        },
      ],
    },
  ] satisfies NewsMediaStory[],
  readMoreLabel: "Read More",
  emptyState:
    "There are no stories in this category yet. Please check back soon.",
};
