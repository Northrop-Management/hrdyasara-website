"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import GetInvolved from "@/components/layout/GetInvolved";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

export function PublicHeader() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <Header />;
}

export function PublicFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <>
      <GetInvolved />
      <Footer />
      <BackToTop />
    </>
  );
}
