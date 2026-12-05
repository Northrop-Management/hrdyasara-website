
import { Camera } from "lucide-react";
import { galleryData } from "@/data/home/gallery";
import GalleryCarousel from "./GalleryCarousel";

export default function GallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-[#FFFAF7] py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-6 text-center sm:mb-8">
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <Camera
              strokeWidth={1.7}
              className="h-6 w-6 shrink-0 text-[#D23C4D] sm:h-8 sm:w-8 lg:h-9 lg:w-9"
            />

            <h2
              id="gallery-heading"
              className="font-serif text-[clamp(1.65rem,4.5vw,3.75rem)] font-bold leading-tight text-[#252525]"
            >
              {galleryData.heading}
            </h2>
          </div>

          <div className="mt-2 flex items-center justify-center gap-2.5 sm:gap-4">
            <span className="h-px w-6 shrink-0 bg-[#F0900B] sm:w-10" />

            <p className="text-xs text-[#5D6067] sm:text-[14px]">
              {galleryData.description}
            </p>

            <span className="h-px w-6 shrink-0 bg-[#F0900B] sm:w-10" />
          </div>
        </div>

        <GalleryCarousel />
      </div>
    </section>
  );
}
