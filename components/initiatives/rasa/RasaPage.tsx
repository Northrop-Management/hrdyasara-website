import Image from "next/image";
import { ArrowRight, Leaf } from "lucide-react";
// import RasaCollectionCarousel from "./RasaCollectionCarousel";
import { rasaPageData } from "@/data/initiatives/rasa/page";

export default function RasaPage() {
  const { hero, story, tribute } = rasaPageData;

  return (
    <>
      <section
        aria-labelledby="rasa-heading"
        className="relative isolate flex min-h-[calc(100svh-7rem)] items-center overflow-hidden bg-[#31070B] px-5 py-20 sm:px-8 sm:py-24 lg:px-[clamp(3.5rem,8.7vw,8rem)] lg:py-20"
      >
        <Image
          src={hero.backgroundImage}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#260408]/60 via-[#35070C]/25 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px]">
          <div className="max-w-[590px]">
            <div className="mb-7 flex items-center gap-4 text-[11px] font-semibold tracking-[0.32em] text-[#F4E7D7] sm:text-sm">
              <span className="h-px w-12 bg-[#D9B76A]" />
              {hero.eyebrow}
            </div>

            <div className="relative mb-5 w-fit">
              <h1
                id="rasa-heading"
                className="font-serif text-[clamp(5rem,10vw,8rem)] font-medium leading-[0.86] tracking-[-0.06em] text-[#D8B96C]"
              >
                {hero.title}
              </h1>
              <Leaf
                aria-hidden="true"
                className="absolute -bottom-1 -right-7 h-8 w-8 rotate-45 text-[#D8B96C] sm:-right-9 sm:h-10 sm:w-10"
                strokeWidth={1.6}
              />
            </div>

            <h2 className="max-w-[570px] font-serif text-[clamp(1.75rem,3.2vw,2.65rem)] leading-[1.14] text-[#FFF7EB]">
              {hero.heading}
            </h2>
            <p className="mt-5 max-w-[550px] text-sm leading-6 text-[#F1E3D8] sm:text-base sm:leading-7">
              {hero.description}
            </p>

            <a
              href={hero.actionHref}
              className="mt-8 inline-flex min-h-14 items-center gap-4 rounded-full border border-[#D8B96C] bg-[#F7EBD1] px-7 py-3 text-sm font-bold tracking-[0.08em] text-[#71343A] shadow-[0_12px_30px_rgba(20,3,5,0.2)] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7EBD1]"
            >
              <span>{hero.actionLabel}</span>
              <ArrowRight aria-hidden="true" size={21} />
            </a>
          </div>
        </div>
      </section>

      <section
        id="rasa-story"
        aria-labelledby="rasa-story-heading"
        className="relative isolate overflow-hidden bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-[clamp(3.5rem,8.7vw,8rem)] lg:py-20"
      >
        <div className="relative z-10 mx-auto grid w-full max-w-[1320px] gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-0">
          <div className="lg:pr-10">
            <div className="mb-6 flex items-center gap-4 text-xs font-bold tracking-[0.3em] text-[#D23C4D] sm:text-sm">
              {story.eyebrow}
              <span className="h-px w-20 bg-[#D23C4D]" />
            </div>

            <h2
              id="rasa-story-heading"
              className="font-serif text-[clamp(2.5rem,4.2vw,4rem)] leading-[1.08] tracking-[-0.035em] text-[#241B19]"
            >
              <span className="block">{story.headingLines[0]}</span>
              <span className="block">{story.headingLines[1]}</span>
              <span className="block italic text-[#D23C4D]">
                {story.headingLines[2]}
              </span>
            </h2>

            <div
              aria-hidden="true"
              className="relative mt-8 aspect-[2.05] max-w-[520px] overflow-hidden"
            >
              <Image
                src="/initiatives/rasa/rasa-handloom-hero-backdrop.webp"
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 1023px) 90vw, 40vw"
                className="object-cover object-[65%_center]"
              />
              <div className="absolute inset-0 " />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-[#D8B96C]">
                <div className="flex items-center gap-2 font-serif text-5xl tracking-[-0.05em] sm:text-6xl">
                  {story.logoLabel}
                  <Leaf
                    className="h-7 w-7 rotate-45 sm:h-8 sm:w-8"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="mt-3 flex items-center gap-3 text-[9px] tracking-[0.3em] sm:text-[10px]">
                  <span className="h-px w-5 bg-current" />
                  {story.initiativeLabel}
                  <span className="h-px w-5 bg-current" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 border-t border-[#B89A7C] pt-7 text-sm leading-[1.7] text-[#000000] sm:text-[15px] lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {story.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>
                {paragraph.map((part, partIndex) =>
                  part.emphasis ? (
                    <strong
                      key={partIndex}
                      className="font-bold text-[#D23C4D]"
                    >
                      {part.text}
                    </strong>
                  ) : (
                    part.text
                  ),
                )}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="rasa-tribute-heading"
        className="bg-[#ffffff] px-5 py-8 sm:px-8 sm:py-12 lg:py-16"
      >
        <h2 id="rasa-tribute-heading" className="sr-only">
          {tribute.heading}
        </h2>
        <Image
          src={tribute.image}
          alt={tribute.imageAlt}
          width={1098}
          height={768}
          sizes="(max-width: 1154px) 92vw, 1098px"
          className="mx-auto block h-auto w-full max-w-[1098px] drop-shadow-[0_18px_40px_rgba(74,38,24,0.12)]"
        />
      </section>
      {/* RaSa product showcase temporarily hidden
      <RasaCollectionCarousel />
      */}
    </>
  );
}
