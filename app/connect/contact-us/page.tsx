import ContactUsPage from "@/components/contact/contact-us/ContactUsPage";
import FaqSection from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { contactUsData } from "@/data/contact/contactUs";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: contactUsData.metadata.title,
  description: contactUsData.metadata.description,
  path: "/connect/contact-us",
});

const contactFaqs = [
  {
    question: "How can I contact HrdyaSara Foundation?",
    answer:
      "You can reach HrdyaSara Foundation at 130-B, Ashirvad Apartments, Gautam Nagar, New Delhi - 110049, call +91 98732 04215, or email contact@hrdyasara.org.",
  },
  {
    question: "How do I donate to HrdyaSara Foundation and claim 80G tax benefits?",
    answer:
      "All donations to HrdyaSara Foundation are eligible for 80G tax deductions under Unique Registration Number ACTH30671E20219. Email contact@hrdyasara.org for donation details and 80G receipts.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Connect", path: "/connect/contact-us" },
          { name: "Contact Us", path: "/connect/contact-us" },
        ])}
      />
      <ContactUsPage />
      <FaqSection faqs={contactFaqs} />
    </>
  );
}
