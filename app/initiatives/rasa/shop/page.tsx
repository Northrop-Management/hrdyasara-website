import RasaShopPage from "@/components/initiatives/rasa/shop/RasaShopPage";
import {
  rasaShopCategories,
  rasaShopData,
} from "@/data/initiatives/rasa/shop";

export const metadata = rasaShopData.metadata;
export const instant = false;

type ShopPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default async function Page({ searchParams }: ShopPageProps) {
  const { category } = await searchParams;
  const categoryValue = Array.isArray(category) ? category[0] : category;
  const initialCategory = rasaShopCategories.find(
    (item) => item.id === categoryValue,
  )?.id;

  return <RasaShopPage initialCategory={initialCategory} />;
}