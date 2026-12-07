import JsonLd from "./JsonLd";
import FaqAccordion from "./FaqAccordion";
import { getFaqJsonLd } from "@/lib/seo";

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  heading?: string;
  faqs: ReadonlyArray<FaqItem>;
};

export default function FaqSection({
  heading = "Frequently Asked Questions",
  faqs,
}: FaqSectionProps) {
  return (
    <section
      aria-labelledby="faq-section-heading"
      className="bg-[#FFF8F4] px-5 py-12 sm:px-8 lg:px-12 lg:py-14"
    >
      <JsonLd data={getFaqJsonLd(faqs)} />
      <div className="mx-auto max-w-[1180px]">
        <h2
          id="faq-section-heading"
          className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-[-0.02em] text-[#7D101A]"
        >
          {heading}
        </h2>
        <FaqAccordion faqs={faqs} />
      </div>
    </section>
  );
}
