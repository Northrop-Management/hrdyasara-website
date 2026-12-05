import Image from "next/image";
import { CalendarDays, Heart, UsersRound } from "lucide-react";

const highlights = [
  {
    icon: CalendarDays,
    eyebrow: "Since",
    label: "Sept 2020",
  },
  {
    icon: UsersRound,
    eyebrow: "A Family of",
    label: "26 Children",
  },
  {
    icon: Heart,
    eyebrow: "A Brighter",
    label: "Future, Together",
  },
];

export default function OurChildrenHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative isolate flex min-h-[320px] flex-col items-center overflow-hidden bg-[#D23C4D] px-5 pb-16 pt-28 text-center sm:min-h-[350px] sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.12),transparent_58%),linear-gradient(115deg,rgba(115,24,30,0.32),transparent_55%,rgba(115,24,30,0.24))]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-56 h-[390px] w-[390px] rounded-full border-2 border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-32 h-[390px] w-[390px] rounded-full border-2 border-white/10"
        />

        <div className="relative z-10 flex items-center gap-5 text-[#F8D7B2]">
          <span className="h-px w-14 bg-current/80 sm:w-24" />
          <span className="relative">
            <Heart size={54} strokeWidth={1.4} />
            <Heart
              aria-hidden="true"
              size={17}
              strokeWidth={1.8}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            />
          </span>
          <span className="h-px w-14 bg-current/80 sm:w-24" />
        </div>

        <h1 className="relative z-10 mt-2 font-serif text-[clamp(1.95rem,7vw,5.25rem)] leading-[1.06] tracking-[-0.035em] text-white">
          Our Children
        </h1>
        <p className="relative z-10 mt-4 text-xs font-medium tracking-[0.32em] text-white/85 sm:text-sm sm:tracking-[0.4em]">
          THE HEART OF HRDYASARA
        </p>
      </div>

      <div className="relative z-10 mx-auto -mt-12 max-w-[1440px] rounded-t-[56px] bg-white px-5 pb-12 pt-10 sm:px-8 sm:pt-14 lg:-mt-14 lg:rounded-t-[76px] lg:px-12 lg:pb-16">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <div className="border-l-[3px] border-[#9D3037] pl-5 text-[16px] leading-7 text-[#353130] sm:pl-7 sm:text-lg sm:leading-8">
              <p>
                Hrdya Sara began its journey in{" "}
                <strong className="font-semibold text-[#8F2931]">
                  September 2020
                </strong>{" "}
                with just{" "}
                <strong className="font-semibold text-[#8F2931]">
                  two children
                </strong>
                , filled with hope and dreams for the future.
              </p>
              <p className="mt-5">
                Over the years, we’ve grown into a loving family of{" "}
                <strong className="font-semibold text-[#8F2931]">
                  26 children by November 2024
                </strong>
                . Every step of the way has been a blessing, filled with joy,
                learning, and shared moments of growth.
              </p>
            </div>

            <div className="mt-8 grid overflow-hidden rounded-[28px] bg-white/80 shadow-[0_12px_35px_rgba(115,54,38,0.08)] sm:grid-cols-3">
              {highlights.map(({ icon: Icon, eyebrow, label }, index) => (
                <div
                  key={label}
                  className={`flex items-center gap-3 px-5 py-4 text-[#912F36] sm:px-4 lg:justify-center ${
                    index > 0
                      ? "border-t border-[#D8A5A0]/70 sm:border-l sm:border-t-0"
                      : ""
                  }`}
                >
                  <Icon
                    aria-hidden="true"
                    size={31}
                    strokeWidth={1.8}
                    className="shrink-0"
                  />
                  <p className="text-sm leading-5">
                    <span className="block text-[#A75A54]">{eyebrow}</span>
                    <span className="font-semibold">{label}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -inset-x-3 inset-y-5 rotate-[-5deg] rounded-[42%_48%_36%_40%] bg-[#F0D1C4] sm:-inset-x-5"
            />
            <div className="relative aspect-[1.28] overflow-hidden rounded-[48%_45%_38%_22%] border-[5px] border-white shadow-[0_18px_40px_rgba(90,41,31,0.16)] sm:border-[7px]">
              <Image
                src="/home/who-we-are/hrdyasara-children-and-families-portrait.webp"
                alt="A child sharing a joyful hug with a caregiver"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 90vw, 560px"
                className="object-cover object-center"
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute -right-1 top-8 rotate-12 text-4xl font-semibold leading-none text-[#982D35] sm:-right-3 sm:top-10"
            >
              ! !
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
