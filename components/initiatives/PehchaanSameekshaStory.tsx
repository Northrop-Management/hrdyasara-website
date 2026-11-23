"use client";

import Image from "next/image";
import {
  ArrowRight,
  Drum,
  Footprints,
  Heart,
  Keyboard,
  Music2,
  Play,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const talents = [
  { label: "Congo Drums", Icon: Drum },
  { label: "Keyboard", Icon: Keyboard },
  { label: "Dholak", Icon: Drum },
  { label: "Kathak Dance", Icon: Footprints },
];

export default function PehchaanSameekshaStory() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="sameeksha-story-heading"
      className="relative isolate overflow-hidden bg-[#FFFCF9] px-5 py-12 sm:px-8 sm:py-14 lg:px-14 lg:py-16"
    >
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
            id="sameeksha-story-heading"
            className="max-w-[640px] font-serif text-[clamp(2rem,3.8vw,3.5rem)] font-semibold italic leading-[1.04] tracking-tight text-[#8F2B25]"
          >
            Sameeksha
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
          <p className="mt-4 max-w-[650px] text-sm leading-6 text-[#393635] sm:text-[15px] sm:leading-6">
            Sameeksha is a remarkable individual who embodies resilience and
            creativity. Dealing with the challenges of having ADHD, mild
            autism, and an intellectual disability, she showcases her
            extraordinary talents with grace and determination. Her musical
            prowess is awe-inspiring, as she effortlessly masters instruments
            like the congo, keyboard, drums, and dholak. Beyond her musical
            abilities, Sameeksha&apos;s artistry extends to dance, where she
            excels as a skilled Kathak dancer. Her performances have graced
            numerous stages, demonstrating her exceptional skills and
            unwavering spirit. Sameeksha&apos;s journey shows how embracing
            one&apos;s unique qualities can lead to incredible achievements and
            an enriched life, setting an example for others.
          </p>

          <div className="mt-6 grid max-w-[650px] grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4 sm:gap-x-2">
            {talents.map(({ label, Icon }) => (
              <div
                key={label}
                className="flex min-w-0 flex-col items-center gap-1.5 text-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8EAE5] text-[#A93636] sm:h-14 sm:w-14">
                  <Icon aria-hidden="true" size={28} strokeWidth={1.8} />
                </span>
                <span className="text-[11px] font-semibold leading-tight text-[#393635] sm:text-xs">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <blockquote className="mt-6 flex max-w-[650px] items-center gap-4 rounded-full bg-[#F8EAE5] px-4 py-3 text-[#A93636] sm:px-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2DCD4]">
              <Heart
                aria-hidden="true"
                className="h-7 w-7 fill-[#A93636] text-[#A93636]"
                strokeWidth={1.8}
              />
            </span>
            <span className="hidden h-9 w-px shrink-0 bg-[#B53836]/60 sm:block" />
            <p className="font-serif text-sm font-semibold italic leading-5 sm:text-base">
              Hrdya Sara is happy to have you dear Sameeksha
            </p>
            <Heart
              aria-hidden="true"
              className="h-5 w-5 shrink-0 fill-[#A93636] text-[#A93636]"
            />
          </blockquote>

          <a
            href="https://www.youtube.com/watch?si=iXrPXkjtkXnrzsDk&v=kepPTHIL4_o&feature=youtu.be"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#B52E32] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(143,43,37,0.22)] transition hover:bg-[#98262A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D23C4D] sm:px-7"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#B52E32]">
              <Play aria-hidden="true" size={14} fill="currentColor" />
            </span>
            <span>View On YouTube</span>
            <ArrowRight aria-hidden="true" size={20} />
          </a>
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
            className="absolute right-0 top-0 h-[48%] w-[72%] translate-x-2 -translate-y-2 rotate-[8deg] rounded-[30%_42%_36%_22%] bg-[#D23C4D]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[34%] w-[65%] -translate-x-2 translate-y-1 rotate-[7deg] rounded-[30%_24%_22%_40%] bg-[#EFA34D]"
          />
          <div className="group relative aspect-[0.9] overflow-hidden rounded-[38px_30px_46px_34px] border-[5px] border-white bg-[#F3E6DC] shadow-[0_18px_44px_rgba(74,42,32,0.15)]">
            <Image
              src="/initiatives/Sameeksha.png"
              alt="Sameeksha seated and smiling"
              fill
              sizes="(max-width: 1023px) 90vw, 38vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </div>
          <div className="absolute -bottom-1 right-0 z-10 flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-white bg-[#F9EFEB] text-[#A93636] shadow-[0_8px_24px_rgba(62,34,28,0.14)] sm:h-[72px] sm:w-[72px]">
            <Music2 aria-hidden="true" size={31} strokeWidth={1.8} />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 52 48"
            className="absolute -left-1 top-0 h-12 w-12 text-[#EFA34D]"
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
      </div>
    </section>
  );
}
