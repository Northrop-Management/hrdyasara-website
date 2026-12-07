"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "./FaqSection";

type FaqAccordionProps = {
  faqs: ReadonlyArray<FaqItem>;
};

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  const splitIndex = Math.ceil(faqs.length / 2);
  const columns = [
    faqs.slice(0, splitIndex).map((faq, offset) => ({ faq, index: offset })),
    faqs
      .slice(splitIndex)
      .map((faq, offset) => ({ faq, index: splitIndex + offset })),
  ];

  return (
    <div className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-2 lg:items-start lg:gap-4">
      {columns.map((column, colIdx) => (
        <div key={colIdx} className="space-y-3">
          {column.map(({ faq, index }) => {
            const isOpen = openIndex === index;
            const buttonId = `${baseId}-faq-btn-${index}`;
            const panelId = `${baseId}-faq-panel-${index}`;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-[18px] border bg-white transition-colors duration-200 ${
                  isOpen
                    ? "border-[#E6B8A2] shadow-[0_8px_22px_rgba(89,35,27,0.08)]"
                    : "border-[#F2DDD0] shadow-[0_4px_14px_rgba(89,35,27,0.04)] hover:border-[#E8C5B2]"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-[72px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C51F2D] sm:px-6 lg:min-h-[84px]"
                  >
                    <span
                      className={`text-sm font-bold leading-6 transition-colors sm:text-[15px] ${
                        isOpen ? "text-[#8D111C]" : "text-[#2E2522]"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                        isOpen
                          ? "rotate-180 bg-[#B83227] text-white"
                          : "bg-[#FFF0E5] text-[#B83227]"
                      }`}
                    >
                      <ChevronDown size={17} strokeWidth={2.2} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-[#F7E7DC] px-5 pb-4.5 pt-3.5 text-sm leading-6 text-[#554A46] sm:px-6 sm:pb-5">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
