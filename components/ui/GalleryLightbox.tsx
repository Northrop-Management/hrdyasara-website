"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";

export type GalleryLightboxItem = {
  src: string;
  alt: string;
  caption?: string;
};

type Props = {
  items: GalleryLightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
  labels?: {
    dialog?: string;
    close?: string;
    previous?: string;
    next?: string;
    imageFallback?: string;
    counterSeparator?: string;
  };
};

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChange,
  labels,
}: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [failedImages, setFailedImages] = useState<string[]>([]);

  const isOpen = activeIndex !== null && Boolean(items[activeIndex]);
  const dialogLabel = labels?.dialog ?? "Full size gallery photo";
  const closeLabel = labels?.close ?? "Close photo";
  const previousLabel = labels?.previous ?? "Previous photo";
  const nextLabel = labels?.next ?? "Next photo";
  const fallbackLabel = labels?.imageFallback ?? "Image unavailable";
  const counterSeparator = labels?.counterSeparator ?? " / ";

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onChange((activeIndex + 1) % items.length);
      } else if (event.key === "ArrowLeft") {
        onChange((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === "Tab") {
        const dialog = closeRef.current?.closest('[role="dialog"]');
        const controls = Array.from(
          dialog?.querySelectorAll<HTMLElement>("button:not([disabled])") ?? [],
        );
        if (!controls.length) return;

        const first = controls[0];
        const last = controls[controls.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, activeIndex, items.length, onClose, onChange]);

  if (!isOpen || activeIndex === null || items.length === 0) return null;

  const currentImage = items[activeIndex];
  const imageFailed = failedImages.includes(currentImage.src);

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={dialogLabel}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute right-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-[#D23C4D]"
      >
        <X size={24} />
      </button>

      <button
        type="button"
        onClick={() => onChange((activeIndex - 1 + items.length) % items.length)}
        aria-label={previousLabel}
        className="absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#D23C4D] shadow-lg transition hover:scale-105 sm:left-8"
      >
        <ChevronLeft size={24} />
      </button>

      <div className="flex w-full max-w-[1100px] flex-col items-center px-10 sm:px-14">
        <div className="relative h-[65vh] w-full overflow-hidden rounded-2xl bg-[#292929]">
          {!imageFailed ? (
            <Image
              key={currentImage.src}
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              sizes="100vw"
              className="object-contain"
              onError={() =>
                setFailedImages((prev) =>
                  prev.includes(currentImage.src)
                    ? prev
                    : [...prev, currentImage.src],
                )
              }
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-white/70">
              <ImageIcon size={42} />
              <p>{fallbackLabel}</p>
            </div>
          )}
        </div>

        <div className="mt-5 text-center text-white">
          {currentImage.caption && (
            <p className="text-lg font-semibold">{currentImage.caption}</p>
          )}
          <p className="mt-2 text-sm text-white/60">
            {activeIndex + 1}
            {counterSeparator}
            {items.length}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onChange((activeIndex + 1) % items.length)}
        aria-label={nextLabel}
        className="absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#D23C4D] shadow-lg transition hover:scale-105 sm:right-8"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
