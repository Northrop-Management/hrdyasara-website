import WorkingWithUsPage from "@/components/contact/working-with-us/WorkingWithUsPage";
import { workingWithUsData } from "@/data/contact/workingWithUs";

export const metadata = workingWithUsData.metadata;

export default function Page() {
  return <WorkingWithUsPage />;
}