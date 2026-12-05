import AboutHero from "@/components/about/AboutHero";
import AboutIntroduction from "@/components/about/AboutIntroduction";
import AboutJourney from "@/components/about/AboutJourney";
import MissionVision from "@/components/about/MissionVision";
import OurValues from "@/components/about/OurValues";
import FaqSection from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About HrdyaSara",
  description:
    "Discover HrdyaSara Foundation's story since 2019, our mission, vision, values, and holistic support for special children and individuals with disabilities.",
  path: "/about/hrdyasara",
});

const aboutFaqs = [
  {
    question: "What is HrdyaSara Foundation and when was it founded?",
    answer:
      "HrdyaSara Foundation (HSF) is a New Delhi-based non-profit organization established in 2019 supporting special children, individuals with disabilities, and women through holistic care, nutrition, education, and therapy.",
  },
  {
    question: "Where is HrdyaSara Foundation located?",
    answer:
      "HrdyaSara Foundation is located at 130-B, Ashirvad Apartments, Gautam Nagar, New Delhi - 110049, India.",
  },
  {
    question: "Are donations to HrdyaSara Foundation eligible for 80G tax deduction?",
    answer:
      "Yes. All donations to HrdyaSara Foundation are eligible for 80G tax deductions under Unique Registration Number ACTH30671E20219.",
  },
];

export default function AboutHrdyasaraPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/hrdyasara" },
          { name: "HrdyaSara", path: "/about/hrdyasara" },
        ])}
      />
      <AboutHero />
      <AboutIntroduction />
      <AboutJourney />
      <MissionVision />
      <OurValues />
      <FaqSection faqs={aboutFaqs} />
    </>
  );
}
