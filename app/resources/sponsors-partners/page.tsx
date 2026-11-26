import SponsorsPartnersPage from "@/components/resources/sponsors-partners/SponsorsPartnersPage";
import { sponsorsPartnersData } from "@/data/resources/sponsorsPartners";

export const metadata = sponsorsPartnersData.metadata;

export default function Page() {
  return <SponsorsPartnersPage />;
}