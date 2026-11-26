import Image from "next/image";
import {
  HandHeart,
  Handshake,
  Leaf,
  MapPin,
  Palette,
  School,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import {
  sponsorsPartnersData,
  type SponsorPartnerIcon,
} from "@/data/resources/sponsorsPartners";

const partnerIcons: Record<SponsorPartnerIcon, LucideIcon> = {
  trust: UsersRound,
  school: School,
  collaboration: Handshake,
  sustainability: Leaf,
  creative: Palette,
};

export default function SponsorsPartnersPage() {
  return (
    <>
      <section
        aria-labelledby="sponsors-partners-heading"
        className="relative isolate flex min-h-[270px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#9F1021_0%,#B51B2B_52%,#941124_100%)] px-5 pb-20 pt-12 text-white sm:min-h-[300px] sm:px-8 sm:pb-24 sm:pt-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(244,111,91,0.28),transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-3 h-56 w-56 rounded-full bg-[#EC6D58]/20 blur-3xl"
        />
        <HandHeart
          aria-hidden="true"
          className="pointer-events-none absolute -right-7 -top-8 h-44 w-44 rotate-[-18deg] text-[#FFD2B4]/40 sm:right-[6%] sm:top-0 sm:h-56 sm:w-56"
          strokeWidth={0.9}
        />

        <div className="relative z-10 mx-auto w-full max-w-[900px] text-center">
          <div className="mb-3 flex items-center justify-center gap-4 text-[11px] font-semibold tracking-[0.28em] text-[#FFF0E5] sm:text-xs">
            <span className="h-px w-8 bg-[#F7B27A]" />
            {sponsorsPartnersData.hero.eyebrow}
            <span className="h-px w-8 bg-[#F7B27A]" />
          </div>
          <h1
            id="sponsors-partners-heading"
            className="text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
          >
            {sponsorsPartnersData.hero.heading}
          </h1>
          <p className="mx-auto mt-4 max-w-[620px] text-sm leading-6 text-[#FFF1E8] sm:text-base sm:leading-7">
            {sponsorsPartnersData.hero.description}
          </p>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[78px] w-full sm:h-[96px]"
        >
          <path
            d="M0 70C145 2 275 14 424 67c143 51 279 40 410-6 146-51 264-47 382 2 104 43 159 32 224 7v60H0Z"
            fill="#F6A044"
          />
          <path
            d="M0 91C148 18 287 30 431 77c150 49 273 35 405-7 144-46 266-42 385 6 94 38 155 32 219 9v45H0Z"
            fill="#FFF8F2"
          />
        </svg>
      </section>

      <section
        aria-label="Our sponsors and partners"
        className="bg-[#FFF8F2] px-4 py-8 sm:px-7 sm:py-12 lg:px-10 lg:py-14"
      >
        <div className="mx-auto max-w-[1180px] space-y-4 sm:space-y-5">
          {sponsorsPartnersData.partners.map((partner, index) => {
            const Icon = partnerIcons[partner.icon];
            const image = (
              <div className="relative min-h-[210px] overflow-hidden rounded-[24px] border-[5px] border-white shadow-[0_12px_28px_rgba(89,35,27,0.12)] sm:min-h-[250px] lg:min-h-[220px]">
                <Image
                  src={partner.image}
                  alt={partner.imageAlt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            );
            const details = (
              <div
                className={`flex items-start gap-4 py-2 ${
                  partner.imageSide === "left"
                    ? "lg:border-l lg:border-[#EFC8B7] lg:pl-5"
                    : "lg:border-r lg:border-[#EFC8B7] lg:pr-5"
                }`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFE6D9] text-[#C3212C] sm:h-14 sm:w-14">
                  <Icon aria-hidden="true" size={27} strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.12em] text-[#E65B24] sm:text-[11px]">
                    {partner.category}
                  </p>
                  <h2
                    id={`partner-${partner.id}`}
                    className="mt-1 text-[19px] font-bold leading-tight tracking-[-0.02em] text-[#991522] sm:text-[22px]"
                  >
                    {partner.name}
                  </h2>
                  <p className="mt-3 text-[13px] leading-[1.65] text-[#49413E] sm:text-sm sm:leading-6">
                    {partner.description}
                  </p>
                </div>
              </div>
            );

            return (
              <article
                key={partner.id}
                aria-labelledby={`partner-${partner.id}`}
                className={`grid items-center gap-4 rounded-[28px] p-3 sm:gap-6 sm:p-5 lg:grid-cols-2 lg:gap-7 ${
                  index % 2 === 1
                    ? "border border-[#F4E4DB] bg-[#FFF1EA]"
                    : "border border-transparent bg-white/35"
                }`}
              >
                {partner.imageSide === "left" ? image : details}
                {partner.imageSide === "left" ? details : image}
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-6 grid max-w-[1180px] overflow-hidden rounded-[24px] border border-[#F2DDD0] bg-white/70 shadow-[0_10px_26px_rgba(89,35,27,0.08)] sm:mt-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex items-center gap-4 px-5 py-5 sm:px-7 sm:py-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E8] text-[#BD202C]">
              <MapPin aria-hidden="true" size={28} fill="currentColor" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-[#991522] sm:text-xl">
                {sponsorsPartnersData.visit.heading}
              </h2>
              <p className="mt-1 text-[13px] leading-5 text-[#49413E] sm:text-sm">
                {sponsorsPartnersData.visit.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </div>

          <a
            href={sponsorsPartnersData.visit.mapHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={sponsorsPartnersData.visit.mapLabel}
            className="group relative min-h-[150px] overflow-hidden border-t border-[#F2DDD0] bg-[#E8EFE4] lg:min-h-[175px] lg:border-l lg:border-t-0"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 720 280"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105"
            >
              <rect width="720" height="280" fill="#E8EFE4" />
              <path
                d="M-20 240 155 80 325 255 510 45 745 200M70-20l135 120 115-135M405 310l-22-126 163-92 205 44"
                fill="none"
                stroke="#FFFDF8"
                strokeWidth="24"
              />
              <path
                d="M-20 240 155 80 325 255 510 45 745 200M70-20l135 120 115-135M405 310l-22-126 163-92 205 44"
                fill="none"
                stroke="#D4DCCB"
                strokeWidth="2"
              />
              <path
                d="M275 280 326 171 430 148 479 0M0 140l185-18 83 63 150-10"
                fill="none"
                stroke="#FDFBF5"
                strokeWidth="12"
              />
            </svg>
            <span className="absolute left-[53%] top-[42%] -translate-x-1/2 -translate-y-1/2 drop-shadow-md">
              <MapPin
                aria-hidden="true"
                className="h-10 w-10 fill-[#C51F2D] text-white"
                strokeWidth={1.8}
              />
            </span>
            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold tracking-[0.08em] text-[#8F1824] shadow-sm">
              {sponsorsPartnersData.visit.mapCtaLabel}
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
