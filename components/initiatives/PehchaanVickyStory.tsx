"use client";

import Image from "next/image";
import {
  ArrowRight,
  Drum,
  Keyboard,
  Music2,
  Play,
  Smile,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const talents = [
  { label: "Singing", Icon: Music2 },
  { label: "Keyboard", Icon: Keyboard },
  { label: "Dholak", Icon: Drum },
  { label: "Humour", Icon: Smile },
];

export default function PehchaanVickyStory() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="vicky-story-heading"
      className="relative isolate overflow-hidden bg-[#FFFCF9] px-5 py-12 sm:px-8 sm:py-14 lg:px-14 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#EFA34D]/[0.08]"
      />
      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] xl:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease }}
          className="relative z-10"
        >
          <div className="mb-4 flex items-center gap-4 text-xs font-bold tracking-[0.25em] text-[#913633] sm:text-sm">
            <span className="h-px w-7 bg-[#D23C4D]" />
            OUR STORIES
            <span className="h-px w-7 bg-[#D23C4D]" />
          </div>
          <h2
            id="vicky-story-heading"
            className="max-w-[640px] font-serif text-[clamp(2rem,3.8vw,3.5rem)] font-semibold leading-[1.04] tracking-tight text-[#6F1919]"
          >
            Vicky
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 240 24"
            className="mt-2 h-5 w-36 text-[#C9794B]"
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
            This is 21 year old Vicky, a musician who lost his eyesight when he
            was just 7 years old. He takes the stage with a bold vision without
            real vision. This multi-talented gem shines at family functions
            through his singing talent while also playing the keyboard and
            dholak with ease. Along with music, he is known for his lively
            sense of humour and his ability to engage the audience with jokes
            and real-life incidents between performances. Hrdya Sara is proud
            to showcase such a multifaceted personality on Pehchaan this week.
          </p>

          <a
            href="https://www.youtube.com/watch?si=iXrPXkjtkXnrzsDk&v=kepPTHIL4_o&feature=youtu.be"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full border border-[#EFA34D] bg-[#8F2425] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(143,43,37,0.22)] transition hover:bg-[#741C1D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D23C4D] sm:px-7"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#8F2425]">
              <Play aria-hidden="true" size={14} fill="currentColor" />
            </span>
            <span>View On YouTube</span>
            <ArrowRight aria-hidden="true" size={20} />
          </a>

          <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
            {talents.map(({ label, Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-[#F2E0CC] bg-[#FBF3EB] px-3 py-2 text-xs font-semibold text-[#514944] shadow-[0_4px_12px_rgba(90,57,38,0.08)] sm:px-4 sm:text-sm"
              >
                <Icon
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.8}
                  className="text-[#A93636]"
                />
                {label}
              </span>
            ))}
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
          className="relative mx-auto w-full max-w-[440px] px-3 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-4"
        >
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-[48%] w-[72%] -translate-x-2 -translate-y-2 rotate-[-8deg] rounded-[42%_28%_22%_36%] bg-[#D23C4D]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 h-[34%] w-[65%] translate-x-2 translate-y-1 rotate-[-7deg] rounded-[25%_30%_40%_22%] bg-[#D86F32]"
          />
          <div className="group relative aspect-[0.9] overflow-hidden rounded-[38px_30px_46px_34px] border-[5px] border-white bg-[#F3E6DC] shadow-[0_18px_44px_rgba(74,42,32,0.15)]">
            <Image
              src="/initiatives/Vicky.png"
              alt="Vicky playing a keyboard"
              fill
              sizes="(max-width: 1023px) 90vw, 38vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 200 70"
            className="pointer-events-none absolute -right-1 -top-1 h-16 w-44 text-[#D9793F]"
            fill="none"
          >
            <path
              d="M2 57C49 7 110 0 169 19c16 5 25 14 29 28"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
            />
          </svg>
          <div className="absolute -bottom-1 right-0 z-10 flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-white bg-[#F9EFEB] text-[#D23C4D] shadow-[0_8px_24px_rgba(62,34,28,0.14)] sm:h-[72px] sm:w-[72px]">
            <Music2 aria-hidden="true" size={31} strokeWidth={1.8} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
