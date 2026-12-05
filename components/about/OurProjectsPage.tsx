"use client";

import Image from "next/image";
import {
  Award,
  HandCoins,
  HandHeart,
  HeartPulse,
  Music2,
  PawPrint,
  Soup,
  Sprout,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ourProjectsPageData } from "@/data/about/ourProjectsPageData";

const ease = [0.22, 1, 0.36, 1] as const;

export default function OurProjectsPage() {
  const reduceMotion = useReducedMotion();
  const { hero, projects } = ourProjectsPageData;

  return (
    <>
      <section
        aria-labelledby="our-projects-page-heading"
        className="relative isolate overflow-hidden bg-[#D23C4D] px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12"
      >
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.1, 1] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/[0.035] blur-[90px]"
        />
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, -22, 0], y: [0, 18, 0], scale: [1, 1.08, 1] }
          }
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="pointer-events-none absolute -bottom-36 -left-20 h-80 w-80 rounded-full bg-[#F0900B]/[0.055] blur-[90px]"
        />
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease }}
          className="relative mx-auto max-w-[1000px] text-center"
        >
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#D23C4D] sm:text-xs">
            {hero.eyebrow}
          </p>
          <h1
            id="our-projects-page-heading"
            className="font-sans text-[clamp(1.75rem,5vw,4rem)] font-bold leading-tight tracking-tight"
          >
            <span className="text-[#252525]">{hero.heading.normal}</span>{" "}
            <span className="text-white">{hero.heading.highlighted}</span>
          </h1>
          <p className="mx-auto mt-3 max-w-[680px] text-base leading-7 text-white sm:text-[17px] sm:leading-8">
            {hero.description}
          </p>
          <div className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-[#E3A25E]" />
        </motion.div>

        <nav
          aria-label="Our projects"
          className="relative mx-auto mt-6 flex max-w-[1000px] flex-wrap justify-center gap-2"
        >
          {projects.slice(0, 7).map((project, index) => (
            <a
              key={project.id}
              href={`#${project.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F0E3DE] bg-white/80 px-3 py-2 text-[10px] font-medium text-[#514944] shadow-sm transition-colors hover:border-[#D23C4D]/40 hover:text-[#D23C4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-xs"
            >
              <span className="text-[9px] font-bold text-[#D23C4D]">
                {String(index + 1).padStart(2, "0")}
              </span>
              {project.title}
            </a>
          ))}
        </nav>
      </section>

      {projects.slice(0, 7).map((project, index) => {
        const titleWords = project.title.split(" ");
        const titleAccent = titleWords.pop() ?? "";
        const imageOnRight = index % 2 === 1;
        const isFoodProject = index === 0;
        const isAwardsProject = project.id === "awards-scholarships";
        const isHearingProject = project.id === "hearing-voiceless";
        const isMusicProject = project.id === "music-arts";
        const isHopeProject = project.id === "hsf-nurture-hope";
        const isWellbeingProject = project.id === "wellbeing";
        const hasWarmBottomPlate =
          isFoodProject || isMusicProject || isWellbeingProject;
        const compactHeading = imageOnRight || isMusicProject;
        const DetailIcon = isFoodProject
          ? HandCoins
          : isAwardsProject
            ? Award
            : isHearingProject
              ? PawPrint
              : isMusicProject
                ? Music2
                : isHopeProject
                  ? Sprout
                  : isWellbeingProject
                    ? HeartPulse
                    : HandHeart;

        return (
          <section
            key={project.id}
            id={project.id}
            aria-labelledby={`${project.id}-heading`}
            className="relative isolate flex min-h-[calc(100svh-10rem)] items-center overflow-hidden bg-[#FFFAF6] px-5 py-10 sm:px-8 sm:py-12 lg:min-h-[calc(100svh-12rem)] lg:px-12 lg:py-10"
          >
            <motion.div
              aria-hidden="true"
              initial={false}
              whileInView={
                reduceMotion
                  ? undefined
                  : { x: [0, -26, 0], y: [0, 20, 0], scale: [1, 1.12, 1] }
              }
              viewport={{ amount: 0.1 }}
              transition={{
                duration: 19,
                repeat: Infinity,
                ease: "easeInOut",
                delay: (index % 3) * 0.4,
              }}
              className="pointer-events-none absolute -right-24 top-8 z-0 h-72 w-72 rounded-full bg-[#D23C4D]/[0.045] blur-[90px]"
            />
            <motion.div
              aria-hidden="true"
              initial={false}
              whileInView={
                reduceMotion
                  ? undefined
                  : { x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.1, 1] }
              }
              viewport={{ amount: 0.1 }}
              transition={{
                duration: 23,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.8 + (index % 3) * 0.4,
              }}
              className="pointer-events-none absolute -bottom-28 -left-24 z-0 h-80 w-80 rounded-full bg-[#F0900B]/[0.05] blur-[90px]"
            />
            <div
              className="relative z-10 mx-auto grid w-full max-w-[1360px] items-center gap-8 lg:grid-cols-2 xl:gap-12"
            >
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: imageOnRight ? 64 : -64, scale: 0.96 }
                }
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduceMotion ? 0 : 0.75, ease }}
                className={`relative mx-auto w-full max-w-[600px] ${
                  imageOnRight
                    ? "pb-5 pl-5 pr-5 pt-5 sm:pb-8 sm:pl-8 sm:pr-8 sm:pt-8 lg:order-2"
                    : "pb-3 pl-5 pt-5 sm:pb-4 sm:pl-8 sm:pt-8"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[66%] w-[54%] rounded-[56px_28px_28px_28px] bg-[#D23C4D]"
                />
                <div
                  aria-hidden="true"
                  className={`absolute bottom-0 right-0 h-[34%] w-[64%] rounded-[30px_38px_58px_30px] ${
                    hasWarmBottomPlate ? "bg-[#F5E5D9]" : "bg-[#D23C4D]"
                  }`}
                />
                <div
                  className={`group relative overflow-hidden border-4 border-white bg-[#F2E4D9] shadow-[0_18px_48px_rgba(70,35,28,0.12)] ${
                    isAwardsProject
                      ? "aspect-[1.1] rounded-[42px_32px_42px_32px] sm:aspect-[1.16] lg:aspect-[1.22]"
                      : "aspect-[1.1] rounded-[42px_32px_42px_32px] sm:aspect-[1.28] lg:aspect-[1.42]"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                    sizes="(max-width: 767px) 90vw, (max-width: 1023px) 75vw, 48vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
                {(isFoodProject || isMusicProject || isWellbeingProject) && (
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 z-10 flex h-[64px] w-[96px] items-center justify-center rounded-[14px_24px_8px_20px] bg-[#D23C4D] text-white shadow-sm sm:h-[76px] sm:w-[112px]"
                  >
                    {isFoodProject ? (
                      <Soup size={44} strokeWidth={1.4} />
                    ) : isMusicProject ? (
                      <Music2 size={44} strokeWidth={1.4} />
                    ) : (
                      <HandHeart size={48} strokeWidth={1.5} />
                    )}
                  </div>
                )}
                {isHearingProject && (
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-1 right-0 z-10 flex h-[64px] w-[88px] items-center justify-center rounded-[24px_8px_20px_8px] bg-[#D23C4D] text-white shadow-sm sm:h-[76px] sm:w-[108px]"
                  >
                    <PawPrint size={48} strokeWidth={1.5} />
                  </div>
                )}
                {isHopeProject && (
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-1 right-0 z-10 flex h-[64px] w-[88px] items-center justify-center rounded-[24px_8px_20px_8px] bg-[#D23C4D] text-white shadow-sm sm:h-[76px] sm:w-[108px]"
                  >
                    <Sprout size={48} strokeWidth={1.5} />
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: imageOnRight ? -28 : 28 }
                }
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.75,
                  delay: reduceMotion ? 0 : 0.08,
                  ease,
                }}
                className={`relative py-2 pl-4 sm:pl-8 ${
                  imageOnRight ? "lg:order-1" : ""
                }`}
              >
                <div className="mb-3 flex items-center gap-5">
                  <p className="inline-flex rounded-full bg-[#F8EAE5] px-6 py-3 text-xs font-semibold tracking-[0.28em] text-[#9F3930] sm:text-sm">
                    OUR PROJECTS
                  </p>
                  {(imageOnRight || isMusicProject) && (
                    <span className="h-px w-24 bg-[#F4DED7]" />
                  )}
                </div>
                <h2
                  id={`${project.id}-heading`}
                  className={`font-sans font-bold leading-[1.04] tracking-tight text-[#252525] ${
                    compactHeading
                    ? "text-[clamp(2rem,2.7vw,3.15rem)]"
                    : "text-[clamp(2rem,3.4vw,3.5rem)]"
                  }`}
                >
                  {titleWords.join(" ")}{" "}
                  <span className="text-[#D23C4D]">{titleAccent}</span>
                </h2>
                <div className="mt-4 h-[4px] w-20 rounded-full bg-[#D23C4D] after:ml-14 after:block after:h-[4px] after:w-9 after:rounded-full after:bg-[#F4DED7]" />

                <div
                  className={`mt-6 grid items-center gap-4 sm:gap-6 ${
                    imageOnRight
                      ? "sm:grid-cols-[96px_1px_minmax(0,1fr)]"
                      : "sm:grid-cols-[96px_minmax(0,1fr)]"
                  }`}
                >
                  <div className="flex h-24 w-24 items-center justify-center rounded-[24px] bg-[#F8EAE5] text-[#D23C4D]">
                    <DetailIcon size={48} strokeWidth={1.35} />
                  </div>
                  {imageOnRight && (
                    <div className="hidden h-full min-h-[180px] w-px bg-[#E8DCD5] sm:block" />
                  )}
                  <p className="max-w-[620px] text-[15px] leading-6 text-[#393635] sm:text-base sm:leading-7">
                    {project.pageDescription}
                  </p>
                </div>
              </motion.div>
            </div>
          </section>
        );
      })}
    </>
  );
}
