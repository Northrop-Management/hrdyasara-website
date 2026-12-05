import EventsPage from "@/components/events/EventsPage";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Events & Celebrations",
  description:
    "Explore HrdyaSara Foundation's Annual Day celebrations, community gatherings, awards ceremonies, and upcoming inclusive events.",
  path: "/events",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
        ])}
      />
      <EventsPage />
    </>
  );
}
