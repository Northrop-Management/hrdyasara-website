"use client";

import Image from "next/image";
import { Music2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { pehchaanData } from "@/data/initiatives/pehchan/page";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PehchaanVijayStory() {
  const reduceMotion = useReducedMotion();
  const story = pehchaanData.stories.vijay;

  return (
    <section
      aria-labelledby="vijay-story-heading"
      className="relative isolate overflow-hidden bg-white px-4 py-8 sm:px-8 sm:py-14 lg:px-14 lg:py-16"
    >
      <Music2
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-12 h-24 w-24 rotate-12 text-[#D23C4D]/[0.07] sm:h-32 sm:w-32"
        strokeWidth={1}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-20 h-72 w-72 rounded-full bg-[#D23C4D]/[0.035] blur-[90px]"
      />

      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-6 sm:gap-10 lg:grid-cols-[0.9fr_1.1fr] xl:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -36 }}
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
            className="absolute bottom-0 right-0 h-[34%] w-[65%] translate-x-2 translate-y-1 rotate-[-7deg] rounded-[25%_30%_40%_22%] bg-[#D23C4D]"
          />
          <div className="group relative aspect-[1.05] overflow-hidden rounded-[38px_30px_46px_34px] border-[5px] border-white bg-[#F3E6DC] shadow-[0_18px_44px_rgba(74,42,32,0.15)] sm:aspect-[0.9]">
            <Image
              src={story.image.src}
              alt={story.image.alt}
              fill
              sizes="(max-width: 1023px) 90vw, 38vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </div>
          <div className="absolute bottom-6 left-0 z-10 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white py-1 pl-1 pr-4 shadow-[0_8px_24px_rgba(62,34,28,0.12)] sm:bottom-12 sm:gap-3 sm:py-2 sm:pl-2 sm:pr-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D23C4D] text-white sm:h-12 sm:w-12">
              <Music2
                aria-hidden="true"
                size={23}
                className="h-5 w-5 sm:h-[23px] sm:w-[23px]"
                strokeWidth={1.8}
              />
            </span>
            <span className="text-[13px] font-semibold text-[#393635] sm:text-base">
              {story.badge}
            </span>
          </div>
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
            id="vijay-story-heading"
            className="max-w-[640px] font-serif text-[1.65rem] font-semibold leading-[1.04] tracking-tight text-[#30211F] sm:text-[clamp(2rem,3.8vw,3.5rem)]"
          >
            {story.titleLead}{" "}
            <span className="italic text-[#D23C4D]">
              {story.titleHighlight}
            </span>
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 240 24"
            className="mt-4 h-5 w-48 text-[#E8C9B6]"
            fill="none"
          >
            <path
              d="M4 17C62 3 147 5 236 15"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="5"
            />
          </svg>
          <p className="mt-3 max-w-[640px] text-[13px] leading-5 text-[#514944] sm:mt-4 sm:text-[15px] sm:leading-6">
            {story.paragraphs[0]}
          </p>

          <div className="relative mt-4 aspect-[2.4] min-h-[132px] overflow-hidden rounded-[18px] bg-[#171310] shadow-[0_14px_32px_rgba(42,27,19,0.18)] sm:mt-6 sm:min-h-[150px]">
            <video
              controls
              preload="metadata"
              aria-label={story.videoLabel}
              className="h-full w-full object-cover"
            >
              <source
                src={story.videoSrc}
                type="video/mp4"
              />
              {story.videoFallback}
            </video>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
