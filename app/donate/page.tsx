import DonatePage from "@/components/donate/DonatePage";
import FaqSection from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Donate Today",
  description:
    "Support HrdyaSara Foundation's work for special children, individuals with disabilities, and women. All donations qualify for 80G tax deductions (ACTH30671E20219).",
  path: "/donate",
});

const donateFaqs = [
  {
    question: "How can I donate to HrdyaSara Foundation?",
    answer:
      "You can scan the official UPI QR code on /donate with any UPI app and submit your transaction reference on the same page to receive an official 80G receipt.",
  },
  {
    question: "Are donations to HrdyaSara Foundation eligible for 80G tax exemption?",
    answer:
      "Yes. All donations are eligible for 80G tax deductions under Unique Registration Number ACTH30671E20219.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Donate", path: "/donate" },
        ])}
      />
      <DonatePage />
      <FaqSection faqs={donateFaqs} />
    </>
  );
}
