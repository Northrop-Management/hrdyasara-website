import SponsorsPartnersPage from "@/components/resources/sponsors-partners/SponsorsPartnersPage";
import JsonLd from "@/components/seo/JsonLd";
import { sponsorsPartnersData } from "@/data/resources/sponsorsPartners";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: sponsorsPartnersData.metadata.title,
  description: sponsorsPartnersData.metadata.description,
  path: "/resources/sponsors-partners",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Sponsors & Partners", path: "/resources/sponsors-partners" },
        ])}
      />
      <SponsorsPartnersPage />
    </>
  );
}
