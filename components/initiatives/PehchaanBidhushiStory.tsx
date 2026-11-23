"use client";

import Image from "next/image";
import {
  ArrowRight,
  GraduationCap,
  Keyboard,
  Mic,
  Music2,
  Play,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const talents = [
  { label: "Singing", Icon: Mic },
  { label: "Keyboard", Icon: Keyboard },
  { label: "Academic Excellence", Icon: GraduationCap },
];

export default function PehchaanBidhushiStory() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="bidhushi-story-heading"
      className="relative isolate overflow-hidden bg-[#FFFCF9] px-5 py-12 sm:px-8 sm:py-14 lg:px-14 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#D23C4D]/[0.07]"
      />
      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] xl:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease }}
          className="relative mx-auto w-full max-w-[440px] px-3 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-4"
        >
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-[48%] w-[72%] -translate-x-2 -translate-y-2 rotate-[-8deg] rounded-[42%_28%_22%_36%] bg-[#D23C4D]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 h-[34%] w-[65%] translate-x-2 translate-y-1 rotate-[-7deg] rounded-[25%_30%_40%_22%] bg-[#EFA34D]"
          />
          <div className="group relative aspect-[0.9] overflow-hidden rounded-[38px_30px_46px_34px] border-[5px] border-white bg-[#F3E6DC] shadow-[0_18px_44px_rgba(74,42,32,0.15)]">
            <Image
              src="/initiatives/annual-day-1.png"
              alt="Bidhushi seated in her wheelchair at an event"
              fill
              sizes="(max-width: 1023px) 90vw, 38vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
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
          <div className="absolute -bottom-1 right-0 z-10 flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-white bg-[#F9EFEB] text-[#D23C4D] shadow-[0_8px_24px_rgba(62,34,28,0.14)] sm:h-[72px] sm:w-[72px]">
            <Music2 aria-hidden="true" size={31} strokeWidth={1.8} />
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
          className="relative z-10"
        >
          <div className="mb-4 flex items-center gap-4 text-xs font-bold tracking-[0.25em] text-[#913633] sm:text-sm">
            <span className="h-px w-7 bg-[#D23C4D]" />
            OUR STORIES
            <span className="h-px w-7 bg-[#D23C4D]" />
          </div>
          <h2
            id="bidhushi-story-heading"
            className="max-w-[660px] font-serif text-[clamp(2rem,3.8vw,3.5rem)] font-semibold italic leading-[1.04] tracking-tight text-[#8F2B25]"
          >
            Bidhushi
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 240 24"
            className="mt-2 h-5 w-36 text-[#B53836]"
            fill="none"
          >
            <path
              d="M4 17C62 3 147 5 236 15"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="5"
            />
          </svg>
          <p className="mt-4 max-w-[650px] text-sm leading-6 text-[#514944] sm:text-[15px] sm:leading-6">
            Our 14 year old young lady loves to sing and plays the keyboard.
            Bidhushi was also the first child to receive Sara&apos;s award for
            academic excellence.
          </p>

          <div className="mt-7 grid max-w-[590px] grid-cols-3 divide-x divide-[#E8C9B6]">
            {talents.map(({ label, Icon }) => (
              <div
                key={label}
                className="flex min-w-0 flex-col items-center gap-2 px-2 text-center first:pl-0 last:pr-0 sm:gap-2.5 sm:px-4"
              >
                <Icon
                  aria-hidden="true"
                  className="h-8 w-8 text-[#A93636] sm:h-10 sm:w-10"
                  strokeWidth={1.7}
                />
                <span className="text-[11px] font-semibold leading-tight text-[#393635] sm:text-sm">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <a
            href="https://www.youtube.com/watch?si=iXrPXkjtkXnrzsDk&v=kepPTHIL4_o&feature=youtu.be"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#B52E32] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(143,43,37,0.22)] transition hover:bg-[#98262A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D23C4D] sm:px-7"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#B52E32]">
              <Play aria-hidden="true" size={14} fill="currentColor" />
            </span>
            <span>View On YouTube</span>
            <ArrowRight aria-hidden="true" size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
