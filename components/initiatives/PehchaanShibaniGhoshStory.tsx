"use client";

import Image from "next/image";
import {
  ArrowRight,
  GraduationCap,
  Music2,
  Play,
  Radio,
  UsersRound,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const highlights = [
  { label: "B.A. in Vocal Music", Icon: GraduationCap },
  { label: "Associated with All India Radio", Icon: Radio },
  { label: "Worked with Renowned Directors", Icon: UsersRound },
];

export default function PehchaanShibaniGhoshStory() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="shibani-story-heading"
      className="relative isolate overflow-hidden bg-[#FFFCF9] px-5 py-12 sm:px-8 sm:py-14 lg:px-14 lg:py-16"
    >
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
            className="absolute bottom-0 right-0 h-[34%] w-[65%] translate-x-2 translate-y-1 rotate-[-7deg] rounded-[25%_30%_40%_22%] bg-[#D86F32]"
          />
          <div className="group relative aspect-[0.9] overflow-hidden rounded-[38px_30px_46px_34px] border-[5px] border-white bg-[#F3E6DC] shadow-[0_18px_44px_rgba(74,42,32,0.15)]">
            <Image
              src="/initiatives/shibani.png"
              alt="Shibani Ghosh smiling in sunglasses"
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
          className="relative z-10"
        >
          <div className="mb-4 flex items-center gap-4 text-xs font-bold tracking-[0.25em] text-[#913633] sm:text-sm">
            <span className="h-px w-7 bg-[#D23C4D]" />
            OUR STORIES
            <span className="h-px w-7 bg-[#D23C4D]" />
          </div>
          <h2
            id="shibani-story-heading"
            className="max-w-[660px] font-serif text-[clamp(2rem,3.8vw,3.5rem)] font-semibold leading-[1.04] tracking-tight text-[#30211F]"
          >
            Shibani{" "}
            <span className="italic text-[#D23C4D]">Ghosh</span>
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 240 24"
            className="mt-2 h-5 w-48 text-[#EFA34D]"
            fill="none"
          >
            <path
              d="M4 17C62 3 147 5 236 15"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="5"
            />
          </svg>
          <p className="mt-4 max-w-[660px] text-sm leading-6 text-[#393635] sm:text-[15px] sm:leading-6">
            Meet Shibani Ghosh, a visually impaired and mildly autistic young
            girl, who began her musical stage performance at the age of 9!
            Today at 24, she is pursuing her B.A. in Vocal Music from
            Rabindrabharati University, Kolkata, and is associated with All
            India Radio, Akashbani, Kolkata, as its permanent singer. In
            addition, Shibani works with renowned music directors like Ashoke
            Bhadra, Abhishek Das, Amit Anjan, Sujoy Bhattacharya, and Pritam
            Dey in their new musical compositions too.
          </p>

          <div className="mt-7 grid max-w-[650px] grid-cols-3 divide-x divide-[#E8C9B6]">
            {highlights.map(({ label, Icon }) => (
              <div
                key={label}
                className="flex min-w-0 items-center gap-2 px-2 first:pl-0 last:pr-0 sm:gap-3 sm:px-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8EAE5] text-[#A93636] sm:h-12 sm:w-12">
                  <Icon aria-hidden="true" size={25} strokeWidth={1.8} />
                </span>
                <span className="text-[10px] font-semibold leading-tight text-[#393635] sm:text-xs">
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
          <Music2
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 right-0 hidden h-28 w-28 rotate-12 text-[#D8815D]/25 sm:block"
            strokeWidth={1.2}
          />
        </motion.div>
      </div>
    </section>
  );
}
