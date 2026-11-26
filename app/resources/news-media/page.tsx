import NewsMediaPage from "@/components/resources/news-media/NewsMediaPage";
import { newsMediaData } from "@/data/resources/newsMedia";

export const metadata = newsMediaData.metadata;

export default function Page() {
  return <NewsMediaPage />;
}