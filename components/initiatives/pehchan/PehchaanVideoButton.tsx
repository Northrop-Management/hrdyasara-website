"use client";

import { ArrowRight, Play } from "lucide-react";

type PehchaanVideoButtonProps = {
  href: string;
  label?: string;
  className?: string;
};

type VideoPlatform = "instagram" | "youtube" | "default";

function detectPlatform(href: string): VideoPlatform {
  const lower = href.toLowerCase();
  if (lower.includes("instagram.com")) return "instagram";
  if (lower.includes("youtube.com") || lower.includes("youtu.be")) {
    return "youtube";
  }
  return "default";
}

function InstagramGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function PehchaanVideoButton({
  href,
  label,
  className = "mt-4 sm:mt-6",
}: PehchaanVideoButtonProps) {
  const platform = detectPlatform(href);

  const isInstagram = platform === "instagram";
  const isYouTube = platform === "youtube";

  const buttonLabel =
    label ??
    (isInstagram
      ? "Watch on Instagram"
      : isYouTube
        ? "Watch on YouTube"
        : "Watch Story");

  const themeClasses = isInstagram
    ? "bg-[linear-gradient(100deg,#833AB4_0%,#C13584_38%,#E1306C_72%,#F56040_100%)] shadow-[0_10px_24px_rgba(193,53,132,0.28)] focus-visible:outline-[#C13584]"
    : isYouTube
      ? "bg-[linear-gradient(100deg,#B91C1C_0%,#DC2626_55%,#E62117_100%)] shadow-[0_10px_24px_rgba(185,28,28,0.28)] focus-visible:outline-[#DC2626]"
      : "bg-[#B52E32] shadow-[0_10px_22px_rgba(143,43,37,0.24)] focus-visible:outline-[#D23C4D]";

  const badgeClasses = isInstagram
    ? "h-7 w-7 rounded-full bg-white text-[#C13584] sm:h-8 sm:w-8"
    : isYouTube
      ? "h-7 w-9 rounded-lg bg-white text-[#DC2626] sm:h-8 sm:w-10"
      : "h-7 w-7 rounded-full bg-white text-[#B52E32] sm:h-8 sm:w-8";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-11 items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 sm:min-h-[52px] sm:gap-3 sm:px-6 sm:py-2.5 sm:text-sm ${themeClasses} ${className}`}
    >
      <span
        className={`flex shrink-0 items-center justify-center shadow-xs ${badgeClasses}`}
      >
        {isInstagram ? (
          <InstagramGlyph />
        ) : (
          <Play aria-hidden="true" size={14} fill="currentColor" />
        )}
      </span>
      <span>{buttonLabel}</span>
      <ArrowRight
        aria-hidden="true"
        size={18}
        className="transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </a>
  );
}
