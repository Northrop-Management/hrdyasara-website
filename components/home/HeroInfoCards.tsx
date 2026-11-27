
import Image from "next/image";
import { homepageContent } from "@/data/home/homepage";

export default function HeroInfoCards() {
  return (
    <div className="grid grid-cols-2 gap-2 md:gap-5">
      {homepageContent.hero.infoCards.map((card) => (
        <article
          key={card.title}
          className="group relative flex min-h-[210px] flex-col overflow-hidden rounded-2xl bg-[#B77872] shadow-[0_8px_22px_rgba(70,35,30,0.10)] sm:min-h-[220px] md:min-h-[210px] md:transition-all md:duration-300 md:hover:-translate-y-1 md:hover:shadow-xl"
        >
          <div className="relative aspect-[2/1] w-full sm:aspect-[1.8/1] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[48%]">
            <Image
              src={card.image}
              alt={card.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover object-[center_20%] md:transition-transform md:duration-700 md:group-hover:scale-105"
            />
          </div>

          <div className="absolute inset-0 hidden bg-gradient-to-r from-[#B77872] from-40% via-[#B77872]/95 via-55% to-transparent md:block" />

          <div className="relative z-10 flex flex-1 flex-col p-2.5 sm:p-3 md:min-h-[210px] md:justify-center md:p-7">
            <h2 className="text-[15px] font-semibold leading-tight text-white md:max-w-[65%] md:text-xl md:leading-snug">
              {card.title}
            </h2>

            <p className="mt-1 text-xs leading-5 text-white/95 sm:mt-0 sm:text-[11px] sm:leading-[1.4] md:mt-3 md:max-w-[62%] md:text-xs md:leading-5">
              {card.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
