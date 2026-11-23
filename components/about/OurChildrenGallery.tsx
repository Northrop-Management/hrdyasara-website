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
    src: "/hero/Vibrant Indian Family Group Portrait (1).png",
    alt: "Children and families from the HrdyaSara community together",
    layout: "col-span-2 sm:col-span-3 lg:col-span-4",
  },
  {
    src: "/hero/Inclusive Art Workshop Joy.png",
    alt: "Children enjoying an inclusive art activity together",
    layout: "col-span-1 sm:col-span-3 lg:col-span-3",
  },
  {
    src: "/hero/Caring Teacher and Smiling Child.png",
    alt: "A teacher sharing a happy moment with a child",
    layout: "col-span-1 sm:col-span-2 lg:col-span-2",
  },
  {
    src: "/about/ChatGPT Image Nov 21, 2026, 03_31_22 PM-1.png",
    alt: "Two children smiling during their activities",
    layout: "col-span-2 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/hero/Focused Builder at Play.png",
    alt: "A child concentrating on a building activity",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/hero/Family Learning Together with Tablet.png",
    alt: "A child learning alongside a caregiver",
    layout: "col-span-1 sm:col-span-3 lg:col-span-2",
  },
  {
    src: "/hero/Joyful Family Art Activity.png",
    alt: "Children and caregivers creating art together",
    layout: "col-span-2 sm:col-span-3 lg:col-span-3",
  },
  {
    src: "/hero/Hopeful Smile Against Colorful Stripes.png",
    alt: "A child smiling against a colorful background",
    layout: "col-span-1 sm:col-span-2 lg:col-span-2",
  },
  {
    src: "/hero/Celebratory Certificate Presentation on Stage.png",
    alt: "A child celebrating an achievement on stage",
    layout: "col-span-1 sm:col-span-2 lg:col-span-2",
  },
  {
    src: "/hero/Young Artist Painting Floral Cloth.png",
    alt: "A young artist painting a colorful design",
    layout: "col-span-2 sm:col-span-2 lg:col-span-6",
  },
  {
    src: "/hero/Joyful Mother-Daughter Laughter.png",
    alt: "A mother sharing a joyful moment with her daughter",
    layout: "col-span-1 sm:col-span-2 lg:col-span-3",
  },
  {
    src: "/hero/Community Foundation Gathering in the Garden.png",
    alt: "Children and supporters at a HrdyaSara community gathering",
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
      className="bg-[#FFFAF6] px-4 pb-12 pt-5 sm:px-6 sm:pb-16"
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
                priority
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
