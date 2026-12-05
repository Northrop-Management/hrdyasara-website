import GalleryPage from "@/components/resources/gallery/GalleryPage";
import JsonLd from "@/components/seo/JsonLd";
import { galleryData } from "@/data/resources/gallery";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: galleryData.metadata.title,
  description: galleryData.metadata.description,
  path: "/resources/gallery",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/resources/gallery" },
        ])}
      />
      <GalleryPage />
    </>
  );
}
