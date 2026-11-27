"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShoppingBag,
} from "lucide-react";
import { formatRasaPrice } from "@/data/initiatives/rasa/shop";
import { rasaPageData } from "@/data/initiatives/rasa/page";
import { useRasaCart } from "@/components/initiatives/rasa/cart/RasaCartContext";

const autoplayDelay = 5000;

export default function RasaCollectionCarousel() {
  const { collection } = rasaPageData;
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { addItem } = useRasaCart();
  const inView = useInView(sectionRef, { amount: 0.15 });
  const [isPaused, setIsPaused] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isAutoplayEnabled, setIsAutoplayEnabled] = useState(true);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);

  const scrollCarousel = useCallback(
    (direction: -1 | 1) => {
      const carousel = carouselRef.current;
      if (!carousel) return;

      carousel.scrollBy({
        left: direction * carousel.clientWidth * 0.85,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [reduceMotion],
  );

  const advanceCarousel = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const carouselLeft = carousel.getBoundingClientRect().left;
    const cards = Array.from(carousel.querySelectorAll("article"));
    const currentCard = cards.find(
      (card) => card.getBoundingClientRect().right > carouselLeft + 1,
    );
    const currentCardLeft = currentCard?.getBoundingClientRect().left;
    const nextCard =
      currentCardLeft === undefined
        ? undefined
        : cards.find(
            (card) => card.getBoundingClientRect().left > currentCardLeft + 1,
          );

    if (!nextCard) {
      carousel.scrollTo({
        left: 0,
        behavior: "smooth",
      });
      return;
    }

    carousel.scrollBy({
      left: nextCard.getBoundingClientRect().left - carouselLeft,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    if (
      !inView ||
      isPaused ||
      isFocused ||
      !isAutoplayEnabled ||
      !isDocumentVisible ||
      reduceMotion ||
      collection.products.length < 2
    ) {
      return;
    }

    const interval = window.setInterval(advanceCarousel, autoplayDelay);
    return () => window.clearInterval(interval);
  }, [
    advanceCarousel,
    collection.products.length,
    inView,
    isDocumentVisible,
    isAutoplayEnabled,
    isFocused,
    isPaused,
    reduceMotion,
  ]);

  useEffect(() => {
    const updateVisibility = () => setIsDocumentVisible(!document.hidden);

    document.addEventListener("visibilitychange", updateVisibility);
    return () =>
      document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  return (
    <section
      ref={sectionRef}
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

        <div
            className="mt-8"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget as Node | null,
                )
              ) {
                setIsFocused(false);
              }
            }}
        >
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#713D37]">
                {collection.countLabel}
                <span className="ml-2 hidden font-normal tracking-normal text-[#75635D] sm:inline">
                  {collection.interactionHint}
                </span>
              </p>
              <div className="flex shrink-0 gap-2">
                {!reduceMotion && (
                  <button
                    type="button"
                    onClick={() => {
                      const shouldEnableAutoplay = !isAutoplayEnabled;
                      setIsAutoplayEnabled(shouldEnableAutoplay);
                      if (shouldEnableAutoplay) setIsFocused(false);
                    }}
                    aria-label={
                      isAutoplayEnabled
                        ? collection.pauseAutoplayLabel
                        : collection.resumeAutoplayLabel
                    }
                    aria-pressed={!isAutoplayEnabled}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D23C4D]/35 bg-[#FFFCF9] text-[#D23C4D] transition-colors hover:bg-[#D23C4D] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D23C4D]"
                  >
                    {isAutoplayEnabled ? (
                      <Pause aria-hidden="true" size={18} />
                    ) : (
                      <Play aria-hidden="true" size={18} />
                    )}
                  </button>
                )}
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
              {collection.products.map((product) => (
                <article
                  key={product.id}
                  className="flex w-[min(88vw,360px)] shrink-0 snap-start flex-col overflow-hidden rounded-[18px] border border-[#E2CDAE] bg-[#FFFCF9] p-2.5 shadow-[0_8px_24px_rgba(74,38,24,0.08)] transition-shadow hover:shadow-[0_14px_32px_rgba(74,38,24,0.14)] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
                >
                  <div className="group relative aspect-square overflow-hidden rounded-[12px] bg-[#F2E6D9]">
                    <Link
                      href={`/initiatives/rasa/shop/${product.slug}`}
                      aria-label={`View ${product.name} details`}
                      className="absolute inset-0"
                    >
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="(max-width: 639px) 88vw, (max-width: 1023px) 46vw, 30vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                    <span className="absolute left-3 top-3 rounded-full bg-[#D23C4D] px-3 py-1 text-xs font-semibold italic text-white shadow-sm">
                      {collection.saleLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          id: `collection-${product.id}`,
                          name: product.name,
                          image: product.image,
                          imageAlt: product.imageAlt,
                          description: product.description,
                          price: product.price,
                        })
                      }
                      aria-label={`Add ${product.name} to cart`}
                      className="absolute inset-x-3 bottom-3 z-10 flex min-h-14 items-center justify-center rounded-full bg-[#F09032] pl-14 pr-4 text-xs font-bold tracking-[0.08em] text-white shadow-md transition-colors hover:bg-[#DF7921] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inset-x-4 sm:bottom-4 sm:min-h-16 sm:pl-16"
                    >
                      <span className="absolute left-1.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#261D1A] shadow-sm sm:left-2 sm:h-12 sm:w-12">
                        <ShoppingBag aria-hidden="true" size={21} />
                      </span>
                      {collection.addToCartLabel}
                    </button>
                </div>

                <div className="flex flex-1 flex-col px-2 pb-2 pt-2.5 text-center">
                  <h3 className="font-serif text-xl leading-tight text-[#3D2421] sm:text-2xl">
                    <Link
                      className="hover:text-[#A91A25]"
                      href={`/initiatives/rasa/shop/${product.slug}`}
                    >
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-1 line-clamp-2 min-h-[2.2rem] text-xs italic leading-[1.45] text-[#65504A] sm:text-sm">
                    {product.description}
                  </p>

                  <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                    <span className="text-xs text-[#8F8178] line-through">
                      {formatRasaPrice(product.originalPrice)}
                    </span>
                    <span className="font-serif text-lg font-semibold text-[#D23C4D]">
                      {formatRasaPrice(product.price)}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
