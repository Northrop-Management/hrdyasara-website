"use client";

import Image from "next/image";
import { ArrowRight, Music2, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { pehchaanData } from "@/data/initiatives/pehchan/page";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PehchaanSanjaySanjuStory() {
  const reduceMotion = useReducedMotion();
  const story = pehchaanData.stories.sanjaySanju;

  return (
    <section
      aria-labelledby="sanjay-sanju-story-heading"
      className="relative isolate overflow-hidden bg-white px-4 py-8 sm:px-8 sm:py-14 lg:px-14 lg:py-16"
    >
      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-6 sm:gap-10 lg:grid-cols-[0.9fr_1.1fr] xl:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease }}
          className="order-2 relative mx-auto w-full max-w-[340px] px-2 pb-3 pt-2 sm:max-w-[440px] sm:px-5 sm:pb-5 sm:pt-4 lg:order-1"
        >
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-[48%] w-[72%] -translate-x-2 -translate-y-2 rotate-[-8deg] rounded-[42%_28%_22%_36%] bg-[#D23C4D]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 h-[34%] w-[65%] translate-x-2 translate-y-1 rotate-[-7deg] rounded-[25%_30%_40%_22%] bg-[#D86F32]"
          />
          <div className="group relative aspect-[1.05] overflow-hidden rounded-[38px_30px_46px_34px] border-[5px] border-white bg-[#F3E6DC] shadow-[0_18px_44px_rgba(74,42,32,0.15)] sm:aspect-[0.9]">
            <Image
              src={story.image.src}
              alt={story.image.alt}
              fill
              sizes="(max-width: 1023px) 90vw, 38vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </div>
          <div className="absolute -bottom-1 left-0 z-10 flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-white bg-[#F9EFEB] text-[#A93636] shadow-[0_8px_24px_rgba(62,34,28,0.14)] sm:h-[72px] sm:w-[72px]">
            <Music2 aria-hidden="true" size={31} strokeWidth={1.8} />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 52 48"
            className="absolute -right-1 top-0 h-12 w-12 text-[#EFA34D]"
            fill="none"
          >
            <path
              d="M7 25 2 22m17-8-4-9m14 4 2-7"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="4"
            />
          </svg>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.08,
            ease,
          }}
          className="relative z-10 order-1 lg:order-2"
        >
          <div className="mb-4 flex items-center gap-4 text-xs font-bold tracking-[0.25em] text-[#913633] sm:text-sm">
            <span className="h-px w-7 bg-[#D23C4D]" />
            {pehchaanData.stories.eyebrow}
            <span className="h-px w-7 bg-[#D23C4D]" />
          </div>
          <h2
            id="sanjay-sanju-story-heading"
            className="max-w-[660px] font-serif text-[1.65rem] font-semibold leading-[1.04] tracking-tight text-[#30211F] sm:text-[clamp(2rem,3.8vw,3.5rem)]"
          >
            {story.titleLead}{" "}
            <span className="italic text-[#D23C4D]">
              {story.titleHighlight}
            </span>
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 240 24"
            className="mt-2 h-5 w-44 text-[#C9794B]"
            fill="none"
          >
            <path
              d="M4 17C62 3 147 5 236 15"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="5"
            />
          </svg>
          <p className="mt-3 max-w-[650px] text-[13px] leading-5 text-[#393635] sm:mt-4 sm:text-[15px] sm:leading-6">
            {story.paragraphs[0]}
          </p>

          <blockquote className="mt-5 flex max-w-[650px] items-center gap-4 rounded-[24px] bg-[#F8EAE5] px-4 py-3 text-[#A93636] sm:px-5">
            <Music2
              aria-hidden="true"
              className="h-8 w-8 shrink-0"
              strokeWidth={1.8}
            />
            <p className="font-serif text-sm font-semibold italic leading-5 sm:text-base">
              {story.paragraphs[1]}
            </p>
          </blockquote>

          <p className="mt-4 text-[13px] text-[#393635] sm:mt-5 sm:text-[15px]">
            {story.paragraphs[2]}
          </p>
          <a
            href={pehchaanData.media.defaultVideoHref}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full bg-[#B52E32] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_10px_20px_rgba(143,43,37,0.22)] transition hover:bg-[#98262A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D23C4D] sm:mt-6 sm:min-h-12 sm:gap-3 sm:px-7 sm:py-3 sm:text-sm"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#B52E32]">
              <Play aria-hidden="true" size={14} fill="currentColor" />
            </span>
            <span>{story.videoLabel}</span>
            <ArrowRight aria-hidden="true" size={20} />
          </a>
          <Music2
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 right-0 hidden h-28 w-28 rotate-12 text-[#D8815D]/25 sm:block"
            strokeWidth={1.2}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 280 60"
            className="pointer-events-none absolute -bottom-7 right-0 hidden h-14 w-[280px] text-[#D8815D]/25 sm:block"
            fill="none"
          >
            <path
              d="M2 42C62 39 68 8 128 11s67 39 127 26"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M10 55C70 52 76 21 136 24s67 39 127 26"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M18 60C78 57 84 26 144 29s67 30 127 17"
              stroke="currentColor"
              strokeWidth="3"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
