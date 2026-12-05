"use client";

import Image from "next/image";
import { useState } from "react";
import { Quote } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ourObjectivesPageData } from "@/data/about/ourObjectivesPageData";

const ease = [0.22, 1, 0.36, 1] as const;

type ObjectivePhoto = {
  image: string;
  imageAlt: string;
};

function ObjectiveGallery({
  image,
  previews,
  imageOnRight,
  imageFromLeft,
  index,
  reduceMotion,
}: {
  image: ObjectivePhoto;
  previews: ObjectivePhoto[];
  imageOnRight: boolean;
  imageFromLeft: boolean;
  index: number;
  reduceMotion: boolean;
}) {
  const [main, setMain] = useState(image);
  const [thumbs, setThumbs] = useState(previews);

  function showInCircle(previewIndex: number) {
    const nextMain = thumbs[previewIndex];
    setThumbs((current) =>
      current.map((item, itemIndex) =>
        itemIndex === previewIndex ? main : item,
      ),
    );
    setMain(nextMain);
  }

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : { opacity: 0, x: imageFromLeft ? -75 : 75, scale: 0.94 }
      }
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: reduceMotion ? 0 : 0.9,
        ease,
      }}
      className={`relative mx-auto flex w-full max-w-[480px] items-center justify-center py-4 ${
        imageOnRight ? "lg:order-2" : "lg:order-1"
      }`}
    >
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [1, 1.04, 1],
                rotate: [0, 2, 0],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.2,
        }}
        className="absolute left-[8%] top-1/2 aspect-square w-[68%] -translate-y-1/2 rounded-[46%_54%_51%_49%] bg-[#F8E5E4]"
      />

      <div className="relative flex w-full items-center justify-center gap-3 sm:gap-4">
        <div className="relative aspect-square w-[min(60vw,250px)] shrink-0 overflow-hidden rounded-full border-[6px] border-white bg-[#F5E9E2] shadow-[0_16px_38px_rgba(91,50,42,0.16)] sm:w-[min(54vw,285px)] sm:border-[7px]">
          <Image
            key={main.image}
            src={main.image}
            alt={main.imageAlt}
            fill
            loading={index === 0 ? "eager" : "lazy"}
            sizes="(max-width: 640px) 60vw, 285px"
            className="object-cover object-top"
          />
        </div>

        <div className="flex shrink-0 flex-col gap-2.5 sm:gap-3">
          {thumbs.map((preview, previewIndex) => (
            <button
              key={`${preview.image}-${previewIndex}`}
              type="button"
              aria-label={`Show ${preview.imageAlt} in the large photo`}
              onClick={() => showInCircle(previewIndex)}
              className="relative h-12 w-12 overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_5px_14px_rgba(91,50,42,0.13)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D23C4D] sm:h-[58px] sm:w-[58px]"
            >
              <Image
                src={preview.image}
                alt=""
                fill
                sizes="58px"
                className="object-cover object-top"
              />
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function OurObjectivesPage() {
  const reduceMotion = useReducedMotion();
  const objectives = ourObjectivesPageData.objectives;

  return (
    <div className="font-sans">
      <section
        aria-labelledby="objectives-heading"
        className="relative isolate overflow-hidden bg-[#D23C4D] px-5 pb-10 pt-12 sm:px-8 sm:pb-12 sm:pt-14"
      >
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, 18, 0], y: [0, -12, 0], scale: [1, 1.06, 1] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#D23C4D]/[0.055] blur-[90px]"
        />
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, -14, 0], y: [0, 14, 0], scale: [1, 1.08, 1] }
          }
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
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
            {ourObjectivesPageData.eyebrow}
          </p>
          <h1
            id="objectives-heading"
            className="font-sans text-[clamp(1.75rem,5vw,4rem)] font-bold leading-tight tracking-tight text-[#252525]"
          >
            {ourObjectivesPageData.heading.normal}{" "}
            <span className="text-[#ffffff]">
              {ourObjectivesPageData.heading.highlighted}
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-[680px] text-base leading-7 text-[#ffffff] sm:text-[17px] sm:leading-8">
            {ourObjectivesPageData.description}
          </p>
          <div className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-[#E3A25E]" />
        </motion.div>

        <nav
          aria-label={ourObjectivesPageData.navigationLabel}
          className="relative mx-auto mt-7 flex max-w-[1200px] flex-wrap justify-center gap-2"
        >
          {objectives.map((objective) => (
            <a
              key={objective.id}
              href={`#${objective.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F0E3DE] bg-white/80 px-3 py-2 text-[10px] font-medium text-[#514944] shadow-sm transition-colors hover:border-[#D23C4D]/40 hover:text-[#D23C4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D23C4D] sm:px-4 sm:text-xs"
            >
              <span className="text-[9px] font-bold text-[#D23C4D]">
                {objective.number}
              </span>
              {objective.title}
            </a>
          ))}
        </nav>
      </section>

      <div>
        {objectives.map((objective, index) => {
          const imageOnRight = index % 2 === 0;
          const imageFromLeft = index % 2 === 0;
          const image = objective;
          const previews = [1, 2, 3].map(
            (offset) => objectives[(index + offset) % objectives.length],
          );

          const objectiveText = (
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: imageOnRight ? -24 : 24, y: 12 }
              }
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                ease,
              }}
              className={`mx-auto max-w-[440px] ${
                imageOnRight ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFF0EF] text-[10px] font-bold text-[#D23C4D]">
                  {objective.number}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D23C4D] text-white shadow-[0_6px_14px_rgba(210,60,77,0.2)]">
                  <Quote size={17} fill="currentColor" />
                </span>
              </div>

              <h2
                id={`${objective.id}-heading`}
                className="font-sans text-[clamp(1.7rem,3vw,2.25rem)] font-bold leading-tight tracking-tight text-[#D23C4D]"
              >
                {objective.title}
              </h2>
              <p className="mt-3 max-w-[420px] text-base leading-7 text-[#5D5753] sm:text-[17px] sm:leading-8">
                {objective.description}
              </p>
              <div className="mt-4 h-[2px] w-10 rounded-full bg-[#E3A25E]" />
            </motion.div>
          );

          const objectiveVisual = (
            <ObjectiveGallery
              image={image}
              previews={previews}
              imageOnRight={imageOnRight}
              imageFromLeft={imageFromLeft}
              index={index}
              reduceMotion={Boolean(reduceMotion)}
            />
          );

          return (
            <section
              key={objective.id}
              id={objective.id}
              aria-labelledby={`${objective.id}-heading`}
              className={`relative isolate scroll-mt-28 overflow-hidden ${
                index % 2 === 0 ? "bg-white" : "bg-[#FFFAF6]"
              }`}
            >
              <motion.div
                aria-hidden="true"
                animate={
                  reduceMotion
                    ? undefined
                    : { x: [0, index % 2 === 0 ? 12 : -12, 0], opacity: [0.5, 0.8, 0.5] }
                }
                transition={{
                  duration: 11 + (index % 3) * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`pointer-events-none absolute top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full blur-[90px] ${
                  index % 2 === 0
                    ? "-right-24 bg-[#F0900B]/[0.055]"
                    : "-left-24 bg-[#D23C4D]/[0.045]"
                }`}
              />

              <div
                className={`mx-auto grid min-h-[320px] max-w-[1120px] items-center gap-5 px-5 py-9 sm:px-8 sm:py-11 lg:gap-4 lg:px-12 lg:py-12 ${
                  imageOnRight
                    ? "lg:grid-cols-[0.875fr_1fr]"
                    : "lg:grid-cols-[1fr_0.875fr]"
                }`}
              >
                {objectiveText}
                {objectiveVisual}
              </div>
            </section>
          );
        })}
      </div>

    </div>
  );
}
