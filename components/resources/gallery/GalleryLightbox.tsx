"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { GalleryPhoto } from "@/data/resources/gallery";

type Props = {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
};

export default function GalleryLightbox({
  photos,
  activeIndex,
  onClose,
  onChange,
}: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex !== null && photos[activeIndex];

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") {
        onChange((activeIndex + 1) % photos.length);
      }
      if (event.key === "ArrowLeft") {
        onChange((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, isOpen, onChange, onClose, photos.length]);

  if (!isOpen || activeIndex === null) return null;

  const photo = photos[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Full size gallery photo"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="absolute right-4 top-4 z-10 flex items-center gap-2 text-white sm:right-6 sm:top-6">
        <span className="rounded-md bg-black/50 px-2.5 py-1 text-sm">
          {activeIndex + 1}/{photos.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo"
          className="flex h-10 w-10 items-center justify-center rounded-md bg-black/50 transition hover:bg-white/20"
        >
          <X size={22} />
        </button>
      </div>

      <button
        type="button"
        onClick={() =>
          onChange((activeIndex - 1 + photos.length) % photos.length)
        }
        aria-label="Previous photo"
        className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1F1F1F] shadow-lg transition hover:bg-white sm:left-6"
      >
        <ChevronLeft size={26} />
      </button>

      <div className="relative h-[min(86vh,900px)] w-[min(92vw,1200px)]">
        <Image
          key={photo.image}
          src={photo.image}
          alt={photo.imageAlt}
          fill
          sizes="92vw"
          className="object-contain"
          priority
        />
      </div>

      <button
        type="button"
        onClick={() => onChange((activeIndex + 1) % photos.length)}
        aria-label="Next photo"
        className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1F1F1F] shadow-lg transition hover:bg-white sm:right-6"
      >
        <ChevronRight size={26} />
      </button>
    </div>
  );
}
