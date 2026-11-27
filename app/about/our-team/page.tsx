
import type { Metadata } from "next";
import Image from "next/image";

import OurTeamHero from "@/components/about/OurTeamHero";
import FounderProfile from "@/components/about/FounderProfile";
import CoreMembers from "@/components/about/CoreMembers";
import CommunityCarousel from "@/components/about/CommunityCarousel";

export const metadata: Metadata = {
  title: "Our Team | HrdyaSara Foundation",
  description:
    "Meet the founder, core members and community of HrdyaSara Foundation.",
};

export default function OurTeamPage() {
  return (
    <main>
      <OurTeamHero />
      <FounderProfile />
      <section
        aria-label="HrdyaSara team"
        className="bg-white px-5 pb-6 pt-2 sm:px-8 lg:px-12 lg:pb-8"
      >
        <div className="mx-auto max-w-[1100px]">
          <figure className="overflow-hidden rounded-[22px] border border-[#F3E4D8] bg-[#FFF8F1] shadow-[0_10px_28px_rgba(89,35,27,0.08)]">
            <Image
              src="/about/hrdyasara-backbone.jpg"
              alt="HrdyaSara team members on stage at the Annual Day Celebration"
              width={1024}
              height={682}
              sizes="(max-width: 1100px) 100vw, 1100px"
              className="h-auto w-full object-contain"
            />
          </figure>
        </div>
      </section>
      <CoreMembers />
      <CommunityCarousel />
    </main>
  );
}
