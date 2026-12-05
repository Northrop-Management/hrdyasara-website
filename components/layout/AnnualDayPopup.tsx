"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Images, X } from "lucide-react";

const POPUP_STORAGE_KEY = "hrdyasara_annual_day_2025_26_popup_seen";
const POPUP_DELAY_MS = 3000;

export default function AnnualDayPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isHomePage = pathname === "/";

  const dismiss = useCallback(() => {
    setIsOpen(false);
    try {
      window.sessionStorage.setItem(POPUP_STORAGE_KEY, "1");
    } catch {
      // Ignore storage restrictions in private browsing modes
    }
  }, []);

  useEffect(() => {
    if (!isHomePage) return;

    try {
      if (window.sessionStorage.getItem(POPUP_STORAGE_KEY) === "1") {
        return;
      }
    } catch {
      // Proceed if sessionStorage is unavailable
    }

    const timerId = window.setTimeout(() => {
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timerId);
  }, [isHomePage]);

  // Keep Escape dismissal without touching body overflow (prevents any scrollbar layout shift on open/close)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, dismiss]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="HrdyaSara Annual Day 2025–26 Gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={dismiss}
          className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/15 p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92svh] w-full max-w-[660px] overflow-hidden rounded-[22px] bg-[#160B0C] p-[3px] shadow-[0_32px_90px_rgba(24,8,12,0.44),0_8px_24px_rgba(24,8,12,0.22)] ring-1 ring-[#F6D594]/60"
          >
            {/* Inner Crisp Full-Bleed Photo Frame */}
            <div className="relative overflow-hidden rounded-[19px] bg-[#140B0C]">
              {/* Full Uncropped 3:2 Event Image */}
              <Image
                src="/home/popup/annual-day-2025-26-lamp-lighting-popup.webp"
                alt="Founder Jayashree S. Godwin lighting the ceremonial lamp with Chief Guest K. J. Alphons and honoured guests at HrdyaSara Annual Day 2025–26"
                width={1024}
                height={682}
                quality={95}
                loading="eager"
                sizes="(max-width: 640px) 94vw, 660px"
                className="block h-auto w-full"
              />

              {/* Subtle Top-Right Close Button */}
              <button
                type="button"
                onClick={dismiss}
                aria-label="Close popup"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white ring-1 ring-white/30 backdrop-blur-[2px] transition-all duration-200 hover:rotate-90 hover:bg-[#A70F24] hover:ring-[#F7D799]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-3.5 sm:top-3.5 sm:h-10 sm:w-10"
              >
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              </button>

              {/* Silky Bottom-to-Top Fade Overlay with Gallery CTA Button Only */}
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-center bg-[linear-gradient(to_top,rgba(18,7,9,0.88)_0%,rgba(18,7,9,0.52)_42%,rgba(18,7,9,0.14)_74%,transparent_100%)] px-3 pb-3.5 pt-14 sm:px-6 sm:pb-6 sm:pt-28">
                <Link
                  href="/resources/gallery"
                  onClick={dismiss}
                  className="group relative inline-flex max-w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(105deg,#A70F24_0%,#C81E35_65%,#D64B2F_100%)] px-4 py-2 text-center text-[11.5px] font-semibold leading-tight tracking-[0.015em] text-white shadow-[0_12px_28px_rgba(0,0,0,0.42)] ring-1 ring-[#F7D799]/60 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(167,15,36,0.45)] hover:ring-[#FCE3AE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:gap-2.5 sm:px-7 sm:py-3 sm:text-sm"
                >
                  <Images
                    className="h-3.5 w-3.5 shrink-0 text-[#FFE3AE] transition-transform duration-200 group-hover:scale-105 sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                  <span>Explore HrdyaSara Annual Day 2025–26 Gallery</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
