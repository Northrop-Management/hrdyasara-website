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
      "You can scan the official UPI QR code on this page with any UPI app (Google Pay, PhonePe, Paytm, or BHIM). After completing your transfer, submit your details and transaction reference in the 80G Receipt Request form on this page.",
  },
  {
    question: "Are donations to HrdyaSara Foundation eligible for 80G tax exemption?",
    answer:
      "Yes. All donations to HrdyaSara Foundation are eligible for 80G tax deductions under Unique Registration Number ACTH30671E20219.",
  },
  {
    question: "How and when will I receive my official 80G tax receipt?",
    answer:
      "Once you submit the 80G Receipt / Pledge form with your transaction reference, name, email, and optional PAN/address details, our team verifies your contribution and emails your official 80G receipt within 24–48 hours.",
  },
  {
    question: "How is my donation used by HrdyaSara Foundation?",
    answer:
      "Your contribution supports holistic care for special children and their families, including nutrition and health aid (Food For Soul and Wellbeing), educational scholarships (HSF Scholarship Programme), music and arts therapy (Pehchaan), community tree plantations (HSF Nurture Hope), and livelihood support through our Self Help Group.",
  },
  {
    question: "Is there a minimum or maximum amount I can donate?",
    answer:
      "No. Every contribution, big or small, creates meaningful impact. You can contribute any amount you are comfortable with via UPI, or reach out to us to sponsor a specific project or scholarship.",
  },
  {
    question: "Can companies or organizations partner for CSR or sponsorships?",
    answer:
      "Yes. We welcome corporate partnerships, CSR collaborations, event sponsorships, and institutional support. Email contact@hrdyasara.org or jayashree@hrdyasara.org, or call +91 98732 04215 to connect with our team.",
  },
  {
    question: "Can I make an in-kind donation like food or learning supplies?",
    answer:
      "Yes. We gratefully accept in-kind donations including groceries, nutritional essentials, art kits, and educational supplies for our programmes. Please email contact@hrdyasara.org or call +91 98732 04215 to coordinate.",
  },
  {
    question: "What if I face an issue with my UPI donation or 80G receipt?",
    answer:
      "If you encounter any payment issue or haven't received your 80G receipt within 48 hours, write to contact@hrdyasara.org with your name, donation date, amount, and UPI reference ID, or call +91 98732 04215.",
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
