import RasaShopPage from "@/components/initiatives/rasa/shop/RasaShopPage";
import { rasaShopData } from "@/data/initiatives/rasa/shop";

export const metadata = rasaShopData.metadata;

export default function Page() {
  return <RasaShopPage />;
}