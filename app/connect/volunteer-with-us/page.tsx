import VolunteerWithUsPage from "@/components/contact/volunteer-with-us/VolunteerWithUsPage";
import FaqSection from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { volunteerWithUsData } from "@/data/contact/volunteerWithUs";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: volunteerWithUsData.metadata.title,
  description: volunteerWithUsData.metadata.description,
  path: "/connect/volunteer-with-us",
});

const volunteerFaqs = [
  {
    question: "How can I volunteer with HrdyaSara Foundation?",
    answer:
      "You can volunteer across plantation drives, nutrition and food distribution, music and arts therapy, animal care, medical camps, awards, and community events by submitting the form on /connect/volunteer-with-us.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Connect", path: "/connect/contact-us" },
          { name: "Volunteer With Us", path: "/connect/volunteer-with-us" },
        ])}
      />
      <VolunteerWithUsPage />
      <FaqSection faqs={volunteerFaqs} />
    </>
  );
}
