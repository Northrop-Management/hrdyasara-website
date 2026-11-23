import type { Metadata } from "next";
import OurObjectivesPage from "@/components/about/OurObjectivesPage";
import { ourObjectivesPageData } from "@/data/about/ourObjectivesPageData";

export const metadata: Metadata = ourObjectivesPageData.metadata;

export default function Page() {
  return <OurObjectivesPage />;
}