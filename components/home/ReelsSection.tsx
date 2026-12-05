import { Film } from "lucide-react";

import { homeReelsData } from "@/data/home/reels";
import ReelsMarquee from "./ReelsMarquee";

export default function ReelsSection() {
  return (
    <section
      id="stories-in-motion"
      aria-labelledby="stories-in-motion-heading"
      className="relative isolate w-full overflow-x-clip bg-white py-10 sm:py-16 lg:py-20"
    >
      {/* Matching creative heading style (aligned with GallerySection & OurProjects) */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="mb-6 text-center sm:mb-10">
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <Film
              strokeWidth={1.75}
              className="h-6 w-6 shrink-0 text-[#D23C4D] sm:h-8 sm:w-8 lg:h-9 lg:w-9"
            />

            <h2
              id="stories-in-motion-heading"
              className="font-serif text-[clamp(1.65rem,4.5vw,3.75rem)] font-bold leading-tight text-[#252525]"
            >
              {homeReelsData.heading.normal}{" "}
              <span className="text-[#D23C4D]">
                {homeReelsData.heading.highlighted}
              </span>
            </h2>
          </div>

          <div className="mt-2 flex items-center justify-center gap-2.5 sm:mt-2.5 sm:gap-4">
            <span
              aria-hidden="true"
              className="h-px w-6 shrink-0 bg-[#F0900B] sm:w-10"
            />

            <p className="text-xs text-[#5D6067] sm:text-[15px]">
              {homeReelsData.description}
            </p>

            <span
              aria-hidden="true"
              className="h-px w-6 shrink-0 bg-[#F0900B] sm:w-10"
            />
          </div>
        </div>
      </div>

      {/* Interactive Right-to-Left Reels Strip */}
      <ReelsMarquee reels={homeReelsData.reels} labels={homeReelsData.labels} />
    </section>
  );
}
