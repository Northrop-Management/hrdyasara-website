import Image from "next/image";
import { Heart, MessageCircle, Sprout, UsersRound } from "lucide-react";
import { selfHelpGroupData } from "@/data/initiatives/self-help-group/page";

export default function SelfHelpGroupPage() {
  const { hero, story, order, groups } = selfHelpGroupData;

  return (
    <>
    <section
      aria-labelledby="self-help-group-heading"
      className="relative isolate flex min-h-[255px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#8E262B_0%,#842229_53%,#722026_100%)] px-5 py-12 sm:min-h-[280px] sm:px-8 lg:min-h-[290px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(190,62,66,0.28),transparent_65%)]"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 180 140"
        className="pointer-events-none absolute -left-2 -top-3 h-28 w-36 text-[#E78678]/40 sm:h-36 sm:w-48"
        fill="currentColor"
      >
        <path
          d="M7 5C29 32 43 58 57 91c9 20 18 34 31 46"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path d="M20 22C13 10 5 9 2 9c0 12 7 20 22 24 2-4 1-8-4-11Z" />
        <path d="M38 43C32 29 24 26 18 26c2 13 10 21 24 24 2-3 0-5-4-7Z" />
        <path d="M51 67C46 53 38 49 32 49c2 13 10 21 24 23 1-3-1-4-5-5Z" />
        <path d="M66 92C63 79 56 74 50 73c0 13 7 22 20 27 2-2 0-5-4-8Z" />
        <path d="M91 38C100 26 109 25 115 27c-4 13-13 20-28 21-1-4 0-7 4-10Z" />
        <path d="M105 64C114 52 123 51 129 54c-5 12-14 19-29 19-1-4 1-6 5-9Z" />
      </svg>

      <div className="relative z-10 flex w-full flex-col items-center pb-8 text-center">
        <div className="mb-3 flex w-full max-w-[410px] items-center justify-center gap-6 sm:gap-10">
          <span className="h-px max-w-[128px] flex-1 bg-[#F0D8C8]/60" />
          <div className="relative h-[66px] w-[96px] shrink-0">
            <Heart
              aria-hidden="true"
              className="absolute left-1/2 top-0 h-12 w-12 -translate-x-1/2 text-[#E99443]"
              strokeWidth={1.8}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 88 46"
              fill="none"
              className="absolute bottom-0 left-1/2 h-[42px] w-[82px] -translate-x-1/2 text-white"
            >
              <g
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
              >
                <circle cx="44" cy="12" r="8" />
                <circle cx="17" cy="18" r="6" />
                <circle cx="71" cy="18" r="6" />
                <path d="M25 43v-4c0-7 8-13 19-13s19 6 19 13v4" />
                <path d="M3 42v-3c0-6 6-11 14-11 4 0 7 1 10 4" />
                <path d="M85 42v-3c0-6-6-11-14-11-4 0-7 1-10 4" />
              </g>
            </svg>
          </div>
          <span className="h-px max-w-[128px] flex-1 bg-[#F0D8C8]/60" />
        </div>

        <h1
          id="self-help-group-heading"
          className="font-sans text-[clamp(1.75rem,5vw,4.2rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-white"
        >
          {hero.title}
        </h1>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[82px] w-full sm:h-[96px]"
      >
        <path
          d="M0 39C145 2 224 15 355 51c106 29 174 57 303 35 111-19 170-54 259-45 99 10 167 57 286 40 95-14 152-53 237-63v92H0V39Z"
          fill="#9E3034"
          fillOpacity=".56"
        />
        <path
          d="M0 73c132-44 234-46 357-13 118 31 180 66 302 40 119-25 168-60 259-47 117 17 166 57 284 32 99-21 153-61 238-66"
          fill="none"
          stroke="#E99443"
          strokeOpacity=".78"
          strokeWidth="3"
        />
        <path
          d="M0 104c227 1 373-5 536-8 165-4 257 8 379 1 104-6 154-31 228-50 115-30 184-19 297-21v84H0Z"
          fill="#F5DDC5"
        />
        <path
          d="M0 105c227 1 373-5 536-8 165-4 257 8 379 1 104-6 154-31 228-50 115-30 184-19 297-21"
          fill="none"
          stroke="#E99443"
          strokeOpacity=".9"
          strokeWidth="3"
        />
      </svg>
    </section>

    <section
      aria-labelledby="self-help-story-heading"
      className="relative isolate overflow-hidden bg-white px-4 pb-12 pt-8 sm:px-7 sm:pb-14 sm:pt-10 lg:px-10 lg:pb-16"
    >
      <Sprout
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-4 h-24 w-24 rotate-45 text-[#F3A26A]/35 sm:right-6 sm:top-8 sm:h-32 sm:w-32"
        strokeWidth={1}
      />

      <div className="relative mx-auto max-w-[1240px]">
        <div className="grid items-stretch gap-4 sm:gap-5 lg:grid-cols-2 lg:gap-6">
          <div className="relative aspect-[1.55] min-h-[220px] overflow-hidden rounded-[20px] border-[5px] border-white shadow-[0_12px_28px_rgba(106,45,24,0.13)] sm:min-h-[260px]">
            <Image
              src={story.banner.image}
              alt={story.banner.imageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              loading="eager"
              className="object-cover object-[center_58%]"
            />
          </div>

          <div className="flex flex-col justify-center rounded-[20px] border border-white/80 bg-white/70 p-5 shadow-[0_12px_28px_rgba(106,45,24,0.08)] sm:p-6 lg:p-7">
            <h2 id="self-help-story-heading" className="sr-only">
              {story.heading}
            </h2>
            <p className="text-[13px] leading-[1.65] text-[#49413E] sm:text-sm sm:leading-[1.7]">
              {story.introduction}
            </p>

            <div className="mt-5 flex items-center gap-4 rounded-2xl bg-[#FFF0E3] px-4 py-4 sm:mt-6 sm:px-5">
              <UsersRound
                aria-hidden="true"
                className="h-9 w-9 shrink-0 text-[#F07835]"
                strokeWidth={1.6}
              />
              <span className="h-12 w-px shrink-0 bg-[#F07835]/50" />
              <p className="text-[12px] leading-5 text-[#514744] sm:text-[13px] sm:leading-6">
                {story.supportStat.introduction}{" "}
                <strong className="font-bold text-[#B51F24]">
                  {story.supportStat.emphasis}
                </strong>{" "}
                {story.supportStat.conclusion}
              </p>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="my-7 flex items-center gap-3 sm:my-8"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F3A26A]/70 to-[#F3A26A]/30" />
          <Sprout
            className="h-5 w-5 rotate-12 text-[#F07835]"
            strokeWidth={1.8}
          />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#F3A26A]/70 to-[#F3A26A]/30" />
        </div>

        <div className="mx-auto max-w-[1080px] rounded-[26px] border border-[#F1EAE5] bg-[#FAF7F4] p-3 shadow-[0_10px_28px_rgba(106,45,24,0.07)] sm:p-4 lg:p-5">
          <div className="grid auto-rows-[128px] grid-cols-2 gap-3 sm:auto-rows-[160px] sm:gap-4 lg:auto-rows-[210px] lg:grid-cols-3">
            {story.journeyPhotos.map((photo) => (
              <figure
                key={photo.src}
                className={`group relative min-h-0 overflow-hidden rounded-[16px] shadow-[0_5px_16px_rgba(106,45,24,0.1)] ${photo.placement}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 639px) 48vw, (max-width: 1023px) 32vw, 31vw"
                  className={`${photo.position} object-cover transition-transform duration-500 group-hover:scale-[1.03]`}
                />
              </figure>
            ))}

            <figure className="relative col-start-2 row-start-2 flex min-h-0 items-center justify-center overflow-hidden rounded-[16px] bg-white p-2 shadow-[0_5px_16px_rgba(106,45,24,0.1)] lg:col-start-2 lg:row-start-2">
              <Image
                src="/initiatives/self-help-group/saras-masala-brand-emblem.webp"
                alt={story.logoAlt}
                fill
                sizes="(max-width: 639px) 96vw, (max-width: 1023px) 64vw, 31vw"
                className="object-contain p-3 sm:p-5"
              />
            </figure>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="my-7 flex items-center gap-3 sm:my-9"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F3A26A]/70 to-[#F3A26A]/30" />
          <Sprout
            className="h-5 w-5 rotate-12 text-[#F07835]"
            strokeWidth={1.8}
          />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#F3A26A]/70 to-[#F3A26A]/30" />
        </div>

        <div className="grid items-center gap-4 sm:gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6">
          <div className="rounded-[20px] border border-white bg-white/75 p-5 shadow-[0_12px_28px_rgba(106,45,24,0.08)] sm:p-6">
            <p className="border-l-[3px] border-[#F07835] pl-4 text-[13px] leading-[1.65] text-[#49413E] sm:text-sm sm:leading-[1.7]">
              {story.milestone}
            </p>
          </div>

          <div className="relative aspect-[1.7] min-h-[210px] overflow-hidden rounded-[20px] border-[5px] border-white shadow-[0_12px_28px_rgba(106,45,24,0.13)] sm:min-h-[270px]">
            <Image
              src={story.milestoneImage}
              alt={story.milestoneImageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-8 rounded-[20px] border border-[#F2DDC9] bg-white/75 px-5 py-6 text-center shadow-[0_10px_24px_rgba(106,45,24,0.07)] sm:mt-10 sm:px-8">
          <h2 className="font-sans text-xl font-bold tracking-tight text-[#A9151B] sm:text-2xl">
            {order.heading}
          </h2>
          <p className="mx-auto mt-2 max-w-[720px] text-sm leading-6 text-[#49413E] sm:text-[15px]">
            {order.description}
          </p>
          <a
            href={order.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full bg-[#D23C4D] px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(210,60,77,0.2)] transition-colors hover:bg-[#B52D40] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D23C4D]"
          >
            <MessageCircle aria-hidden="true" size={17} />
            {order.buttonLabel}
          </a>
        </div>

        <div className="mt-8 grid items-center gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div className="relative aspect-[1.35] min-h-[220px] overflow-hidden rounded-[20px] border-[5px] border-white shadow-[0_12px_28px_rgba(106,45,24,0.13)] sm:min-h-[280px]">
            <Image
              src={groups.image}
              alt={groups.imageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
          <div className="rounded-[20px] border border-white bg-white/75 p-5 shadow-[0_12px_28px_rgba(106,45,24,0.08)] sm:p-6">
            <h2 className="font-sans text-xl font-bold tracking-tight text-[#A9151B] sm:text-2xl">
              {groups.title}
            </h2>
            <p className="mt-3 border-l-[3px] border-[#F07835] pl-4 text-[13px] leading-[1.65] text-[#49413E] sm:text-sm sm:leading-[1.7]">
              {groups.description}
            </p>
          </div>
        </div>
      </div>

    </section>
    </>
  );
}
