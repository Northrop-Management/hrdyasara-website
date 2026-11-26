import ContactUsPage from "@/components/contact/contact-us/ContactUsPage";
import { contactUsData } from "@/data/contact/contactUs";

export const metadata = contactUsData.metadata;

export default function Page() {
  return <ContactUsPage />;
}