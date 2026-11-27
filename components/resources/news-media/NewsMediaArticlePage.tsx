import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Play,
  Sprout,
} from "lucide-react";
import type { NewsMediaStory } from "@/data/resources/newsMedia";

type NewsMediaArticlePageProps = {
  story: NewsMediaStory;
};

export default function NewsMediaArticlePage({
  story,
}: NewsMediaArticlePageProps) {
  const paragraphs = story.articleSections ?? [story.article];
  const galleryColumns =
    story.galleryImages && story.galleryImages.length > 2
      ? "md:grid-cols-2"
      : "md:grid-cols-[0.85fr_1.65fr]";

  return (
    <div className="bg-white">
      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[1180px] items-center gap-2 px-4 py-4 text-xs text-[#725E58] sm:px-7 sm:text-sm lg:px-10"
      >
        <Link href="/" className="transition-colors hover:text-[#B81927]">
          Home
        </Link>
        <ChevronRight aria-hidden="true" size={15} />
        <Link
          href="/resources/news-media"
          className="transition-colors hover:text-[#B81927]"
        >
          News &amp; Media
        </Link>
        <ChevronRight aria-hidden="true" size={15} />
        <span aria-current="page" className="truncate font-medium text-[#A71927]">
          {story.title}
        </span>
      </nav>

      <header className="relative overflow-hidden bg-white px-4 pb-7 pt-5 text-center sm:px-7 sm:pb-9 sm:pt-7">
        <div className="mx-auto flex max-w-[900px] flex-col items-center">
          <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF0D7] text-[#67983B] sm:h-14 sm:w-14">
            <Sprout aria-hidden="true" className="h-7 w-7 sm:h-8 sm:w-8" />
          </span>
          <div className="flex w-full items-center justify-center gap-4 sm:gap-6">
            <span className="h-px w-10 bg-[#F5A33B] sm:w-14" />
            <h1 className="font-serif text-[clamp(2rem,5vw,3.3rem)] font-bold leading-tight text-[#A71927]">
              {story.title}
            </h1>
            <span className="h-px w-10 bg-[#F5A33B] sm:w-14" />
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm text-[#8F3A33]">
            <CalendarDays
              aria-hidden="true"
              className="h-4 w-4 text-[#F36D18]"
            />
            <time dateTime={story.dateTime}>{story.date}</time>
          </div>
        </div>
      </header>

      <section
        aria-label={`${story.title} article`}
        className="bg-white px-4 pb-10 sm:px-7 sm:pb-14 lg:px-10"
      >
        <div className="mx-auto max-w-[1120px]">
          <figure className="relative mx-auto aspect-[1.55/1] max-h-[560px] overflow-hidden rounded-[22px] border-4 border-white bg-[#E8F3FF] shadow-[0_12px_30px_rgba(74,54,46,0.16)] sm:aspect-[1.8/1] sm:rounded-[28px]">
            <Image
              src={story.image}
              alt={story.imageAlt}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1152px) 90vw, 1120px"
              loading="eager"
              className="object-cover"
              style={{ objectPosition: story.imagePosition ?? "center" }}
            />
            {story.videoUrl && (
              <Link
                href={story.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch the ${story.title} video on YouTube`}
                className="group absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#B81927] shadow-[0_6px_20px_rgba(0,0,0,0.3)] transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-[76px] sm:w-[76px]"
              >
                <Play
                  aria-hidden="true"
                  className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8"
                />
              </Link>
            )}
          </figure>

          <article className="mx-auto mt-7 max-w-[1050px] space-y-4 text-[14px] leading-7 text-[#49413E] sm:mt-9 sm:space-y-5 sm:text-[15px] sm:leading-7">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>

          {story.galleryImages && story.galleryImages.length > 0 && (
            <div
              className={`mt-7 grid items-center gap-4 sm:mt-9 sm:gap-5 ${galleryColumns}`}
            >
              {story.galleryImages.map((galleryImage) => (
                <figure
                  key={galleryImage.src}
                  className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-[#F2E6DE] bg-[#F8F8F3] shadow-[0_8px_22px_rgba(74,54,46,0.12)] sm:rounded-[24px]"
                >
                  <Image
                    src={galleryImage.src}
                    alt={galleryImage.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 40vw"
                    className="object-contain"
                  />
                </figure>
              ))}
            </div>
          )}

          <Link
            href="/resources/news-media"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#B81927] underline decoration-[#F58216] decoration-2 underline-offset-4 transition-colors hover:text-[#8F1824] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C51F2D] sm:mt-9"
          >
            Back to News &amp; Media
          </Link>

          {story.externalReadMoreUrl && (
            <div className="mt-8 flex justify-center sm:mt-10">
              <Link
                href={story.externalReadMoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#B81927] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(184,25,39,0.2)] transition-colors hover:bg-[#961622] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C51F2D]"
              >
                Read More
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
