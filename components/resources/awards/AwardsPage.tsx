import Image from "next/image";
import { awardsData } from "@/data/resources/awards";

export default function AwardsPage() {
  return (
    <>
      <section
        aria-labelledby="awards-heading"
        className="relative isolate flex min-h-[225px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#A70F24_0%,#B8172A_55%,#921122_100%)] px-5 pb-[68px] pt-9 text-white sm:min-h-[255px] sm:px-8 sm:pb-[78px] sm:pt-11"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(244,111,91,0.2),transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-8 h-48 w-64 -rotate-12 rounded-[45%] bg-[#EC6D58]/20 blur-2xl"
        />
        <div className="relative z-10 mx-auto w-full max-w-[820px] text-center">
          <div className="mb-2 flex items-center justify-center gap-4 text-[10px] font-semibold tracking-[0.3em] text-[#FFF0E5] sm:text-xs">
            <span className="h-px w-8 bg-[#F7B27A]" />
            {awardsData.hero.eyebrow}
            <span className="h-px w-8 bg-[#F7B27A]" />
          </div>
          <h1
            id="awards-heading"
            className="font-serif text-[clamp(1.75rem,5vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
          >
            {awardsData.hero.heading}
          </h1>
          <p className="mx-auto mt-3 max-w-[620px] text-[13px] leading-5 text-[#FFF1E8] sm:text-[15px] sm:leading-6">
            {awardsData.hero.description}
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
        aria-label="Award photographs"
        className="bg-white px-4 pb-16 pt-6 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8"
      >
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
          {awardsData.awards.map((award, index) => (
            <figure
              key={award.src}
              className="overflow-hidden rounded-[22px] border border-[#F3E4D8] bg-[#FFF8F1] shadow-[0_10px_28px_rgba(89,35,27,0.08)]"
            >
              <Image
                src={award.src}
                alt={award.alt}
                width={award.width}
                height={award.height}
                loading={index < 2 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
                sizes="(max-width: 640px) 100vw, 540px"
                className="h-auto w-full object-contain"
              />
              <figcaption className="px-4 py-3 text-center text-sm font-semibold text-[#991522] sm:text-base">
                {award.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
