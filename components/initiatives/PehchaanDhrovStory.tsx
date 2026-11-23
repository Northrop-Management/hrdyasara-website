"use client";

import Image from "next/image";
import { Award, Heart, Palette } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const storyNotes = [
  {
    Icon: Palette,
    text: (
      <>
        Diagnosed with autism at the tender age of two, his love for colours,
        tones, shades, shapes, lines, and textures caught the attention of his
        parents. Encouraged and nurtured by them, he grew up creating
        spectacular paintings, which won him many National and International
        awards and recognitions.
      </>
    ),
  },
  {
    Icon: Award,
    text: (
      <>
        About 150 of his exhibited paintings have already been sold to date, a
        few of which he has donated to social causes too! Standing tall in all
        aspects, Dhrov has totally defied the &apos;disability&apos; label and
        continues to leave an indelible mark through his paintings. HrdyaSara
        is proud to feature such a gem in our Pehchaan series today{" "}
        <Heart
          aria-label="with love"
          className="inline h-4 w-4 fill-[#D23C4D] text-[#D23C4D]"
        />
      </>
    ),
  },
];

export default function PehchaanDhrovStory() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="dhrov-story-heading"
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
          <div className="relative">
            <h2
              id="dhrov-story-heading"
              className="max-w-[660px] font-serif text-[clamp(2rem,3.8vw,3.5rem)] font-semibold leading-[1.04] tracking-tight text-[#30211F]"
            >
              Dhrov, Aged 15 —{" "}
              <span className="italic text-[#D23C4D]">
                A Powerhouse of Talent
              </span>
            </h2>
            <Palette
              aria-hidden="true"
              className="absolute -right-2 top-1 hidden h-14 w-14 text-[#C9794B] xl:block"
              strokeWidth={1.5}
            />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 240 24"
            className="mt-4 h-5 w-48 text-[#C9794B]"
            fill="none"
          >
            <path
              d="M4 17C62 3 147 5 236 15"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="5"
            />
          </svg>

          <div className="mt-6 grid max-w-[650px] gap-4">
            {storyNotes.map(({ Icon, text }, index) => (
              <article
                key={index}
                className="flex items-center gap-4 rounded-[22px] border border-white/80 bg-white/75 px-4 py-4 shadow-[0_8px_24px_rgba(80,52,38,0.07)] sm:gap-5 sm:px-6 sm:py-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8EAE5] text-[#C7663C] sm:h-14 sm:w-14">
                  <Icon aria-hidden="true" size={30} strokeWidth={1.7} />
                </span>
                <span className="hidden h-16 w-px shrink-0 bg-[#E8A24E]/70 sm:block" />
                <p className="text-sm leading-6 text-[#514944] sm:text-[15px] sm:leading-6">
                  {text}
                </p>
              </article>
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
            className="absolute right-0 top-0 h-[48%] w-[72%] translate-x-2 -translate-y-2 rotate-[8deg] rounded-[30%_42%_36%_22%] bg-[#D23C4D]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[34%] w-[65%] -translate-x-2 translate-y-1 rotate-[7deg] rounded-[30%_24%_22%_40%] bg-[#EFA34D]"
          />
          <div className="group relative aspect-[0.9] overflow-hidden rounded-[38px_30px_46px_34px] border-[5px] border-white bg-[#F3E6DC] shadow-[0_18px_44px_rgba(74,42,32,0.15)]">
            <Image
              src="/initiatives/Dhrov.webp"
              alt="Dhrov in a black-and-white portrait"
              fill
              sizes="(max-width: 1023px) 90vw, 38vw"
              className="object-cover object-[center_38%] transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </div>
          <div className="absolute -bottom-1 right-0 z-10 flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-white bg-[#F9EFEB] text-[#D23C4D] shadow-[0_8px_24px_rgba(62,34,28,0.14)] sm:h-[72px] sm:w-[72px]">
            <Palette aria-hidden="true" size={32} strokeWidth={1.8} />
          </div>
          <span
            aria-hidden="true"
            className="absolute -right-1 bottom-2 h-2.5 w-2.5 rounded-full bg-[#EFA34D] shadow-[-14px_-10px_0_2px_#EFA34D,-28px_2px_0_1px_#EFA34D]"
          />
        </motion.div>
      </div>
    </section>
  );
}
