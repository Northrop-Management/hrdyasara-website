"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  X,
} from "lucide-react";

import type { HomeReelItem } from "@/data/home/reels";

type WebkitVideoElement = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
};

type ReelPlayerModalProps = {
  reels: readonly HomeReelItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  labels: {
    readonly enterFullscreen: string;
    readonly closePlayer: string;
    readonly previousReel: string;
    readonly nextReel: string;
  };
};

export default function ReelPlayerModal({
  reels,
  activeIndex,
  onClose,
  onChangeIndex,
  labels,
}: ReelPlayerModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isBrowserFullscreen, setIsBrowserFullscreen] = useState(false);

  const isOpen = activeIndex !== null;
  const total = reels.length;
  const activeReel = activeIndex !== null ? reels[activeIndex] : null;

  const goPrevious = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, onChangeIndex, total]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % total);
  }, [activeIndex, onChangeIndex, total]);

  const handleToggleFullscreen = useCallback(async () => {
    const container = dialogRef.current;
    const video = videoRef.current as WebkitVideoElement | null;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (container?.requestFullscreen) {
        await container.requestFullscreen();
      } else if (video?.requestFullscreen) {
        await video.requestFullscreen();
      } else if (video?.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    } catch {
      // Native video controls also expose fullscreen directly
    }
  }, []);

  const handleExitAndClose = useCallback(async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // Proceed with closing modal
      }
    }
    onClose();
  }, [onClose]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsBrowserFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        void handleExitAndClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrevious();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "Tab") {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          "button:not(:disabled), video, [tabindex]:not([tabindex='-1'])",
        );
        if (!focusables || focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (
          event.shiftKey &&
          (document.activeElement === first ||
            document.activeElement === dialogRef.current)
        ) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, handleExitAndClose, goPrevious, goNext]);

  useEffect(() => {
    const video = videoRef.current;
    if (!isOpen || !video) return;

    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {});
    }
  }, [isOpen, activeIndex]);

  if (!isOpen || !activeReel || activeIndex === null || typeof document === "undefined") {
    return null;
  }

  // Render via portal to document.body so it sits cleanly above the sticky Navbar and every stacking context
  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={activeReel.title}
      tabIndex={-1}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          void handleExitAndClose();
        }
      }}
      className="fixed inset-0 z-[9999] flex h-[100dvh] w-full flex-col bg-black/95 text-white outline-none"
    >
      {/* Top Bar — Always visible above everything with clear Full Screen & Exit buttons */}
      <div className="relative z-30 flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-black/80 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-white sm:text-base">
            {activeReel.title}
          </h3>
          <p className="text-xs text-white/60">
            {activeIndex + 1} / {total}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-label={
              isBrowserFullscreen
                ? "Exit browser full screen"
                : labels.enterFullscreen
            }
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 text-xs font-semibold text-white transition hover:border-[#F0900B] hover:bg-[#F0900B] focus-visible:outline-2 focus-visible:outline-white"
          >
            {isBrowserFullscreen ? (
              <Minimize size={16} />
            ) : (
              <Maximize size={16} />
            )}
            <span className="hidden sm:inline">
              {isBrowserFullscreen ? "Exit Full Screen" : "Full Screen"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => void handleExitAndClose()}
            aria-label={labels.closePlayer}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3.5 text-xs font-semibold text-white transition hover:border-[#D23C4D] hover:bg-[#D23C4D] focus-visible:outline-2 focus-visible:outline-white"
          >
            <X size={18} />
            <span>Exit</span>
          </button>
        </div>
      </div>

      {/* Centered 9:16 Full-Controls Video Stage */}
      <div
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            void handleExitAndClose();
          }
        }}
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-16 sm:py-6"
      >
        <button
          type="button"
          onClick={goPrevious}
          aria-label={labels.previousReel}
          className="absolute left-1.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-white sm:left-6 sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>

        <div className="relative flex h-full max-h-[82dvh] aspect-[9/16] max-w-[calc(100%-5.5rem)] items-center justify-center overflow-hidden rounded-2xl bg-black shadow-2xl sm:max-w-[calc(100%-8rem)]">
          <video
            key={activeReel.id}
            ref={videoRef}
            src={activeReel.videoSrc}
            poster={activeReel.posterSrc}
            controls
            autoPlay
            playsInline
            preload="auto"
            className="h-full w-full object-contain"
          >
            Your browser does not support HTML5 video playback.
          </video>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={labels.nextReel}
          className="absolute right-1.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-white sm:right-6 sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>
      </div>
    </div>,
    document.body,
  );
}
