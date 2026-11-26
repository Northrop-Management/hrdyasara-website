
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
      src: "/hero/IMG_1273.JPG",
      alt: "HrdyaSara Foundation community activity",
      caption: "Moments of Togetherness",
    },
    {
      id: 2,
      src: "/hero/IMG_1258.JPG",
      alt: "HrdyaSara self-help group event",
      caption: "Empowering Communities",
    },
    {
      id: 3,
      src: "/hero/IMG_1116 (1).JPG",
      alt: "Children celebrating at HrdyaSara",
      caption: "Celebrating Happiness",
    },
    {
      id: 4,
      src: "/hero/IMG_1231.JPG",
      alt: "Children participating in creative activities",
      caption: "Learning Through Creativity",
    },
    {
      id: 5,
      src: "/hero/Vibrant Indian Family Group Portrait (1).png",
      alt: "Foundation volunteers supporting children",
      caption: "Care and Compassion",
    },
    {
      id: 6,
      src: "/hero/Women’s Self Help Group Banner.png",
      alt: "HrdyaSara community celebration",
      caption: "Memories That Matter",
    },
  ] satisfies GalleryImage[],
};
