import type { Metadata } from "next";
import OurProjectsPage from "@/components/about/OurProjectsPage";
import { ourProjectsPageData } from "@/data/about/ourProjectsPageData";

export const metadata: Metadata = ourProjectsPageData.metadata;

export default function Page() {
  return <OurProjectsPage />;
}