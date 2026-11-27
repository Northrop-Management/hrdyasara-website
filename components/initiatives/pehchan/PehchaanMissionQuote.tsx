"use client";

import { Quote } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { pehchaanData } from "@/data/initiatives/pehchan/page";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PehchaanMissionQuote() {
  const reduceMotion = useReducedMotion();
  const { missionQuote } = pehchaanData;

  return (
    <section
      aria-label={missionQuote.ariaLabel}
      className="bg-white px-4 pb-6 pt-3 sm:px-8 sm:pb-12 sm:pt-8 lg:px-14 lg:pb-14 lg:pt-8"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease }}
        className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[26px] bg-[#D23C4D] px-4 py-4 text-white shadow-[0_16px_38px_rgba(140,44,55,0.16)] sm:rounded-[30px] sm:px-9 sm:py-8 lg:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-24 h-56 w-56 rounded-full border border-white/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-14 h-36 w-36 rounded-full bg-white/[0.06]"
        />

        <div className="relative z-10 flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-6">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white sm:h-12 sm:w-12">
            <Quote
              aria-hidden="true"
              size={24}
              className="h-5 w-5 sm:h-6 sm:w-6"
              strokeWidth={2}
            />
          </span>
          <blockquote className="max-w-[980px] text-[13px] font-medium leading-5 sm:text-lg sm:leading-8">
            <span className="sm:hidden">{missionQuote.mobileText}</span>
            <span className="hidden sm:inline">
              {missionQuote.introduction}{" "}
              <span className="font-bold">{missionQuote.emphasis}</span>{" "}
              {missionQuote.conclusion}
            </span>
          </blockquote>
        </div>

        <div
          aria-hidden="true"
          className="relative z-10 ml-1 mt-4 h-[3px] w-14 rounded-full bg-white/55 sm:ml-[72px] sm:mt-5"
        />
      </motion.div>
    </section>
  );
}
