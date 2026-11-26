"use client";

import Image from "next/image";
import { useRef } from "react";
import { useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Heart, ShoppingBag } from "lucide-react";
import {
  formatRasaPrice,
  rasaShopProducts as products,
} from "@/data/initiatives/rasa/shop";
import { rasaPageData } from "@/data/initiatives/rasa/page";

export default function RasaCollectionCarousel() {
  const { collection } = rasaPageData;
  const carouselRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const scrollCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    carousel.scrollBy({
      left: direction * carousel.clientWidth * 0.85,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="rasa-collection"
      aria-labelledby="rasa-collection-heading"
      className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-[clamp(3.5rem,8.7vw,8rem)] lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="text-center">
          <div className="mb-4 flex items-center justify-center gap-4 text-[10px] font-bold tracking-[0.3em] text-[#713D37] sm:text-xs">
            <span className="h-px w-8 bg-[#C9A96E]" />
            {collection.eyebrow}
            <span className="h-px w-8 bg-[#C9A96E]" />
          </div>
          <h2
            id="rasa-collection-heading"
            className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.04em] text-[#3D2421]"
          >
            {collection.heading}
          </h2>
          <div className="mx-auto mt-3 flex max-w-[360px] items-center gap-4 text-[#C9A96E]">
            <span className="h-px flex-1 bg-current" />
            <span aria-hidden="true" className="font-serif text-xl">
              {collection.flourish}
            </span>
            <span className="h-px flex-1 bg-current" />
          </div>
          <p className="mx-auto mt-3 max-w-[700px] font-serif text-sm italic leading-6 text-[#644B44] sm:text-base">
            {collection.description}
          </p>
          <p className="mt-2 text-xs leading-5 text-[#75635D]">
            {collection.notice}
          </p>
        </div>

        <div className="mb-4 mt-8 flex items-center justify-between gap-4">
          <p className="text-xs font-semibold tracking-[0.12em] text-[#713D37]">
            {collection.countLabel}
            <span className="ml-2 hidden font-normal tracking-normal text-[#75635D] sm:inline">
              {collection.interactionHint}
            </span>
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label={collection.previousLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D23C4D]/35 bg-[#FFFCF9] text-[#D23C4D] transition-colors hover:bg-[#D23C4D] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D23C4D]"
            >
              <ChevronLeft aria-hidden="true" size={21} />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label={collection.nextLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D23C4D]/35 bg-[#FFFCF9] text-[#D23C4D] transition-colors hover:bg-[#D23C4D] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D23C4D]"
            >
              <ChevronRight aria-hidden="true" size={21} />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          role="region"
          aria-label={collection.regionLabel}
          aria-roledescription="carousel"
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <article
              key={product.name}
              className="flex w-[min(88vw,360px)] shrink-0 snap-start flex-col overflow-hidden rounded-[18px] border border-[#E2CDAE] bg-[#FFFCF9] p-2.5 shadow-[0_8px_24px_rgba(74,38,24,0.08)] transition-shadow hover:shadow-[0_14px_32px_rgba(74,38,24,0.14)] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <div className="relative aspect-[1.32] overflow-hidden rounded-[12px] bg-[#F2E6D9]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 639px) 88vw, (max-width: 1023px) 46vw, 30vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#D23C4D] px-3 py-1 text-xs font-semibold italic text-white shadow-sm">
                  {collection.saleLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col px-2 pb-2 pt-3 text-center">
                <h3 className="font-serif text-xl leading-tight text-[#3D2421] sm:text-2xl">
                  {product.name}
                </h3>
                <p className="mt-2 line-clamp-3 min-h-[3.75rem] text-xs italic leading-[1.45] text-[#65504A] sm:text-sm">
                  {product.description}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                  <span className="text-xs text-[#8F8178] line-through">
                    {formatRasaPrice(product.originalPrice)}
                  </span>
                  <span className="font-serif text-lg font-semibold text-[#D23C4D]">
                    {formatRasaPrice(product.price)}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    disabled
                    title={collection.cartUnavailable}
                    className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#D23C4D] px-3 text-[11px] font-bold tracking-[0.1em] text-white opacity-70 disabled:cursor-not-allowed sm:text-xs"
                  >
                    <ShoppingBag aria-hidden="true" size={16} />
                    {collection.addToCartLabel}
                  </button>
                  <button
                    type="button"
                    disabled
                    aria-label={collection.wishlistLabel.replace(
                      "{product}",
                      product.name,
                    )}
                    title={collection.wishlistUnavailable}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D23C4D]/55 text-[#D23C4D]  "
                  >
                    <Heart aria-hidden="true" size={20} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
