import type { Metadata } from "next";
import RasaCartPage from "@/components/initiatives/rasa/cart/RasaCartPage";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review your RaSa Collection cart.",
};

export default function Page() {
  return <RasaCartPage />;
}