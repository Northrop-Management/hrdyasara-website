import OurProjectsPage from "@/components/about/OurProjectsPage";
import { ourProjectsPageData } from "@/data/about/ourProjectsPageData";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: ourProjectsPageData.metadata.title,
  description: ourProjectsPageData.metadata.description,
  path: "/about/our-projects",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/hrdyasara" },
          { name: "Our Projects", path: "/about/our-projects" },
        ])}
      />
      <OurProjectsPage />
    </>
  );
}
