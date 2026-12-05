
import HeroSection from "@/components/home/HeroSection";
import ReelsSection from "@/components/home/ReelsSection";
import WhoWeAre from "@/components/home/WhoWeAre";
import SarasLegacy from "@/components/home/SarasLegacy";
import CoreObjectives from "@/components/home/CoreObjectives";
import OurApproach from "@/components/home/OurApproach";
import OurProjects from "@/components/home/OurProjects";
import OurInitiatives from "@/components/home/OurInitiatives";
import OurPartners from "@/components/home/OurPartners";
import GallerySection from "@/components/home/GallerySection";
import CommunityImpact from "@/components/home/CommunityImpact";
import MissionBanner from "@/components/home/MissionBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhoWeAre />
      <SarasLegacy />
      <ReelsSection />
      <OurApproach />
      <CoreObjectives />
      <div
        aria-hidden="true"
        className="mx-auto h-px w-[calc(100%-2.5rem)] max-w-[1344px] bg-[#E8DAD2]"
      />
      <OurProjects />
      <OurInitiatives />
      <OurPartners />
      <GallerySection />
      <CommunityImpact />
      <MissionBanner />
    </>
  );
}
