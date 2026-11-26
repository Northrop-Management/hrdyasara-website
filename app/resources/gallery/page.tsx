import GalleryPage from "@/components/resources/gallery/GalleryPage";
import { galleryData } from "@/data/resources/gallery";

export const metadata = galleryData.metadata;

export default function Page() {
  return <GalleryPage />;
}