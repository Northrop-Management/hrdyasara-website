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
      "You can reach HrdyaSara Foundation at 130-B, Ashirvad Apartments, Gautam Nagar, New Delhi - 110049, call +91 98732 04215, email contact@hrdyasara.org or jayashree@hrdyasara.org, or send a message using the enquiry form above.",
  },
  {
    question: "How quickly will I get a reply after submitting the form?",
    answer:
      "You will receive an automatic confirmation email immediately after submitting the form, and our team typically responds within 24–48 hours. For urgent enquiries, please call +91 98732 04215.",
  },
  {
    question: "How do I donate and claim 80G tax benefits?",
    answer:
      "You can scan the UPI QR code in the Donation box on this page or visit our Donate page. All donations qualify for 80G tax deductions under Unique Registration Number ACTH30671E20219. Share your transaction reference on the Donate page or email contact@hrdyasara.org to receive your official 80G receipt.",
  },
  {
    question: "How can I volunteer with HrdyaSara Foundation?",
    answer:
      "We welcome volunteers across music, arts, teaching, caregiving, community events, and tree-plantation drives. Visit our Volunteer With Us page to submit your interest, or write to us using the contact form here.",
  },
  {
    question: "How can schools, NGOs, or corporates collaborate with us?",
    answer:
      "We collaborate with formal and special schools, NGOs, civic bodies, and corporate teams on scholarships, inclusive workshops, Pehchaan showcases, and CSR initiatives. Visit our Work With Us page or email jayashree@hrdyasara.org to discuss partnerships.",
  },
  {
    question: "How can a specially-abled child or artist join Pehchaan?",
    answer:
      "Pehchaan celebrates unique talents in music, dance, painting, and performing arts. Parents, caregivers, or teachers can share the child's story and performance links via our contact form or by emailing contact@hrdyasara.org.",
  },
  {
    question: "Can I visit the HrdyaSara Foundation office in person?",
    answer:
      "Yes, our office is at 130-B, Ashirvad Apartments, Gautam Nagar, New Delhi - 110049. Please call +91 98732 04215 or email contact@hrdyasara.org beforehand so we can schedule a convenient time to meet you.",
  },
  {
    question: "Where can I find annual reports and foundation updates?",
    answer:
      "You can download our Annual Reports (2022–23 and 2023–24) from the footer, view event photos in our Gallery, and follow our updates on YouTube (@hrdyasarafoundation), Instagram, Facebook, LinkedIn, and X.",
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
