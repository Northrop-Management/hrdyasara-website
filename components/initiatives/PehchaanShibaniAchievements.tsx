"use client";

import {
  ArrowRight,
  Heart,
  Music2,
  Play,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

function LaurelBranch({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 96"
      className={className}
      fill="none"
    >
      <path
        d="M12 88C8 61 19 29 49 8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <path
        d="M13 73c-8-1-12-5-13-11 8 0 12 3 13 11Zm2-15c-8-2-11-7-11-13 8 1 11 5 11 13Zm5-15c-7-4-9-9-7-15 7 3 9 8 7 15Zm8-14c-5-5-6-11-2-16 6 5 7 10 2 16Zm11-11c-2-7 0-12 5-16 3 7 1 12-5 16Zm-22 63c7 0 12 2 15 7-7 2-12 0-15-7Zm6-15c7-1 12 1 16 6-7 3-12 2-16-6Zm8-14c7-3 12-2 17 2-6 5-11 4-17-2Zm10-13c6-4 12-4 17 0-5 6-11 6-17 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function PehchaanShibaniAchievements() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="shibani-achievements-heading"
      className="relative isolate overflow-hidden bg-[#FFFCF9] px-5 py-12 sm:px-8 sm:py-14 lg:px-14 lg:py-16"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 260 140"
        className="pointer-events-none absolute -left-2 top-0 h-32 w-56 text-[#EFA34D]/30 sm:h-36 sm:w-64"
        fill="none"
      >
        <path
          d="M-15 128C43 90 55 42 152-10M-20 102C40 75 82 26 185-16"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 280 150"
        className="pointer-events-none absolute -bottom-3 -right-4 h-32 w-64 text-[#EFA34D]/30 sm:h-36 sm:w-72"
        fill="none"
      >
        <path
          d="M-5 145C73 103 119 35 289 8M35 155C108 112 157 55 303 35"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative mx-auto w-full max-w-[1180px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease }}
          className="relative mx-auto mb-8 flex max-w-[760px] flex-col items-center text-center sm:mb-10"
        >
          <div className="mb-3 flex items-center gap-5 text-xs font-medium tracking-[0.38em] text-[#514944] sm:text-sm">
            <span className="h-px w-8 bg-[#D23C4D]" />
            SHIBANI GHOSH
            <span className="h-px w-8 bg-[#D23C4D]" />
          </div>
          <div className="relative">
            <LaurelBranch className="absolute -left-10 top-0 hidden h-[72px] w-12 text-[#EFA34D] sm:block md:-left-[74px] md:h-20 md:w-14" />
            <h2
              id="shibani-achievements-heading"
              className="font-serif text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-tight text-[#30211F]"
            >
              Achievements &amp;{" "}
              <span className="italic text-[#D23C4D]">Recognition</span>
            </h2>
            <LaurelBranch className="absolute -right-10 top-0 hidden h-[72px] w-12 -scale-x-100 text-[#EFA34D] sm:block md:-right-[74px] md:h-20 md:w-14" />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 220 20"
            className="mt-3 h-5 w-48 text-[#EFA34D]"
            fill="none"
          >
            <path
              d="M5 10h75m60 0h75"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="m110 4 6 6-6 6-6-6 6-6Z"
              fill="currentColor"
            />
          </svg>
        </motion.header>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.08,
            ease,
          }}
          className="mx-auto grid max-w-[960px] items-center gap-5 rounded-[28px] border border-[#EFA34D]/40 bg-white/70 px-5 py-6 shadow-[0_14px_36px_rgba(115,82,38,0.07)] sm:grid-cols-[88px_1px_1fr] sm:gap-6 sm:px-8 sm:py-8"
        >
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F8EAE5] text-[#D23C4D] sm:h-[72px] sm:w-[72px]">
            <Music2 aria-hidden="true" size={43} strokeWidth={1.5} />
          </span>
          <span className="hidden h-[104px] w-px bg-[#EFA34D]/70 sm:block" />
          <p className="text-sm leading-6 text-[#514944] sm:text-[15px] sm:leading-6">
            Shibani has performed at many prestigious sangeet melas, including
            &quot;Tathya Sankriti Doptor,&quot; television programmes across
            Bangla channels, and participated in &quot;Amar Bhupen da,&quot; a
            music reality show in 2019, to name a few. From receiving many
            distinguished awards and recognitions like the &quot;Role Model
            Award&quot; 2019 from the West Bengal Government for being an
            outstanding singer, to winning the &quot;Alaap 2018&quot; music
            title and receiving the Rashtra Gourav Award 2022, she has been a
            winsome girl all through! Not just that, she was ranked 3rd in an
            all-India virtual singing competition organized by Fortune
            Vastushilpa and the famous Pruthviraj Theaters. She was also
            selected as &quot;Election Icon&quot; 2020 of Nadia, West Bengal,
            in the Assembly Election for showcasing her extraordinary musical
            singing talent.
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : 0.12,
            ease,
          }}
          className="mx-auto mt-6 flex w-full max-w-[650px] items-center justify-center gap-3 rounded-full border border-[#EFA34D]/40 bg-[#F8EAE5]/90 px-4 py-3 text-center sm:mt-7 sm:gap-5 sm:px-6"
        >
          <Heart
            aria-hidden="true"
            className="h-7 w-7 shrink-0 text-[#D23C4D]"
            strokeWidth={1.8}
          />
          <span className="hidden h-8 w-px bg-[#EFA34D] sm:block" />
          <p className="font-serif text-sm font-medium italic text-[#4A3526] sm:text-xl">
            Hrdya Sara is blessed to have you Shibani
          </p>
          <Heart
            aria-hidden="true"
            className="h-6 w-6 shrink-0 fill-[#D23C4D] text-[#D23C4D]"
            strokeWidth={1.8}
          />
        </motion.div>

        <div className="mt-6 flex justify-center sm:mt-7">
          <a
            href="https://www.youtube.com/watch?si=iXrPXkjtkXnrzsDk&v=kepPTHIL4_o&feature=youtu.be"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center gap-3 rounded-full bg-gradient-to-r from-[#8F2425] via-[#D23C4D] to-[#EFA34D] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(143,43,37,0.2)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D23C4D] sm:min-h-14 sm:px-8 sm:text-base"
          >
            <span className="flex h-7 w-8 items-center justify-center rounded-md bg-white text-[#D23C4D]">
              <Play aria-hidden="true" size={15} fill="currentColor" />
            </span>
            <span className="border-l border-white/60 pl-5">View On YouTube</span>
            <ArrowRight aria-hidden="true" size={21} />
          </a>
        </div>
      </div>
    </section>
  );
}
