import OurObjectivesPage from "@/components/about/OurObjectivesPage";
import { ourObjectivesPageData } from "@/data/about/ourObjectivesPageData";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: ourObjectivesPageData.metadata.title,
  description: ourObjectivesPageData.metadata.description,
  path: "/about/our-objectives",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/hrdyasara" },
          { name: "Our Objectives", path: "/about/our-objectives" },
        ])}
      />
      <OurObjectivesPage />
    </>
  );
}
