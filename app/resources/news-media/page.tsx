import NewsMediaPage from "@/components/resources/news-media/NewsMediaPage";
import JsonLd from "@/components/seo/JsonLd";
import { newsMediaData } from "@/data/resources/newsMedia";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: newsMediaData.metadata.title,
  description: newsMediaData.metadata.description,
  path: "/resources/news-media",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "News & Media", path: "/resources/news-media" },
        ])}
      />
      <NewsMediaPage />
    </>
  );
}
