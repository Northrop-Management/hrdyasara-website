"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CalendarDays,
  Images,
  Palette,
  Sprout,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import {
  galleryData,
  type GalleryCategoryIcon,
  type GalleryCategoryId,
  type GalleryTileLayout,
} from "@/data/resources/gallery";

const categoryIcons: Record<GalleryCategoryIcon, LucideIcon> = {
  family: Images,
  children: UsersRound,
  rasa: Palette,
  "self-help-group": Sprout,
  "annual-day": CalendarDays,
};

const tileLayouts: Record<GalleryTileLayout, string> = {
  wide: "col-span-2 row-span-2",
  square: "col-span-1 row-span-2",
  portrait: "col-span-1 row-span-3",
};

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategoryId>("annual-day-2025-26");
  const photos = galleryData.photos.filter(
    (photo) => photo.category === selectedCategory,
  );

  return (
    <>
      <section
        aria-labelledby="gallery-heading"
        className="relative isolate flex min-h-[205px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#A70F24_0%,#B8172A_55%,#921122_100%)] px-5 pb-14 pt-8 text-white sm:min-h-[235px] sm:px-8 sm:pb-[68px] sm:pt-10"
      >
        <Image
          src={galleryData.hero.backgroundImage}
          alt={galleryData.hero.backgroundImageAlt}
          fill
          priority
          sizes="(max-width: 640px) 55vw, 45vw"
          className="pointer-events-none absolute left-auto right-0 top-0 h-full w-[48%] object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#A70F24_0%,rgba(167,15,36,0.92)_38%,rgba(167,15,36,0.12)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-8 h-40 w-64 -rotate-12 rounded-[45%] bg-[#EC6D58]/20 blur-2xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-[820px] text-center">
          <div className="mb-2 flex items-center justify-center gap-4 text-[10px] font-semibold tracking-[0.3em] text-[#FFF0E5] sm:text-xs">
            <span className="h-px w-8 bg-[#F7B27A]" />
            {galleryData.hero.eyebrow}
            <span className="h-px w-8 bg-[#F7B27A]" />
          </div>
          <h1
            id="gallery-heading"
            className="text-[clamp(2.5rem,5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          >
            {galleryData.hero.heading}
          </h1>
          <span
            aria-hidden="true"
            className="mx-auto mt-1 block h-1 w-20 -rotate-2 rounded-full bg-[#F58216]"
          />
          <p className="mx-auto mt-2 max-w-[620px] text-[13px] leading-5 text-[#FFF1E8] sm:text-[15px] sm:leading-6">
            {galleryData.hero.description}
          </p>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 105"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58px] w-full sm:h-[72px]"
        >
          <path
            d="M0 25C138 2 219 52 365 71c144 19 246-5 391-21 153-17 248 41 396 25 120-13 195-53 288-45v75H0Z"
            fill="#F58216"
          />
          <path
            d="M0 39C133 15 226 62 370 81c145 19 252-6 393-21 150-16 250 39 395 24 118-12 195-47 282-40v61H0Z"
            fill="#FFF9F5"
          />
        </svg>
      </section>

      <section
        aria-label="Gallery albums"
        className="relative overflow-hidden bg-[#FFF9F5] px-4 pb-20 pt-5 sm:px-6 sm:pt-7 lg:px-8"
      >
        <div className="relative z-10 mx-auto max-w-[1180px]">
          <div
            aria-label="Choose a gallery album"
            className="mb-5 flex flex-wrap items-center justify-center gap-2 sm:mb-7 sm:gap-2.5"
            role="group"
          >
            {galleryData.categories.map((category) => {
              const Icon = categoryIcons[category.icon];
              const isSelected = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D] sm:px-4 sm:text-xs ${
                    isSelected
                      ? "border-[#B71929] bg-[#B71929] text-white shadow-[0_4px_12px_rgba(181,27,43,0.16)]"
                      : "border-transparent bg-[#FFF0E7] text-[#332724] hover:border-[#F2C6AD] hover:bg-[#FFE9DC]"
                  }`}
                >
                  <Icon
                    aria-hidden="true"
                    className={`h-4 w-4 ${
                      isSelected ? "text-white" : "text-[#C9232E]"
                    }`}
                    strokeWidth={1.9}
                  />
                  {category.label}
                </button>
              );
            })}
          </div>

          {photos.length > 0 ? (
            <div
              aria-label="Gallery photos"
              className="grid auto-rows-[68px] grid-cols-2 grid-flow-dense gap-2 sm:auto-rows-[76px] sm:grid-cols-3 sm:gap-2.5 lg:auto-rows-[82px] lg:grid-cols-4 lg:gap-3"
            >
              {photos.map((photo) => (
                <figure
                  key={photo.id}
                  className={`group relative overflow-hidden rounded-[9px] shadow-[0_2px_8px_rgba(64,31,24,0.08)] ${tileLayouts[photo.layout]} ${
                    photo.presentation === "logo"
                      ? "bg-[#111111]"
                      : "bg-[#F5E9E0]"
                  }`}
                >
                  <Image
                    src={photo.image}
                    alt={photo.imageAlt}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                    className={`transition-transform duration-300 group-hover:scale-[1.03] ${
                      photo.presentation === "logo"
                        ? "object-contain p-6"
                        : "object-cover"
                    }`}
                  />
                </figure>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-[#F2DCCF] bg-white/80 px-5 py-8 text-center text-sm text-[#6A5650]">
              {galleryData.emptyState}
            </p>
          )}
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full text-[#FBE9DB] sm:h-16"
        >
          <path
            d="M0 47c157 34 251-33 420-18 152 14 223 42 367 34 156-9 225-48 373-29 122 16 195 30 280 14v42H0Z"
            fill="currentColor"
          />
        </svg>
      </section>
    </>
  );
}
