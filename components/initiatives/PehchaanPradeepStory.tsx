"use client";

import Image from "next/image";
import { ArrowRight, Music2, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PehchaanPradeepStory() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="pradeep-story-heading"
      className="relative isolate overflow-hidden bg-[#FFFCF9] px-5 py-12 sm:px-8 sm:py-14 lg:px-14 lg:py-16"
    >
      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] xl:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -36 }}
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
            className="absolute bottom-0 right-0 h-[34%] w-[65%] translate-x-2 translate-y-1 rotate-[-7deg] rounded-[25%_30%_40%_22%] bg-[#D23C4D]"
          />
          <div
            aria-hidden="true"
            className="absolute right-0 top-[42%] h-[24%] w-[13%] translate-x-2 rounded-full bg-[#EFA34D]"
          />
          <div className="group relative aspect-[0.9] overflow-hidden rounded-[38px_30px_46px_34px] border-[5px] border-white bg-[#F3E6DC] shadow-[0_18px_44px_rgba(74,42,32,0.15)]">
            <Image
              src="/initiatives/hrdysara-pehchaan.png"
              alt="Pradeep Kumar singing and playing guitar"
              fill
              sizes="(max-width: 1023px) 90vw, 38vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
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
            id="pradeep-story-heading"
            className="max-w-[640px] font-serif text-[clamp(2rem,3.8vw,3.5rem)] font-semibold leading-[1.04] tracking-tight text-[#8F2B25]"
          >
            Pradeep Kumar
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 240 24"
            className="mt-4 h-5 w-48 text-[#EFA34D]"
            fill="none"
          >
            <path
              d="M4 17C62 3 147 5 236 15"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="5"
            />
          </svg>
          <div className="mt-6 max-w-[640px] border-l-2 border-[#EFA34D] pl-5 sm:pl-7">
            <p className="text-sm leading-6 text-[#514944] sm:text-[15px] sm:leading-[2.1]">
              With the blessings and wishes of the Universe, Hrdya Sara&apos;s
              project &apos;Pehchaan&apos; begins its journey today by
              showcasing the best of talents to a wider audience. Introducing
              our first talent, Pradeep Kumar, who proved that one needs a heart
              full of passion, and not just the eyes, to be an inspiration to
              the World. People like him are the ones with vision, who with
              their divine and beautiful music, dispel every darkness!
            </p>
          </div>
          <a
            href="https://www.youtube.com/watch?si=rUQ7I6kLQ5yZ-FVl&v=w7DRSGi2860&feature=youtu.be"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex min-h-14 items-center gap-4 rounded-full bg-[#B52E32] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(143,43,37,0.22)] transition hover:bg-[#98262A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D23C4D] sm:min-h-[68px] sm:px-8 sm:text-base"
          >
            <span className="flex h-9 w-11 items-center justify-center rounded-lg bg-white text-[#B52E32]">
              <Play aria-hidden="true" size={20} fill="currentColor" />
            </span>
            <span>View On YouTube</span>
            <ArrowRight aria-hidden="true" className="ml-1" size={22} />
          </a>
          <Music2
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 right-0 hidden h-36 w-36 rotate-12 text-[#D8815D]/20 sm:block"
            strokeWidth={1.2}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 280 60"
            className="pointer-events-none absolute -bottom-8 right-0 hidden h-14 w-[280px] text-[#D8815D]/20 sm:block"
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
