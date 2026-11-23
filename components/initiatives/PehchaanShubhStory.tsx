"use client";

import Image from "next/image";
import {
  ArrowRight,
  Bike,
  ChefHat,
  Footprints,
  Music2,
  Palette,
  Play,
  Star,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const activities = [
  { label: "Painting", Icon: Palette },
  { label: "Cycling", Icon: Bike },
  { label: "Skating", Icon: Footprints },
  { label: "Keyboard", Icon: Music2 },
  { label: "Cooking", Icon: ChefHat },
  { label: "Modelling", Icon: Star },
];

export default function PehchaanShubhStory() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="shubh-story-heading"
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
            id="shubh-story-heading"
            className="max-w-[640px] font-serif text-[clamp(2rem,3.8vw,3.5rem)] font-semibold leading-[1.04] tracking-tight text-[#30211F]"
          >
            Shubh —{" "}
            <span className="italic text-[#D23C4D]">
              A Powerhouse of Talent
            </span>
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 240 24"
            className="mt-4 h-5 w-48 text-[#E8A24E]"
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
            Little master Shubh Pathak, all of 14, is a powerhouse of talent.
            Hailing from Noida, he was diagnosed with autism at a very young
            age. But that never stopped him from being an achiever. He paints,
            cycles, skates, and plays the keyboard too! His talents have won him
            many prizes in various competitions. He also loves cooking and
            baking, which he finds truly therapeutic. What&apos;s more? He has
            recently started modelling for big brands in India. Happy welcome
            to the HSF family, Shubh.
          </p>

          <div className="mt-6 grid max-w-[650px] grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-6 sm:gap-x-1 sm:gap-y-3">
            {activities.map(({ label, Icon }) => (
              <div
                key={label}
                className="flex min-w-0 flex-col items-center gap-1.5 text-center"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EAE5] text-[#A93636] sm:h-12 sm:w-12">
                  <Icon aria-hidden="true" size={25} strokeWidth={1.8} />
                </span>
                <span className="text-[11px] font-semibold leading-tight text-[#393635] sm:text-xs">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <a
            href="https://www.youtube.com/watch?si=iXrPXkjtkXnrzsDk&v=kepPTHIL4_o&feature=youtu.be"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#D23C4D] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(151,45,48,0.2)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D23C4D] sm:px-8 sm:text-base"
          >
            <Play aria-hidden="true" size={18} fill="currentColor" />
            View on YouTube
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
              src="/initiatives/Shubh-a-powerhouse-of-talent.webp"
              alt="Shubh holding one of his paintings"
              fill
              sizes="(max-width: 1023px) 90vw, 38vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </div>
          <div className="absolute -bottom-1 right-0 z-10 flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-white bg-[#F9EFEB] text-[#D23C4D] shadow-[0_8px_24px_rgba(62,34,28,0.14)] sm:h-[72px] sm:w-[72px]">
            <Palette aria-hidden="true" size={32} strokeWidth={1.8} />
          </div>
          <span
            aria-hidden="true"
            className="absolute -left-1 top-5 h-2.5 w-2.5 rounded-full bg-[#EFA34D] shadow-[14px_10px_0_2px_#EFA34D,28px_-2px_0_1px_#EFA34D]"
          />
        </motion.div>
      </div>
    </section>
  );
}
