import HeroCarousel from "./HeroCarousel";
import { homepageContent } from "@/data/home/homepage";

export default function HeroSection() {
  const { hero } = homepageContent;

  return (
    <section
      aria-label="HrdyaSara Foundation showcase"
      className="relative w-full overflow-hidden bg-[#0F172A]"
    >
      <h1 className="sr-only">
        {hero.heading.before} {hero.heading.highlight}
      </h1>

      <HeroCarousel
        slides={hero.slides}
        autoplayIntervalMs={hero.autoplayIntervalMs}
        labels={hero.labels}
      />
    </section>
  );
}
