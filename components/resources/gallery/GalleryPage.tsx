"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  galleryData,
  type GalleryCategoryId,
  type GalleryPhoto,
} from "@/data/resources/gallery";
import GalleryLightbox from "@/components/ui/GalleryLightbox";

const ALBUM_COVER_IMAGES: Record<GalleryCategoryId, string> = {
  "godwin-family": "/about/meet-sara/godwin-family-portrait-with-sara.webp",
  children:
    "/resources/gallery/children/children-yellow-dress-dance-performance.webp",
  rasa: "/resources/gallery/rasa/rasa-artists-and-supporters-stage-showcase.webp",
  "self-help-group":
    "/initiatives/self-help-group/self-help-group-members-presenting-products.webp",
  "annual-day-2022":
    "/resources/gallery/annual-day-2022/annual-day-2022-young-girl-certificate.webp",
  "annual-day-2023":
    "/resources/gallery/annual-day-2023/annual-day-2023-yellow-costume-dance.webp",
  "annual-day-2025-26":
    "/resources/gallery/annual-day-2025-26/annual-day-2025-26-participant-speaking-on-stage.webp",
};

type JustifiedTile = {
  photo: GalleryPhoto;
  index: number;
  rawRatio: number;
  displayRatio: number;
};

type JustifiedRow = {
  tiles: JustifiedTile[];
  ratioSum: number;
};

function getPhotoRatios(photo: GalleryPhoto): {
  rawRatio: number;
  displayRatio: number;
} {
  const fallbackRatio =
    photo.layout === "portrait" ? 0.75 : photo.layout === "square" ? 1 : 1.5;
  const rawRatio =
    photo.imageWidth && photo.imageHeight
      ? photo.imageWidth / photo.imageHeight
      : fallbackRatio;

  if (photo.presentation === "logo") {
    return { rawRatio, displayRatio: 2.2 };
  }

  return {
    rawRatio,
    displayRatio: Math.max(0.65, Math.min(rawRatio, 2.8)),
  };
}

/**
 * Partitions gallery photos into balanced horizontal rows so every row fills
 * 100% of the gallery width with identical tile heights and zero blank gaps.
 */
function buildJustifiedRows(photos: GalleryPhoto[]): JustifiedRow[] {
  const tiles: JustifiedTile[] = photos.map((photo, index) => ({
    photo,
    index,
    ...getPhotoRatios(photo),
  }));

  const count = tiles.length;
  if (count === 0) return [];

  const targetRatio = 4.0;
  const minRatio = 2.8;
  const maxRatio = 5.0;

  const dp = new Array<number>(count + 1).fill(Infinity);
  const parent = new Array<number>(count + 1).fill(0);
  dp[0] = 0;

  for (let i = 1; i <= count; i++) {
    let sum = 0;
    for (let j = i - 1; j >= 0; j--) {
      sum += tiles[j].displayRatio;
      const rowLength = i - j;

      if (rowLength > 5) break;
      if (rowLength === 5 && sum > 4.4) break;

      const diff = sum - targetRatio;
      let cost = diff * diff;

      if (sum < minRatio) {
        cost += (minRatio - sum) * (minRatio - sum) * 10;
      }
      if (sum > maxRatio) {
        cost += (sum - maxRatio) * (sum - maxRatio) * 10;
      }
      if (rowLength === 1 && sum < 2.6 && count > 1) {
        cost += 40;
      }

      if (dp[j] + cost < dp[i]) {
        dp[i] = dp[j] + cost;
        parent[i] = j;
      }
    }
  }

  const rows: JustifiedRow[] = [];
  let cursor = count;
  while (cursor > 0) {
    const start = parent[cursor];
    const rowTiles = tiles.slice(start, cursor);
    const ratioSum = rowTiles.reduce((acc, item) => acc + item.displayRatio, 0);
    rows.push({ tiles: rowTiles, ratioSum });
    cursor = start;
  }

  return rows.reverse();
}

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategoryId>("annual-day-2025-26");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);
  const hasMountedRef = useRef(false);

  const photos = useMemo(
    () =>
      galleryData.photos.filter((photo) => photo.category === selectedCategory),
    [selectedCategory],
  );

  const albumMeta = useMemo(
    () =>
      galleryData.categories.map((category) => {
        const categoryPhotos = galleryData.photos.filter(
          (photo) => photo.category === category.id,
        );
        return {
          ...category,
          count: categoryPhotos.length,
          coverImage:
            ALBUM_COVER_IMAGES[category.id] ?? categoryPhotos[0]?.image ?? "",
        };
      }),
    [],
  );

  const activeCategoryIndex = albumMeta.findIndex(
    (item) => item.id === selectedCategory,
  );
  const activeAlbum = albumMeta[activeCategoryIndex] ?? albumMeta[0];

  const justifiedRows = useMemo(() => buildJustifiedRows(photos), [photos]);

  function selectAlbumByOffset(offset: number) {
    const total = albumMeta.length;
    if (total === 0) return;
    const nextIndex = (activeCategoryIndex + offset + total) % total;
    setSelectedCategory(albumMeta[nextIndex].id);
    setActiveIndex(null);
  }

  useEffect(() => {
    const container = tabsContainerRef.current;
    const activeButton = activeTabRef.current;
    if (!container || !activeButton) return;

    if (container.scrollWidth > container.clientWidth) {
      const targetLeft =
        activeButton.offsetLeft -
        container.clientWidth / 2 +
        activeButton.clientWidth / 2;

      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: hasMountedRef.current ? "smooth" : "auto",
      });
    }

    hasMountedRef.current = true;
  }, [selectedCategory]);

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
          loading="eager"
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
            className="text-[clamp(1.75rem,5vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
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
            fill="#ffffff"
          />
        </svg>
      </section>

      <section
        aria-label="Gallery albums"
        className="relative overflow-hidden bg-white px-4 pb-20 pt-3 sm:px-6 sm:pt-6 lg:px-8"
      >
        <div className="relative z-10 mx-auto max-w-[1160px]">
          {/* Framed Photo-Album Cover Shelf */}
          <div
            ref={tabsContainerRef}
            aria-label="Choose a gallery album"
            role="group"
            className="-mx-4 mb-5 flex snap-x snap-mandatory flex-nowrap gap-2.5 overflow-x-auto px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:gap-3 sm:px-0 lg:mb-7 lg:grid lg:grid-cols-7 lg:overflow-visible lg:py-1"
          >
            {albumMeta.map((album) => {
              const isSelected = selectedCategory === album.id;

              return (
                <button
                  key={album.id}
                  ref={isSelected ? activeTabRef : undefined}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedCategory(album.id);
                    setActiveIndex(null);
                  }}
                  className={`group relative flex w-[134px] shrink-0 snap-center flex-col overflow-hidden rounded-xl border p-1.5 pb-2 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A70F24] sm:w-[152px] lg:w-auto ${
                    isSelected
                      ? "-translate-y-0.5 border-[#A70F24] bg-white shadow-[0_8px_20px_rgba(167,15,36,0.14)]"
                      : "border-[#E9DDD4] bg-[#FDF8F4] hover:-translate-y-0.5 hover:border-[#D99B51] hover:bg-white"
                  }`}
                >
                  <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-[7px] bg-[#EFE3DA]">
                    {album.coverImage && (
                      <Image
                        src={album.coverImage}
                        alt=""
                        aria-hidden="true"
                        fill
                        loading="eager"
                        sizes="(max-width: 639px) 130px, 160px"
                        className={`object-cover object-top transition duration-300 group-hover:scale-105 ${
                          isSelected
                            ? "opacity-100"
                            : "opacity-90 group-hover:opacity-100"
                        }`}
                      />
                    )}
                    <span className="absolute bottom-1 right-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium leading-none text-white backdrop-blur-[2px]">
                      {album.count}
                    </span>
                  </span>

                  <span
                    className={`mt-1.5 block truncate px-0.5 text-center text-[11.5px] font-semibold leading-tight sm:text-xs ${
                      isSelected ? "text-[#A70F24]" : "text-[#3B302B]"
                    }`}
                  >
                    {album.label}
                  </span>

                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[linear-gradient(90deg,#A70F24_0%,#F0900B_100%)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Album Editorial Header */}
          <div className="mb-3.5 flex items-center justify-between gap-3 px-0.5 sm:mb-4">
            <div className="flex min-w-0 items-baseline gap-2.5">
              <h2 className="truncate font-serif text-xl font-semibold tracking-[-0.015em] text-[#1F1C1B] sm:text-2xl">
                {activeAlbum?.label}
              </h2>
              <span className="shrink-0 text-xs font-medium text-[#846D63]">
                {photos.length} {photos.length === 1 ? "photo" : "photos"}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => selectAlbumByOffset(-1)}
                aria-label="Previous album"
                title="Previous album"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6D8CE] bg-white text-[#4A3D37] transition hover:border-[#A70F24] hover:text-[#A70F24]"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => selectAlbumByOffset(1)}
                aria-label="Next album"
                title="Next album"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6D8CE] bg-white text-[#4A3D37] transition hover:border-[#A70F24] hover:text-[#A70F24]"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          {justifiedRows.length > 0 ? (
            <div
              aria-label="Gallery photos"
              className="flex flex-col gap-2.5 rounded-[24px] bg-[#FFF2E5] p-3 sm:gap-3 sm:p-4"
            >
              {justifiedRows.map((row, rowIndex) => (
                <div
                  key={`${selectedCategory}-row-${rowIndex}`}
                  className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch sm:gap-3"
                >
                  {row.tiles.map(({ photo, index, rawRatio, displayRatio }) => {
                    const widthFraction = displayRatio / row.ratioSum;
                    const tabletVw = Math.max(20, Math.round(widthFraction * 96));
                    const desktopPx = Math.max(
                      180,
                      Math.round(widthFraction * 1128),
                    );
                    const tileStyle = {
                      "--tile-ratio": displayRatio,
                    } as CSSProperties;

                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Open full image: ${photo.imageAlt}`}
                        style={tileStyle}
                        className={`group relative block w-full min-w-0 cursor-pointer overflow-hidden rounded-[10px] text-left shadow-[0_2px_8px_rgba(64,31,24,0.08)] sm:w-auto sm:shrink sm:basis-0 sm:[flex-grow:var(--tile-ratio)] ${
                          photo.presentation === "logo"
                            ? "bg-[#111111]"
                            : "bg-[#F5E9E0]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="block w-full"
                          style={{
                            paddingBottom: `${(100 / displayRatio).toFixed(4)}%`,
                          }}
                        />
                        <Image
                          src={photo.image}
                          alt={photo.imageAlt}
                          fill
                          loading={rowIndex === 0 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : undefined}
                          sizes={`(max-width: 639px) 94vw, (max-width: 1180px) ${tabletVw}vw, ${desktopPx}px`}
                          className={`${
                            photo.presentation === "logo"
                              ? "object-contain p-6"
                              : rawRatio < 0.65
                                ? "object-cover object-top"
                                : "object-cover object-center"
                          } transition-transform duration-300 group-hover:scale-[1.03]`}
                        />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-[#F2DCCF] bg-white/80 px-5 py-8 text-center text-sm text-[#6A5650]">
              {galleryData.emptyState}
            </p>
          )}
        </div>

        <GalleryLightbox
          items={photos.map((photo) => ({
            src: photo.image,
            alt: photo.imageAlt,
          }))}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChange={setActiveIndex}
        />
      </section>
    </>
  );
}
