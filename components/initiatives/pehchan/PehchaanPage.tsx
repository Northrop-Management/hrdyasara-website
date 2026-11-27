import Image from "next/image";
import { Heart, Leaf, Star, UsersRound } from "lucide-react";
import PehchaanMissionQuote from "./PehchaanMissionQuote";
import PehchaanVijayStory from "./PehchaanVijayStory";
import PehchaanShubhStory from "./PehchaanShubhStory";
import PehchaanShettyStory from "./PehchaanShettyStory";
import PehchaanDhrovStory from "./PehchaanDhrovStory";
import PehchaanPradeepStory from "./PehchaanPradeepStory";
import PehchaanDevanshStory from "./PehchaanDevanshStory";
import PehchaanBidhushiStory from "./PehchaanBidhushiStory";
import PehchaanVickyStory from "./PehchaanVickyStory";
import PehchaanSanjaySanjuStory from "./PehchaanSanjaySanjuStory";
import PehchaanShreyanStory from "./PehchaanShreyanStory";
import PehchaanShibaniGhoshStory from "./PehchaanShibaniGhoshStory";
import PehchaanShibaniAchievements from "./PehchaanShibaniAchievements";
import PehchaanSameekshaStory from "./PehchaanSameekshaStory";
import { pehchaanData } from "@/data/initiatives/pehchan/page";

const highlightIcons = {
  star: Star,
  users: UsersRound,
  leaf: Leaf,
};

export default function PehchaanPage() {
  const { hero } = pehchaanData;

  return (
    <>
      <section
        aria-labelledby="pehchaan-heading"
        className="relative isolate flex min-h-0 items-center overflow-hidden bg-white px-4 pb-12 pt-8 sm:min-h-[calc(100svh-7rem)] sm:px-8 sm:pb-24 sm:pt-12 lg:min-h-[calc(100svh-8rem)] lg:px-14 lg:pb-20 lg:pt-10"
      >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-32 h-80 w-80 rounded-full bg-[#D23C4D]/10 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-20 h-72 w-72 rounded-full bg-[#F0900B]/[0.08] blur-[90px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] items-center gap-7 sm:gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-16">
        <div className="relative z-10">
          <div className="mb-4 flex items-center gap-4 text-xs font-bold tracking-[0.3em] text-[#A93636] sm:mb-5 sm:text-sm">
            <span className="h-px w-14 bg-[#D23C4D]" />
            {hero.eyebrow}
          </div>

          <div className="relative mb-7 w-fit">
            <h1
              id="pehchaan-heading"
              className="font-serif text-[clamp(3rem,8vw,7.25rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-[#D23C4D] sm:text-[clamp(4rem,8vw,7.25rem)]"
            >
              {hero.title}
            </h1>
            <Heart
              aria-hidden="true"
              className="absolute -right-12 -top-5 h-12 w-12 rotate-12 text-[#F0A04B] sm:-right-16 sm:h-16 sm:w-16"
              strokeWidth={1.8}
            />
            <span
              aria-hidden="true"
              className="absolute -right-16 -top-8 h-2 w-2 rounded-full bg-[#F0A04B] sm:-right-20"
            />
            <span
              aria-hidden="true"
              className="absolute -right-20 top-0 h-2 w-2 rounded-full bg-[#F0A04B] sm:-right-24"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 310 28"
              className="absolute -bottom-5 left-[22%] h-6 w-[58%] text-[#F0A04B]"
              fill="none"
            >
              <path
                d="M4 21C75 2 153 4 222 14C258 19 284 18 306 12"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="5"
              />
            </svg>
          </div>

          <p className="max-w-[700px] text-[13px] leading-5 text-[#393635] sm:text-base sm:leading-7">
            {hero.introduction}
          </p>

          <div className="mt-4 max-w-[680px] rounded-r-[24px] border-l-4 border-[#D23C4D] bg-[#F9EFEB] px-4 py-2 sm:mt-6 sm:px-5 sm:py-3">
            <p className="text-[13px] leading-5 text-[#393635] sm:text-base sm:leading-7">
              <span className="font-bold text-[#B53836]">
                {hero.calloutLead}
              </span>{" "}
              {hero.callout}
            </p>
          </div>

          <div className="mt-6 grid max-w-[720px] grid-cols-3 divide-x divide-[#D23C4D]/50 sm:mt-8">
            {hero.highlights.map(({ title, subtitle, icon }) => {
              const Icon = highlightIcons[icon];

              return (
                <div
                  key={title}
                  className="flex min-w-0 flex-col items-center gap-2 px-1 py-3 text-center sm:flex-row sm:justify-center sm:gap-3 sm:px-4 sm:text-left sm:first:pl-0 sm:last:pr-0"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F8EAE5] text-[#D23C4D] sm:h-14 sm:w-14">
                    <Icon
                      aria-hidden="true"
                      size={24}
                      className="sm:h-[34px] sm:w-[34px]"
                      strokeWidth={1.7}
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold leading-tight text-[#A93636] sm:text-base sm:leading-normal">
                      {title}
                    </span>
                    <span className="block text-[10px] leading-tight text-[#514944] sm:text-sm sm:leading-normal">
                      {subtitle}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[360px] pb-3 pt-2 sm:max-w-[520px] sm:pb-7 sm:pt-4">
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-12 h-52 w-52 rounded-full bg-[#D23C4D]/[0.09]"
          />
          <div className="relative mx-auto aspect-[0.95] w-[min(100%,360px)] overflow-hidden rounded-t-[50%] border-[5px] border-[#F6DDB6] bg-[radial-gradient(ellipse_at_50%_25%,#fffdf9_0%,#f7eee3_68%,#f1e2d0_100%)] shadow-[0_24px_70px_rgba(114,72,43,0.16)] sm:aspect-[0.82] sm:w-[min(100%,480px)]">
            <div className="absolute inset-x-7 top-5 bottom-[34%]">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                preload
                sizes="(max-width: 1023px) 90vw, 40vw"
                className="object-contain mix-blend-multiply"
              />
            </div>

            <div className="absolute inset-x-0 bottom-[13%] z-10 text-center">
              <p               className="font-serif text-3xl leading-none tracking-tight text-[#171717] sm:text-5xl">
                {hero.logo.title}
              </p>
              <span               className="mx-auto mt-1 block h-1 w-28 -rotate-1 rounded-full bg-[#4299E8] sm:w-36" />
              <p className="mt-1 text-sm font-medium text-[#252525] sm:text-base">
                {hero.logo.subtitle}
              </p>
              <p className="mt-4 text-[11px] text-[#393635] sm:mt-5 sm:text-sm">
                {hero.logo.initiativeLabel}
              </p>
              <p className="mx-auto mt-1 w-fit bg-[#171717] px-2 py-1 text-lg font-black tracking-[0.08em] text-white sm:text-2xl">
                {hero.logo.foundationName}
                <span className="text-[#D23C4D]">♥</span>
                {hero.logo.foundationSuffix}
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="relative z-10 mx-auto -mt-2 h-16 w-[86%] rounded-[50%] border border-white/80 bg-[linear-gradient(180deg,#fffdfa_0%,#f8eee2_55%,#e9d4bd_100%)] shadow-[0_18px_28px_rgba(90,57,38,0.17)] sm:h-[76px]"
          />
          <Leaf
            aria-hidden="true"
            className="absolute -bottom-2 -left-5 h-20 w-20 rotate-[-28deg] text-[#EACAA8]"
            strokeWidth={1}
          />
        </div>
      </div>

      </section>
      <PehchaanMissionQuote />
      <PehchaanVijayStory />
      <PehchaanShubhStory />
      <PehchaanShettyStory />
      <PehchaanDhrovStory />
      <PehchaanPradeepStory />
      <PehchaanDevanshStory />
      <PehchaanBidhushiStory />
      <PehchaanVickyStory />
      <PehchaanSanjaySanjuStory />
      <PehchaanShreyanStory />
      <PehchaanShibaniGhoshStory />
      <PehchaanShibaniAchievements />
      <PehchaanSameekshaStory />
    </>
  );
}
