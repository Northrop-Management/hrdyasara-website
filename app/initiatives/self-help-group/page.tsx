import SelfHelpGroupPage from "@/components/initiatives/self-help-group/SelfHelpGroupPage";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Self Help Group",
  description:
    "Learn how HrdyaSara Foundation's Self Help Group empowers women and families with vocational skills, community support, and financial independence.",
  path: "/initiatives/self-help-group",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Initiatives", path: "/initiatives/pehchaan" },
          { name: "Self Help Group", path: "/initiatives/self-help-group" },
        ])}
      />
      <SelfHelpGroupPage />
    </>
  );
}
