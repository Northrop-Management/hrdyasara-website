import PehchaanPage from "@/components/initiatives/pehchan/PehchaanPage";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Pehchaan",
  description:
    "Pehchaan by HrdyaSara Foundation celebrates the stories, talents, and achievements of individuals with disabilities and neurodivergent artists.",
  path: "/initiatives/pehchaan",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Initiatives", path: "/initiatives/pehchaan" },
          { name: "Pehchaan", path: "/initiatives/pehchaan" },
        ])}
      />
      <PehchaanPage />
    </>
  );
}
