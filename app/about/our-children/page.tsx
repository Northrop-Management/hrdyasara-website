import type { Metadata } from "next";
import OurChildrenHero from "@/components/about/OurChildrenHero";
import OurChildrenGallery from "@/components/about/OurChildrenGallery";

export const metadata: Metadata = {
  title: "Our Children | HrdyaSara Foundation",
  description:
    "Meet the children at the heart of HrdyaSara Foundation and learn about their growing family.",
};

export default function Page() {
  return (
    <main>
      <OurChildrenHero />
      <OurChildrenGallery />
    </main>
  );
}
