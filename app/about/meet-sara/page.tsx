import MeetSaraHero from "@/components/about/MeetSaraHero";
import SaraLifeTimeline from "@/components/about/SaraLifeTimeline";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Meet Sara",
  description:
    "Discover Sara J. Godwin's inspiring life journey, precious childhood memories, and the love behind HrdyaSara Foundation.",
  path: "/about/meet-sara",
});

export default function MeetSaraPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/hrdyasara" },
          { name: "Meet Sara", path: "/about/meet-sara" },
        ])}
      />
      <MeetSaraHero />
      <SaraLifeTimeline />
    </>
  );
}
