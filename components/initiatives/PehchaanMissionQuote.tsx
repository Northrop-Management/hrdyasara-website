"use client";

import { Quote } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PehchaanMissionQuote() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Pehchaan mission"
      className="bg-[#FFFCF9] px-5 pb-10 pt-6 sm:px-8 sm:pb-12 sm:pt-8 lg:px-14 lg:pb-14 lg:pt-8"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease }}
        className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[26px] bg-[#D23C4D] px-6 py-6 text-white shadow-[0_16px_38px_rgba(140,44,55,0.16)] sm:rounded-[30px] sm:px-9 sm:py-8 lg:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-24 h-56 w-56 rounded-full border border-white/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-14 h-36 w-36 rounded-full bg-white/[0.06]"
        />

        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
            <Quote aria-hidden="true" size={28} strokeWidth={2} />
          </span>
          <blockquote className="max-w-[980px] text-base font-medium leading-7 sm:text-lg sm:leading-8">
            Join us in encouraging, motivating, and supporting such talented
            children and individuals at every step of their path to success. In
            the process, let&apos;s not forget that we have to only{" "}
            <span className="font-bold">empathize with them and NOT sympathize!</span>{" "}
            Also, together let&apos;s create the right awareness and
            understanding of the issues that people with disabilities face and
            the great benefits that come from the full inclusion of such people
            in all aspects of our society.
          </blockquote>
        </div>

        <div
          aria-hidden="true"
          className="relative z-10 ml-1 mt-5 h-[3px] w-14 rounded-full bg-white/55 sm:ml-[72px]"
        />
      </motion.div>
    </section>
  );
}
