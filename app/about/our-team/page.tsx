import Image from "next/image";
import OurTeamHero from "@/components/about/OurTeamHero";
import FounderProfile from "@/components/about/FounderProfile";
import CoreMembers from "@/components/about/CoreMembers";
import CommunityCarousel from "@/components/about/CommunityCarousel";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Team",
  description:
    "Meet the founder, core members, and community of HrdyaSara Foundation working for inclusive care and empowerment.",
  path: "/about/our-team",
});

export default function OurTeamPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/hrdyasara" },
          { name: "Our Team", path: "/about/our-team" },
        ])}
      />
      <OurTeamHero />
      <FounderProfile />
      <section
        aria-labelledby="team-backbone-heading"
        className="bg-white px-5 pb-6 pt-2 sm:px-8 lg:px-12 lg:pb-8"
      >
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-6 flex items-center justify-center gap-4 text-center">
            <span className="hidden h-px w-14 bg-[#E0A052] sm:block" />
            <h2
              id="team-backbone-heading"
              className="text-[clamp(1.6rem,3vw,2.3rem)] font-semibold tracking-[-0.03em] text-[#C56C39]"
            >
              A Backbone of HrdyaSara
            </h2>
            <span className="hidden h-px w-14 bg-[#E0A052] sm:block" />
          </div>
          <figure className="overflow-hidden rounded-[22px] border border-[#F3E4D8] bg-[#FFF8F1] shadow-[0_10px_28px_rgba(89,35,27,0.08)]">
            <Image
              src="/about/our-team/hrdyasara-team-backbone-stage.webp"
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
    </>
  );
}
