"use client";

import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Share2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const childrenImages = [
  {
    src: "/about/our-children/vicky-smiling-portrait.webp",
    alt: "Vicky in a portrait photograph",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/adhyaan-birthday-cake-celebration.webp",
    alt: "Adhyaan smiling at home beside a birthday cake",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/shreyan-keyboard-performance.webp",
    alt: "Shreyan performing at a keyboard",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/hrdyasara-community-member-sofa-portrait.webp",
    alt: "A HrdyaSara community member seated on a sofa",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/community-member-displaying-artwork.webp",
    alt: "A community member showing her artwork",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/hrdyasara-community-member-outdoors.webp",
    alt: "A HrdyaSara community member outdoors",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/child-learning-food-preparation.webp",
    alt: "A child learning to prepare food with support",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/hrdyasara-community-member-smiling-indoors.webp",
    alt: "A HrdyaSara community member smiling indoors",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/child-creative-table-activity.webp",
    alt: "A child seated at a table during an activity",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/hrdyasara-community-member-at-home.webp",
    alt: "A HrdyaSara community member resting at home",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/child-stage-performance-annual-day.webp",
    alt: "A child performing on stage at Annual Day",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/child-speaking-at-annual-day.webp",
    alt: "A child speaking at an Annual Day event",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/participant-speaking-on-stage-annual-day-2025-26.webp",
    alt: "A participant speaking on stage at Annual Day 2025–26",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/child-costume-performance-annual-day-2025-26.webp",
    alt: "A child performing in costume at Annual Day 2025–26",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/child-drawing-artwork-at-home.webp",
    alt: "A child drawing at home",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/child-portrait-in-garden.webp",
    alt: "A child standing in a garden",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/young-member-seated-in-auditorium.webp",
    alt: "A young community member seated in an auditorium",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/about/our-children/community-members-annual-day-stage-performance.webp",
    alt: "Community members performing at an Annual Day event",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
];

export default function OurChildrenGallery() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewerMessage, setViewerMessage] = useState("");
  const viewerRef = useRef<HTMLDivElement>(null);
  const isViewerOpen = activeImageIndex !== null;

  const closeViewer = () => {
    setActiveImageIndex(null);
    setIsZoomed(false);
    setViewerMessage("");
  };

  const moveImage = (direction: -1 | 1) => {
    setActiveImageIndex((currentIndex) =>
      currentIndex === null
        ? null
        : (currentIndex + direction + childrenImages.length) %
          childrenImages.length,
    );
    setIsZoomed(false);
    setViewerMessage("");
  };

  useEffect(() => {
    if (!isViewerOpen) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeViewer();
      } else if (event.key === "ArrowRight") {
        moveImage(1);
      } else if (event.key === "ArrowLeft") {
        moveImage(-1);
      } else if (event.key === "Tab") {
        const buttons =
          viewerRef.current?.querySelectorAll<HTMLButtonElement>(
            "button:not(:disabled)",
          );
        if (!buttons?.length) return;

        const firstButton = buttons[0];
        const lastButton = buttons[buttons.length - 1];
        if (
          event.shiftKey &&
          (document.activeElement === firstButton ||
            document.activeElement === viewerRef.current)
        ) {
          event.preventDefault();
          lastButton.focus();
        } else if (!event.shiftKey && document.activeElement === lastButton) {
          event.preventDefault();
          firstButton.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    viewerRef.current?.focus();
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isViewerOpen]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === viewerRef.current);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    try {
      if (document.fullscreenElement === viewer) {
        await document.exitFullscreen();
      } else {
        await viewer.requestFullscreen();
      }
      setViewerMessage("");
    } catch (error) {
      console.error("Unable to toggle fullscreen for the image viewer.", error);
      setViewerMessage("Fullscreen is unavailable in this browser.");
    }
  };

  const shareActiveImage = async () => {
    if (activeImageIndex === null) return;

    const imageUrl = new URL(
      childrenImages[activeImageIndex].src,
      window.location.origin,
    ).toString();

    try {
      if (navigator.share) {
        await navigator.share({ title: "Our Children", url: imageUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(imageUrl);
        setViewerMessage("Image link copied.");
      } else {
        setViewerMessage("Sharing is unavailable in this browser.");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      console.error("Unable to share the selected image.", error);
      setViewerMessage("Unable to share this image.");
    }
  };

  return (
    <section
      aria-labelledby="children-gallery-heading"
      className="bg-white px-4 pb-12 pt-5 sm:px-6 sm:pb-16"
    >
      <h2 id="children-gallery-heading" className="sr-only">
        Moments with our children
      </h2>
      <div className="mx-auto grid max-w-[1340px] grid-cols-2 auto-rows-[180px] gap-2 sm:grid-cols-6 sm:auto-rows-[220px] lg:grid-cols-12 lg:auto-rows-[300px]">
        {childrenImages.map((image, index) => (
          <figure
            key={image.src}
            className={`overflow-hidden rounded-[5px] bg-[#F5E9E2] ${image.layout}`}
          >
            <button
              type="button"
              aria-label={`Open image ${index + 1} of ${childrenImages.length}: ${image.alt}`}
              aria-haspopup="dialog"
              onClick={() => setActiveImageIndex(index)}
              className="group block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D23C4D]"
            >
              <span className="relative block h-full w-full overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </span>
            </button>
          </figure>
        ))}
      </div>

      {activeImageIndex !== null && (
        <div
          ref={viewerRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Image ${activeImageIndex + 1} of ${childrenImages.length}`}
          tabIndex={-1}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeViewer();
          }}
          className="fixed inset-0 z-[100] flex h-[100dvh] flex-col bg-black/90 text-white outline-none"
        >
          <div className="z-10 flex h-16 shrink-0 items-center justify-between bg-[#2A0B10] px-4 sm:px-6">
            <p className="text-sm font-medium">
              {activeImageIndex + 1} / {childrenImages.length}
            </p>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                onClick={() => setIsZoomed((zoomed) => !zoomed)}
                className="rounded p-2 text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                {isZoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
              </button>
              <button
                type="button"
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                onClick={toggleFullscreen}
                className="rounded p-2 text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                {isFullscreen ? (
                  <Minimize size={20} />
                ) : (
                  <Maximize size={20} />
                )}
              </button>
              <button
                type="button"
                aria-label="Share image"
                onClick={shareActiveImage}
                className="rounded p-2 text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                <Share2 size={20} />
              </button>
              <button
                type="button"
                aria-label="Close image viewer"
                onClick={closeViewer}
                className="rounded p-2 text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                <X size={21} />
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-12 py-5 sm:px-20">
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => moveImage(-1)}
              className="absolute left-2 z-10 rounded-full p-2 text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white sm:left-6"
            >
              <ChevronLeft size={32} />
            </button>

            <div className="relative h-full w-full max-w-6xl overflow-hidden">
              <Image
                src={childrenImages[activeImageIndex].src}
                alt={childrenImages[activeImageIndex].alt}
                fill
                loading="eager"
                sizes="100vw"
                className={`object-contain transition-transform duration-300 ${
                  isZoomed ? "scale-150" : ""
                }`}
              />
            </div>

            <button
              type="button"
              aria-label="Next image"
              onClick={() => moveImage(1)}
              className="absolute right-2 z-10 rounded-full p-2 text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white sm:right-6"
            >
              <ChevronRight size={32} />
            </button>
          </div>

          {viewerMessage && (
            <p
              role="status"
              className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded bg-black/70 px-4 py-2 text-sm"
            >
              {viewerMessage}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
