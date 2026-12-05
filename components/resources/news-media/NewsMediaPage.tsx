import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { newsMediaData } from "@/data/resources/newsMedia";

export default function NewsMediaPage() {
  return (
    <>
      <section
        aria-labelledby="news-media-heading"
        className="relative isolate flex min-h-[285px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#C82332_0%,#B30D24_58%,#991124_100%)] px-5 pb-20 pt-10 text-white sm:min-h-[320px] sm:px-8 sm:pb-24 sm:pt-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(244,111,91,0.24),transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-16 h-48 w-64 -rotate-12 rounded-[45%] bg-[#EC6D58]/15 blur-2xl"
        />
        <div className="relative z-10 mx-auto w-full max-w-[900px] text-center">
          <div className="mb-3 flex items-center justify-center gap-4 text-[11px] font-semibold tracking-[0.28em] text-[#FFF0E5] sm:text-xs">
            <span className="h-px w-8 bg-[#F7B27A]" />
            {newsMediaData.hero.eyebrow}
            <span className="h-px w-8 bg-[#F7B27A]" />
          </div>
          <h1
            id="news-media-heading"
            className="text-[clamp(1.75rem,5vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.035em]"
          >
            {newsMediaData.hero.heading}
          </h1>
          <p className="mx-auto mt-4 max-w-[670px] text-sm leading-6 text-[#FFF1E8] sm:text-base sm:leading-7">
            {newsMediaData.hero.description}
          </p>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[78px] w-full sm:h-[96px]"
        >
          <path
            d="M0 68C137 1 291 17 434 66c148 51 276 39 414-4 141-45 266-50 386-4 97 37 149 31 206 4v68H0Z"
            fill="#F58232"
          />
          <path
            d="M0 88C143 17 298 30 439 76c151 49 270 34 408-6 141-41 268-43 389 4 91 35 149 29 204 8v48H0Z"
            fill="#ffffff"
          />
        </svg>
      </section>

      <section
        aria-label="News and media stories"
        className="relative overflow-hidden bg-white px-4 pb-20 pt-7 sm:px-7 sm:pt-9 lg:px-10 lg:pb-24"
      >
        <div className="relative z-10 mx-auto max-w-[1240px]">
          {newsMediaData.stories.length > 0 ? (
            <div className="grid items-stretch gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
              {newsMediaData.stories.map((story, index) => (
                <article
                  key={story.id}
                  aria-labelledby={`news-story-${story.id}`}
                  className="flex h-full flex-col overflow-hidden rounded-[21px] border border-[#F6D2BF] bg-white shadow-[0_10px_26px_rgba(89,35,27,0.08)] sm:rounded-[24px]"
                >
                  <Link
                    href={`/resources/news-media/${story.id}`}
                    aria-label={`${newsMediaData.readMoreLabel}: ${story.title}`}
                    className="group flex h-full flex-col p-3.5 outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#C51F2D] sm:p-4"
                  >
                    <div className="relative aspect-[1.55/1] overflow-hidden rounded-[15px] bg-[#F4E5DC] sm:rounded-[17px]">
                      <Image
                        src={story.image}
                        alt={story.imageAlt}
                        fill
                        loading={index < 2 ? "eager" : "lazy"}
                        sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        style={{
                          objectPosition: story.imagePosition ?? "center",
                        }}
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[#F58216] px-3.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                        {story.categoryLabel}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-1.5 pb-1 pt-4 sm:px-2 sm:pt-5">
                      <div className="flex items-center gap-2.5 text-[12px] font-medium text-[#8F3A33] sm:text-[13px]">
                        <CalendarDays
                          aria-hidden="true"
                          className="h-[18px] w-[18px] shrink-0 text-[#F36D18]"
                          strokeWidth={2}
                        />
                        <time dateTime={story.dateTime}>{story.date}</time>
                      </div>
                      <h2
                        id={`news-story-${story.id}`}
                        className="mt-2.5 text-[19px] font-bold leading-tight tracking-[-0.025em] text-[#B81927] sm:text-[21px]"
                      >
                        {story.title}
                      </h2>
                      <p className="mt-2.5 text-[13px] leading-[1.55] text-[#48413F] sm:text-sm sm:leading-[1.6]">
                        {story.description}
                      </p>

                      <span className="mt-auto flex w-fit items-center gap-2 border-b-2 border-[#F58216] pt-5 pb-1 text-[13px] font-bold text-[#BF1E27] transition-colors group-hover:text-[#8F1824] sm:text-sm">
                        {newsMediaData.readMoreLabel}
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          strokeWidth={1.8}
                        />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-[#F6D2BF] bg-white px-5 py-8 text-center text-sm text-[#6A5650]">
              {newsMediaData.emptyState}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
