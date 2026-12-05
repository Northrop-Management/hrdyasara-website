
export type GalleryImage = {
  id: number;
  src: string;
  alt: string;
  caption: string;
};

export const galleryData = {
  heading: "Gallery",

  description: "Moments of love, care, and togetherness.",

  labels: {
    carousel: "HrdyaSara photo gallery",
    imageFallback: "Image coming soon",
    openImage: "Open {caption} in full screen",
    previousImage: "Previous gallery image",
    nextImage: "Next gallery image",
    goToImage: "Go to gallery image {index}",
    lightbox: {
      dialog: "Gallery image viewer",
      close: "Close gallery",
      previous: "Previous image",
      next: "Next image",
      imageFallback: "Image coming soon",
      counterSeparator: " / ",
    },
  },

  images: [
    {
      id: 1,
      src: "/home/gallery/hrdyasara-community-moments-of-togetherness.webp",
      alt: "HrdyaSara Foundation community activity",
      caption: "Moments of Togetherness",
    },
    {
      id: 2,
      src: "/home/gallery/self-help-group-empowering-communities.webp",
      alt: "HrdyaSara self-help group event",
      caption: "Empowering Communities",
    },
    {
      id: 3,
      src: "/home/gallery/children-celebrating-happiness-at-hrdyasara.webp",
      alt: "Children celebrating at HrdyaSara",
      caption: "Celebrating Happiness",
    },
    {
      id: 4,
      src: "/home/gallery/children-learning-through-creativity.webp",
      alt: "Children participating in creative activities",
      caption: "Learning Through Creativity",
    },
    {
      id: 5,
      src: "/home/who-we-are/hrdyasara-children-and-families-portrait.webp",
      alt: "Foundation volunteers supporting children",
      caption: "Care and Compassion",
    },
    {
      id: 6,
      src: "/initiatives/self-help-group/saras-masala-womens-self-help-group-banner.webp",
      alt: "HrdyaSara community celebration",
      caption: "Memories That Matter",
    },
  ] satisfies GalleryImage[],
};
