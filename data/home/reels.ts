export type HomeReelItem = {
  id: string;
  title: string;
  category: string;
  duration: string;
  videoSrc: string;
  posterSrc: string;
  posterAlt: string;
};

export const homeReelsData = {
  eyebrow: "MOMENTS IN MOTION",
  heading: {
    normal: "Stories in",
    highlighted: "Motion",
  },
  description:
    "Moments of joy, artistry, and celebration from our stage",
  reels: [
    {
      id: "group-dance-performance",
      title: "Joyful Group Dance Performance",
      category: "Annual Day 2025–26",
      duration: "0:35",
      videoSrc: "/home/videos/annual-day-2025-26-group-dance-performance.mp4",
      posterSrc:
        "/home/videos/posters/annual-day-2025-26-group-dance-performance.webp",
      posterAlt:
        "Performers in yellow outfits dancing together on stage at HrdyaSara Annual Day 2025–26",
    },
    {
      id: "solo-classical-dance",
      title: "Young Dancer Solo Performance",
      category: "Dance Showcase",
      duration: "1:05",
      videoSrc: "/home/videos/annual-day-2025-26-solo-classical-dance.mp4",
      posterSrc:
        "/home/videos/posters/annual-day-2025-26-solo-classical-dance.webp",
      posterAlt:
        "Young dancer in traditional yellow attire performing solo on stage at Annual Day 2025–26",
    },
    {
      id: "rasa-handpainted-saree-ramp-walk",
      title: "RaSa Hand-Painted Saree Showcase",
      category: "RaSa Craft",
      duration: "2:12",
      videoSrc:
        "/home/videos/annual-day-2025-26-rasa-handpainted-saree-ramp-walk.mp4",
      posterSrc:
        "/home/videos/posters/annual-day-2025-26-rasa-handpainted-saree-ramp-walk.webp",
      posterAlt:
        "Models presenting hand-painted RaSa sarees on stage at HrdyaSara Annual Day 2025–26",
    },
    {
      id: "rasa-saree-stage-walk",
      title: "RaSa Traditional Saree Walk",
      category: "RaSa Craft",
      duration: "0:36",
      videoSrc: "/home/videos/annual-day-2025-26-rasa-saree-stage-walk.mp4",
      posterSrc:
        "/home/videos/posters/annual-day-2025-26-rasa-saree-stage-walk.webp",
      posterAlt:
        "Participants walking the stage in vibrant handloom sarees during Annual Day 2025–26",
    },
    {
      id: "solo-vocal-recital",
      title: "Inspiring Stage Recital",
      category: "Pehchaan Talent",
      duration: "0:56",
      videoSrc: "/home/videos/annual-day-2025-26-solo-vocal-recital.mp4",
      posterSrc:
        "/home/videos/posters/annual-day-2025-26-solo-vocal-recital.webp",
      posterAlt:
        "Young performer speaking and reciting at the microphone on stage at Annual Day 2025–26",
    },
    {
      id: "stage-storytelling-performance",
      title: "Heartfelt Solo Stage Moment",
      category: "Pehchaan Talent",
      duration: "1:46",
      videoSrc:
        "/home/videos/annual-day-2025-26-stage-storytelling-performance.mp4",
      posterSrc:
        "/home/videos/posters/annual-day-2025-26-stage-storytelling-performance.webp",
      posterAlt:
        "Performer smiling warmly while presenting on stage at HrdyaSara Annual Day 2025–26",
    },
    {
      id: "live-singing-performance",
      title: "Soulful Live Singing on Stage",
      category: "Music & Voice",
      duration: "2:53",
      videoSrc: "/home/videos/annual-day-2025-26-live-singing-performance.mp4",
      posterSrc:
        "/home/videos/posters/annual-day-2025-26-live-singing-performance.webp",
      posterAlt:
        "Vocalist delivering a live singing performance at the microphone on stage",
    },
    {
      id: "live-percussion-band-finale",
      title: "Live Drum Circle & Band Finale",
      category: "Grand Finale",
      duration: "1:20",
      videoSrc:
        "/home/videos/annual-day-2025-26-live-percussion-band-finale.mp4",
      posterSrc:
        "/home/videos/posters/annual-day-2025-26-live-percussion-band-finale.webp",
      posterAlt:
        "Musicians and community members performing a live percussion finale on stage",
    },
  ] satisfies HomeReelItem[],
  labels: {
    region: "HrdyaSara Foundation video reels showcase",
    pauseMarquee: "Pause scrolling reels",
    resumeMarquee: "Resume scrolling reels",
    scrollPrevious: "Scroll reels left",
    scrollNext: "Scroll reels right",
    openReel: "Watch reel in full screen with controls",
    mutePreview: "Mute preview video",
    unmutePreview: "Unmute preview video",
    enterFullscreen: "Enter browser fullscreen",
    closePlayer: "Close video player",
    previousReel: "Previous reel",
    nextReel: "Next reel",
  },
} as const;
