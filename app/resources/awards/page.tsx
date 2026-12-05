import AwardsPage from "@/components/resources/awards/AwardsPage";
import JsonLd from "@/components/seo/JsonLd";
import { awardsData } from "@/data/resources/awards";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: awardsData.metadata.title,
  description: awardsData.metadata.description,
  path: "/resources/awards",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Awards", path: "/resources/awards" },
        ])}
      />
      <AwardsPage />
    </>
  );
}
