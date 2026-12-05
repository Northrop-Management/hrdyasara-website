"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ArrowRight,
  Apple,
  GraduationCap,
  HandHeart,
  Handshake,
  HeartPulse,
  Leaf,
  Palette,
  UsersRound,
} from "lucide-react";

import { coreObjectivesData } from "@/data/home/coreObjectives";

type Objective = (typeof coreObjectivesData.objectives)[number];

const iconMap = {
  "heart-pulse": HeartPulse,
  apple: Apple,
  "graduation-cap": GraduationCap,
  leaf: Leaf,
  "hand-heart": HandHeart,
  palette: Palette,
  handshake: Handshake,
  users: UsersRound,
};

const SPRING_CONFIG = { stiffness: 260, damping: 24, mass: 0.6 };

export default function ObjectiveCard({
  objective,
  index = 0,
}: {
  objective: Objective;
  index?: number;
}) {
  const Icon = iconMap[objective.icon];
  const isRed = objective.color === "red";
  const reduceMotion = useReducedMotion();

  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Zero-re-render cursor tracking for 60fps spotlight + subtle 3D tilt
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const mouseX = useSpring(rawMouseX, { stiffness: 320, damping: 32 });
  const mouseY = useSpring(rawMouseY, { stiffness: 320, damping: 32 });
  const rotateX = useSpring(rawRotateX, SPRING_CONFIG);
  const rotateY = useSpring(rawRotateY, SPRING_CONFIG);

  const accentRgb = isRed ? "210, 60, 77" : "240, 144, 11";
  const secondaryRgb = isRed ? "240, 144, 11" : "210, 60, 77";

  const surfaceSpotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(${accentRgb}, 0.14), rgba(${secondaryRgb}, 0.04) 48%, transparent 78%)`;
  const borderSpotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(${accentRgb}, 0.85), rgba(${secondaryRgb}, 0.35) 50%, transparent 75%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    rawMouseX.set(x);
    rawMouseY.set(y);

    if (!reduceMotion) {
      const normalizedX = (x / rect.width - 0.5) * 2; // -1 to 1
      const normalizedY = (y / rect.height - 0.5) * 2; // -1 to 1
      rawRotateX.set(-normalizedY * 4);
      rawRotateY.set(normalizedX * 4);
    }
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      rawMouseX.set(event.clientX - rect.left);
      rawMouseY.set(event.clientY - rect.top);
    }
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.55,
        delay: reduceMotion ? 0 : Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="group relative h-full rounded-[24px] p-[1.5px] transition-transform duration-300 ease-out hover:-translate-y-1.5 active:scale-[0.99]"
      >
        {/* Base warm hairline border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[24px] bg-[#EFE3DC] transition-opacity duration-300"
        />

        {/* Dynamic cursor-tracking border spotlight */}
        <motion.div
          aria-hidden="true"
          style={{
            background: borderSpotlight,
            opacity: isHovered ? 1 : 0,
          }}
          className="pointer-events-none absolute inset-0 rounded-[24px] transition-opacity duration-300"
        />

        {/* Inner Card Surface */}
        <article
          className={`relative flex h-full min-h-[310px] flex-col overflow-hidden rounded-[22.5px] bg-white p-5 transition-shadow duration-300 sm:min-h-[345px] sm:p-6 ${
            isHovered
              ? isRed
                ? "shadow-[0_20px_45px_rgba(210,60,77,0.14)]"
                : "shadow-[0_20px_45px_rgba(240,144,11,0.16)]"
              : "shadow-[0_6px_22px_rgba(45,25,20,0.05)]"
          }`}
        >
          {/* Dynamic cursor-tracking radial spotlight glow */}
          <motion.div
            aria-hidden="true"
            style={{
              background: surfaceSpotlight,
              opacity: isHovered ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-0 rounded-[22.5px] transition-opacity duration-300"
          />

          {/* Animated Icon Medallion */}
          <div className="relative z-10 mb-5 flex items-start">
            <div className="relative">
              {/* Expanding soft halo on hover */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-1.5 rounded-[20px] opacity-0 blur-md transition-all duration-500 group-hover:scale-110 group-hover:opacity-60 ${
                  isRed ? "bg-[#D23C4D]/30" : "bg-[#F0900B]/30"
                }`}
              />

              <div
                className={`relative flex h-14 w-14 items-center justify-center rounded-[16px] transition-all duration-300 ease-out group-hover:-rotate-6 group-hover:scale-105 sm:h-[62px] sm:w-[62px] sm:rounded-[18px] ${
                  isRed
                    ? "bg-[#FBE9EC] text-[#D23C4D] group-hover:bg-gradient-to-br group-hover:from-[#D23C4D] group-hover:to-[#E85A6B] group-hover:text-white group-hover:shadow-[0_10px_22px_rgba(210,60,77,0.32)]"
                    : "bg-[#FFF0E0] text-[#F0900B] group-hover:bg-gradient-to-br group-hover:from-[#F0900B] group-hover:to-[#F6AD3C] group-hover:text-white group-hover:shadow-[0_10px_22px_rgba(240,144,11,0.32)]"
                }`}
              >
                <Icon
                  strokeWidth={1.8}
                  className="h-7 w-7 transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8"
                />
              </div>
            </div>
          </div>

          {/* Title */}
          <h3 className="relative z-10 font-serif text-[19px] font-bold leading-[1.25] text-[#202025] transition-colors duration-300 sm:text-[21px]">
            {objective.title}
          </h3>

          {/* Description */}
          <p className="relative z-10 mt-2.5 flex-1 text-[13.5px] leading-[1.65] text-[#5D6067] sm:mt-3 sm:text-[14px]">
            {objective.description}
          </p>

          {/* Interactive CTA */}
          <Link
            href={objective.href}
            className={`relative z-10 mt-5 inline-flex h-10 w-fit items-center gap-3 rounded-full border px-4 text-[12.5px] font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 sm:mt-6 sm:h-[42px] sm:gap-3.5 sm:px-5 sm:text-[13px] ${
              isRed
                ? "border-[#D23C4D]/35 bg-[#FFF8F9] text-[#D23C4D] group-hover:border-[#D23C4D] group-hover:bg-[#D23C4D] group-hover:text-white group-hover:shadow-[0_8px_20px_rgba(210,60,77,0.24)] focus-visible:outline-[#D23C4D]"
                : "border-[#F0900B]/40 bg-[#FFFBF5] text-[#C97300] group-hover:border-[#F0900B] group-hover:bg-[#F0900B] group-hover:text-white group-hover:shadow-[0_8px_20px_rgba(240,144,11,0.26)] focus-visible:outline-[#F0900B]"
            }`}
          >
            <span>{coreObjectivesData.labels.learnMore}</span>
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          {/* Animated bottom accent bar drawing left-to-right on hover */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 ${
              isRed
                ? "bg-gradient-to-r from-[#D23C4D] via-[#E85A6B] to-[#F0900B]"
                : "bg-gradient-to-r from-[#F0900B] via-[#F6AD3C] to-[#D23C4D]"
            }`}
          />
        </article>
      </motion.div>
    </motion.div>
  );
}
