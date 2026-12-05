import WorkingWithUsPage from "@/components/contact/working-with-us/WorkingWithUsPage";
import JsonLd from "@/components/seo/JsonLd";
import { workingWithUsData } from "@/data/contact/workingWithUs";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: workingWithUsData.metadata.title,
  description: workingWithUsData.metadata.description,
  path: "/connect/work-with-us",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Connect", path: "/connect/contact-us" },
          { name: "Work With Us", path: "/connect/work-with-us" },
        ])}
      />
      <WorkingWithUsPage />
    </>
  );
}
