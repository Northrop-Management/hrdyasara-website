import JsonLd from "./JsonLd";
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
      <div className="mx-auto max-w-[1120px]">
        <h2
          id="faq-section-heading"
          className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-[-0.02em] text-[#7D101A]"
        >
          {heading}
        </h2>
        <dl className="mt-6 grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-[18px] border border-[#F2DDD0] bg-white p-5 shadow-[0_6px_18px_rgba(89,35,27,0.05)]"
            >
              <dt className="text-sm font-bold leading-6 text-[#2E2522] sm:text-base">
                {faq.question}
              </dt>
              <dd className="mt-2 text-sm leading-6 text-[#554A46]">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
