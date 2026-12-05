"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { HomeReelItem } from "@/data/home/reels";
import ReelCard from "./ReelCard";
import ReelPlayerModal from "./ReelPlayerModal";

type ReelsMarqueeProps = {
  reels: readonly HomeReelItem[];
  labels: {
    readonly region: string;
    readonly scrollPrevious: string;
    readonly scrollNext: string;
    readonly openReel: string;
    readonly mutePreview: string;
    readonly unmutePreview: string;
    readonly enterFullscreen: string;
    readonly closePlayer: string;
    readonly previousReel: string;
    readonly nextReel: string;
  };
};

// Pixels per second for smooth Right-to-Left continuous flow
const MARQUEE_SPEED_PX_PER_SEC = 58;
const DRAG_CLICK_GUARD_PX = 6;

export default function ReelsMarquee({ reels, labels }: ReelsMarqueeProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [activeModalIndex, setActiveModalIndex] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const velocityBoostRef = useRef(0);
  const isInViewRef = useRef(true);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const didDragRef = useRef(false);

  const isModalOpen = activeModalIndex !== null;

  useEffect(() => {
    isPausedRef.current = hoveredKey !== null || isModalOpen;
  }, [hoveredKey, isModalOpen]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frameId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const track = trackRef.current;
      if (track && isInViewRef.current) {
        const halfWidth = track.scrollWidth / 2;

        if (halfWidth > 0) {
          if (!isDraggingRef.current) {
            if (!isPausedRef.current) {
              offsetRef.current += MARQUEE_SPEED_PX_PER_SEC * dt;
            }
            if (Math.abs(velocityBoostRef.current) > 0.5) {
              offsetRef.current += velocityBoostRef.current * dt;
              velocityBoostRef.current *= Math.pow(0.06, dt);
            } else {
              velocityBoostRef.current = 0;
            }
          }

          offsetRef.current =
            ((offsetRef.current % halfWidth) + halfWidth) % halfWidth;
          track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
        }
      }

      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const handleHoverStart = useCallback((key: string) => {
    setHoveredKey(key);
  }, []);

  const handleHoverEnd = useCallback((key: string) => {
    setHoveredKey((current) => (current === key ? null : current));
  }, []);

  const handleOpenModal = useCallback((index: number) => {
    if (didDragRef.current) return;
    setActiveModalIndex(index);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveModalIndex(null);
    setHoveredKey(null);
  }, []);

  const nudgeMarquee = (direction: -1 | 1) => {
    velocityBoostRef.current += direction * 950;
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = event.clientX;
    dragStartOffsetRef.current = offsetRef.current;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = event.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > DRAG_CLICK_GUARD_PX) {
      didDragRef.current = true;
    }
    offsetRef.current = dragStartOffsetRef.current - deltaX;
  };

  const endDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    window.setTimeout(() => {
      didDragRef.current = false;
    }, 0);
  };

  return (
    <div ref={containerRef} role="region" aria-label={labels.region} className="relative">
      {/* Subtle floating edge arrows matching GalleryCarousel */}
      <button
        type="button"
        onClick={() => nudgeMarquee(-1)}
        aria-label={labels.scrollPrevious}
        className="absolute left-2 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#D23C4D] shadow-lg transition-all duration-200 hover:scale-110 hover:bg-[#FFF0E7] focus-visible:outline-2 focus-visible:outline-[#F0900B] sm:left-4 sm:flex"
      >
        <ChevronLeft size={22} />
      </button>

      <button
        type="button"
        onClick={() => nudgeMarquee(1)}
        aria-label={labels.scrollNext}
        className="absolute right-2 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#D23C4D] shadow-lg transition-all duration-200 hover:scale-110 hover:bg-[#FFF0E7] focus-visible:outline-2 focus-visible:outline-[#F0900B] sm:right-4 sm:flex"
      >
        <ChevronRight size={22} />
      </button>

      {/* Edge-to-Edge Right-to-Left Moving Reels Strip */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => {
          endDrag();
          setHoveredKey(null);
        }}
        className="relative w-full touch-pan-y cursor-default overflow-hidden py-5"
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          <div className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6">
            {reels.map((reel, index) => {
              const key = `${reel.id}-a`;
              return (
                <ReelCard
                  key={key}
                  instanceKey={key}
                  reel={reel}
                  isActiveHover={hoveredKey === key}
                  isModalOpen={isModalOpen}
                  onHoverStart={handleHoverStart}
                  onHoverEnd={handleHoverEnd}
                  onOpenModal={() => handleOpenModal(index)}
                  labels={labels}
                />
              );
            })}
          </div>

          <div className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6">
            {reels.map((reel, index) => {
              const key = `${reel.id}-b`;
              return (
                <ReelCard
                  key={key}
                  instanceKey={key}
                  reel={reel}
                  isDuplicate
                  isActiveHover={hoveredKey === key}
                  isModalOpen={isModalOpen}
                  onHoverStart={handleHoverStart}
                  onHoverEnd={handleHoverEnd}
                  onOpenModal={() => handleOpenModal(index)}
                  labels={labels}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Video Player Modal with all native controls */}
      <ReelPlayerModal
        reels={reels}
        activeIndex={activeModalIndex}
        onClose={handleCloseModal}
        onChangeIndex={setActiveModalIndex}
        labels={labels}
      />
    </div>
  );
}
