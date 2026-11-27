import type { Metadata } from "next";
import AccountPage from "@/components/account/AccountPage";

export const metadata: Metadata = {
  title: "My Account",
  description: "Sign in or create your HrdyaSara Foundation account.",
};

export default function Page() {
  return <AccountPage />;
}
