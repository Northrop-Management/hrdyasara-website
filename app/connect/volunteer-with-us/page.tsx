import VolunteerWithUsPage from "@/components/contact/volunteer-with-us/VolunteerWithUsPage";
import { volunteerWithUsData } from "@/data/contact/volunteerWithUs";

export const metadata = volunteerWithUsData.metadata;

export default function Page() {
  return <VolunteerWithUsPage />;
}