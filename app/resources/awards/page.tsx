import AwardsPage from "@/components/resources/awards/AwardsPage";
import { awardsData } from "@/data/resources/awards";

export const metadata = awardsData.metadata;

export default function Page() {
  return <AwardsPage />;
}
