"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { HeroSlide } from "@/data/home/homepage";

type HeroCarouselProps = {
  slides: readonly HeroSlide[];
  autoplayIntervalMs: number;
  labels: {
    readonly carousel: string;
    readonly previous: string;
    readonly next: string;
    readonly goToSlide: string;
  };
};

const DRAG_THRESHOLD_PX = 50;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? "100%" : "-100%",
    opacity: 0.6,
  }),
  center: {
    x: "0%",
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? "-100%" : "100%",
    opacity: 0.6,
  }),
};

export default function HeroCarousel({
  slides,
  autoplayIntervalMs,
  labels,
}: HeroCarouselProps) {
  const total = slides.length;
  const [[activeIndex, direction], setSlideState] = useState<[number, number]>([
    0, 1,
  ]);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartXRef = useRef<number | null>(null);

  const isAutoplayActive = !isPaused && isInView && isTabVisible && total > 1;

  const goToNext = useCallback(() => {
    setSlideState(([curr]) => [(curr + 1) % total, 1]);
  }, [total]);

  const goToPrevious = useCallback(() => {
    setSlideState(([curr]) => [(curr - 1 + total) % total, -1]);
  }, [total]);

  const goToIndex = useCallback(
    (target: number) => {
      setSlideState(([curr]) => {
        if (target === curr) return [curr, 1];
        return [target, target > curr ? 1 : -1];
      });
    },
    [],
  );

  // Pause when scrolled out of view
  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Pause when tab is backgrounded
  useEffect(() => {
    const onVisibility = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Auto-advance every 3 seconds
  useEffect(() => {
    if (!isAutoplayActive) return;
    const id = window.setInterval(goToNext, autoplayIntervalMs);
    return () => window.clearInterval(id);
  }, [isAutoplayActive, autoplayIntervalMs, goToNext, activeIndex]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    dragStartXRef.current = event.clientX;
    setIsPaused(true);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const delta = event.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (event.pointerType !== "mouse") {
      setIsPaused(false);
    }

    if (Math.abs(delta) >= DRAG_THRESHOLD_PX) {
      if (delta < 0) goToNext();
      else goToPrevious();
    }
  };

  const handlePointerCancel = () => {
    dragStartXRef.current = null;
    setIsPaused(false);
  };

  const activeSlide = slides[activeIndex];

  return (
    <div
      ref={stageRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.carousel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        dragStartXRef.current = null;
        setIsPaused(false);
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className="group relative aspect-[16/9] w-full touch-pan-y cursor-default select-none overflow-hidden bg-[#0F172A] outline-none lg:h-[calc(100svh-84px)] lg:max-h-[860px] lg:min-h-[540px] lg:aspect-auto"
    >
      {/* Full-bleed directional slide track */}
      <AnimatePresence initial={false} custom={direction} mode="sync">
        <motion.div
          key={activeSlide.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "tween", duration: 0.55, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.4 },
          }}
          className="absolute inset-0"
        >
          <Image
            src={activeSlide.src}
            alt={activeSlide.alt}
            fill
            quality={95}
            preload={activeIndex === 0}
            loading="eager"
            fetchPriority={activeIndex === 0 ? "high" : "auto"}
            sizes="100vw"
            draggable={false}
            className="pointer-events-none object-cover object-top"
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle bottom vignette for indicator legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-black/60 via-black/20 to-transparent sm:h-36"
      />

      {/* Fixed Left-Aligned Editorial Tagline with Blackish Faded Backdrop — stays stationary while only images scroll */}
      <div className="pointer-events-none absolute bottom-8 left-0 z-20 max-w-[92%] sm:bottom-12 lg:bottom-14">
        <div className="flex items-center gap-2.5 bg-gradient-to-r from-black/75 via-black/50 to-transparent py-2 pl-4 pr-10 backdrop-blur-[1px] sm:gap-3.5 sm:py-3 sm:pl-8 sm:pr-16 lg:py-3.5 lg:pl-12 lg:pr-24">
          <span
            aria-hidden="true"
            className="h-4 w-[2.5px] shrink-0 rounded-full bg-[#F0900B] sm:h-6 lg:h-7"
          />
          <p className="font-serif text-[clamp(0.95rem,2.3vw,1.85rem)] font-medium leading-snug tracking-[0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            Accept,{" "}
            <span className="italic text-[#F7B955]">Empathize</span>, Engage
          </p>
        </div>
      </div>

      {/* Minimal Previous / Next Arrows */}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          goToPrevious();
        }}
        onPointerDown={(event) => event.stopPropagation()}
        aria-label={labels.previous}
        className="absolute left-2.5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-white sm:left-6 sm:h-12 sm:w-12 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
      >
        <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          goToNext();
        }}
        onPointerDown={(event) => event.stopPropagation()}
        aria-label={labels.next}
        className="absolute right-2.5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-white sm:right-6 sm:h-12 sm:w-12 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
      >
        <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
      </button>

      {/* Minimal Bottom Progress Indicators */}
      <div
        onPointerDown={(event) => event.stopPropagation()}
        className="absolute bottom-2.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 sm:bottom-6 sm:gap-2.5"
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToIndex(index)}
              aria-label={`${labels.goToSlide} ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
              className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isActive
                  ? "w-8 bg-white/35 sm:w-14"
                  : "w-2 bg-white/50 hover:bg-white/80 sm:w-3"
              }`}
            >
              {isActive && (
                <span
                  key={`${slide.id}-${activeIndex}`}
                  style={{
                    animationDuration: `${autoplayIntervalMs}ms`,
                    animationPlayState: isAutoplayActive ? "running" : "paused",
                  }}
                  className="hero-progress-fill absolute inset-y-0 left-0 rounded-full bg-[#F0900B]"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
