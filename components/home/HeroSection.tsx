
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Heart,
  BookOpen,
  Globe2,
} from "lucide-react";

import HeroDecorations from "./HeroDecorations";
import HeroInfoCards from "./HeroInfoCards";
import { homepageContent } from "@/data/home/homepage";

export default function HeroSection() {
  const { hero } = homepageContent;

  return (
    <section className="relative isolate overflow-x-clip bg-white">
      <div className="relative bg-[#FFFAF6]">
        <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-10 sm:px-8 sm:pb-[140px] sm:pt-16 lg:px-12 lg:pt-20">
        <div className="relative isolate pb-10 md:pb-20">
          <HeroDecorations />

          {/* HERO TWO COLUMN LAYOUT */}
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1.08fr_0.92fr] md:gap-8 lg:gap-16">

          {/* LEFT CONTENT */}
          <div className="hero-fade-up">

            {/* Small label */}
            <div className="mb-4 hidden items-center gap-2 rounded-full border border-[#f0900b]/25 bg-[#f0900b]/10 px-3 py-1.5 text-[11px] font-medium text-[#f0900b] sm:mb-6 sm:inline-flex sm:px-4 sm:py-2 sm:text-xs">
              <span className="text-[#f0900b]">✦</span>
              {hero.eyebrow}
            </div>

            {/* Main Heading */}
            <h1 className="max-w-[680px] font-serif text-[clamp(2.25rem,8vw,3rem)] leading-[1.08] tracking-[-0.035em] text-[#252020] md:text-[clamp(2.6rem,4.2vw,4.8rem)] md:leading-[1.1]">
              {hero.heading.before}{" "}
              <span className="italic text-[#f0900b]">
                {hero.heading.highlight}
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-[560px] text-[14px] leading-6 text-[#655D58] sm:mt-6 sm:text-[15px] sm:leading-7 md:text-[16px]">
              {hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4">

              <Link
                href={hero.actions.donate.href}
                className="inline-flex h-11 w-full items-center justify-center gap-1 rounded-full bg-[#f0900b] px-1.5 text-[11px] font-semibold text-white shadow-sm transition-all duration-300 hover:brightness-95 hover:shadow-lg sm:h-12 sm:w-auto sm:gap-2 sm:px-6 sm:text-sm sm:hover:-translate-y-1"
              >
                <Heart size={13} fill="currentColor" />
                {hero.actions.donate.label}
              </Link>

              <Link
                href={hero.actions.explore.href}
                className="inline-flex h-11 w-full items-center justify-center gap-1 rounded-full border border-[#E7DCD2] bg-white px-1.5 text-[11px] font-medium text-[#302B28] transition-all duration-300 hover:border-[#f0900b] hover:text-[#f0900b] sm:h-12 sm:w-auto sm:gap-2 sm:px-6 sm:text-sm sm:hover:-translate-y-1"
              >
                <BookOpen size={13} />
                {hero.actions.explore.label}
                <ArrowUpRight size={13} />
              </Link>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="hero-fade-in relative mx-auto w-full max-w-[400px] md:mt-16 md:max-w-[440px]">
            <div className="hero-float-slow absolute -left-[7%] top-[-9%] h-[76%] w-[76%] rounded-[48%_52%_42%_58%/46%_40%_60%_54%] bg-[#F2B2A2]/85" />
            <div className="hero-float-reverse absolute -right-[9%] top-[14%] h-[60%] w-[58%] rounded-full bg-[#F5D39F]/90" />

            {/* Image frame */}
            <div className="relative z-10 rounded-[26px] border border-[#EBD6C4] bg-[#eadada] p-2.5 shadow-[0_20px_60px_rgba(170,111,65,0.12)]">
              <div className="relative aspect-[1.08/1] overflow-hidden rounded-[19px]">
                <Image
                  src={hero.image.src}
                  alt={hero.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover sm:transition-transform sm:duration-700 sm:hover:scale-105"
                />

                <div className="hero-float-slow absolute bottom-2.5 left-[4%] right-[4%] rounded-xl border border-[#F0E2D4] bg-white/95 px-3 py-2.5 shadow-xl backdrop-blur-md sm:bottom-3 sm:left-[5%] sm:right-[5%] sm:px-4 sm:py-3">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <Globe2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#f0900b]"
                    />

                    <div>
                      <p className="text-[11px] font-medium leading-4 text-[#554A43] sm:text-xs sm:leading-5">
                        “{hero.quote.text}”
                      </p>

                      <span className="mt-1 block text-[10px] text-[#f0900b] sm:text-[11px]">
                        — {hero.quote.attribution}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>

        </div>
      </div>

      {/* BOTTOM TWO IMAGE CARDS */}
      <div className="relative z-10 mx-auto -mt-20 max-w-[1440px] px-4 pb-10 sm:-mt-[105px] sm:px-8 sm:pb-12 lg:px-12">
          <HeroInfoCards />
      </div>
    </section>
  );
}
