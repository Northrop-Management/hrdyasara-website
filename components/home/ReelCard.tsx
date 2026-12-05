"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Clapperboard, Maximize2, Play, Volume2, VolumeX } from "lucide-react";

import type { HomeReelItem } from "@/data/home/reels";

type ReelCardProps = {
  reel: HomeReelItem;
  instanceKey: string;
  isActiveHover: boolean;
  isDuplicate?: boolean;
  isModalOpen: boolean;
  onHoverStart: (key: string) => void;
  onHoverEnd: (key: string) => void;
  onOpenModal: () => void;
  labels: {
    readonly openReel: string;
    readonly mutePreview: string;
    readonly unmutePreview: string;
    readonly enterFullscreen: string;
  };
};

export default function ReelCard({
  reel,
  instanceKey,
  isActiveHover,
  isDuplicate = false,
  isModalOpen,
  onHoverStart,
  onHoverEnd,
  onOpenModal,
  labels,
}: ReelCardProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [progress, setProgress] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldPlay = isActiveHover && !isModalOpen;

  useEffect(() => {
    const video = videoRef.current;
    if (!shouldPlay || !video) return;

    video.muted = isMuted;
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Ignore browser abort if pointer leaves before playback starts
      });
    }

    return () => {
      video.pause();
    };
  }, [shouldPlay, isMuted]);

  const handleMouseEnter = () => {
    setIsVideoReady(false);
    setProgress(0);
    setIsMuted(true);
    onHoverStart(instanceKey);
  };

  const handleMouseLeave = () => {
    setIsVideoReady(false);
    setProgress(0);
    setIsMuted(true);
    onHoverEnd(instanceKey);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const handleToggleMute = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  };

  const handleExpandClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onOpenModal();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpenModal();
    }
  };

  return (
    <article
      aria-hidden={isDuplicate ? true : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onOpenModal}
      onKeyDown={handleKeyDown}
      tabIndex={isDuplicate ? -1 : 0}
      role="button"
      aria-label={`${reel.title} — ${labels.openReel}`}
      className={`group relative w-[168px] shrink-0 cursor-pointer select-none overflow-hidden rounded-[20px] bg-[#14100E] transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0900B] sm:w-[228px] sm:rounded-[24px] lg:w-[260px] ${
        isActiveHover
          ? "z-20 scale-[1.04] ring-2 ring-[#F0900B] shadow-[0_22px_48px_rgba(32,18,14,0.30)]"
          : "z-10 ring-1 ring-black/10 shadow-[0_8px_24px_rgba(32,18,14,0.12)]"
      }`}
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden">
        {/* Crisp WebP Reel Cover */}
        <Image
          src={reel.posterSrc}
          alt={isDuplicate ? "" : reel.posterAlt}
          fill
          loading="lazy"
          draggable={false}
          sizes="(max-width: 640px) 168px, (max-width: 1024px) 228px, 260px"
          className="pointer-events-none object-cover"
        />

        {/* Muted Live Video Preview on Hover */}
        {shouldPlay && (
          <video
            ref={videoRef}
            src={reel.videoSrc}
            poster={reel.posterSrc}
            muted={isMuted}
            playsInline
            loop
            autoPlay
            preload="auto"
            onPlaying={() => setIsVideoReady(true)}
            onTimeUpdate={handleTimeUpdate}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
              isVideoReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Minimal "Reel" Icon & Label Only */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-black/40 to-transparent px-3.5 pb-5 pt-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white drop-shadow-xs">
            <Clapperboard size={13} className="text-[#F0900B]" />
            <span>Reel</span>
          </span>
        </div>

        {/* Center Play Icon (fades out once live preview plays) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-200 ${
            shouldPlay && isVideoReady ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-black/40 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
            <Play size={18} fill="currentColor" className="translate-x-0.5" />
          </span>
        </div>

        {/* Hover-Only Quick Controls (Mute/Unmute & Fullscreen) */}
        {shouldPlay && (
          <div
            onPointerDown={(event) => event.stopPropagation()}
            className="absolute bottom-3.5 right-3 z-20 flex flex-col items-center gap-2"
          >
            <button
              type="button"
              tabIndex={isDuplicate ? -1 : 0}
              onClick={handleToggleMute}
              aria-label={isMuted ? labels.unmutePreview : labels.mutePreview}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/75"
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>

            <button
              type="button"
              tabIndex={isDuplicate ? -1 : 0}
              onClick={handleExpandClick}
              aria-label={labels.enterFullscreen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition hover:scale-105 hover:border-[#F0900B] hover:bg-[#F0900B]"
            >
              <Maximize2 size={15} />
            </button>
          </div>
        )}

        {/* Live Playback Progress Line on Hover */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/20 transition-opacity duration-200 ${
            shouldPlay && isVideoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="h-full bg-gradient-to-r from-[#F0900B] to-[#D23C4D] transition-[width] duration-150 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </article>
  );
}
