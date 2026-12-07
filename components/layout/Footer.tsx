
import Image from "next/image";
import Link from "next/link";

import {
  MapPin,
  Phone,
  Mail,
  Heart,
  ArrowUpRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

import { footerData } from "@/data/home/footer";

type FooterLink = {
  label: string;
  href: string;
};

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-[13px] font-bold uppercase tracking-wide text-white sm:mb-6 sm:text-[15px]">
        {title}
      </h3>

      <ul className="space-y-3 sm:space-y-4">
        {links.map((link) => {
          const openInNewTab =
            link.href.startsWith("http") || link.href.endsWith(".pdf");
          const linkClass =
            "group inline-flex items-center gap-1 text-[12px] leading-5 text-white/70 transition-colors duration-300 hover:text-[#F0900B] sm:text-[14px] sm:leading-6";

          return (
            <li key={`${link.href}-${link.label}`}>
              {openInNewTab ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <span className="underline-offset-4 group-hover:underline">
                    {link.label}
                  </span>
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ) : (
                <Link href={link.href} className={linkClass}>
                  <span className="underline-offset-4 group-hover:underline">
                    {link.label}
                  </span>
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const socialItems = [
  {
    name: "Facebook",
    href: footerData.socialLinks.facebook,
    Icon: FaFacebookF,
  },
  {
    name: "Instagram",
    href: footerData.socialLinks.instagram,
    Icon: FaInstagram,
  },
  {
    name: "YouTube",
    href: footerData.socialLinks.youtube,
    Icon: FaYoutube,
  },
  {
    name: "LinkedIn",
    href: footerData.socialLinks.linkedin,
    Icon: FaLinkedinIn,
  },
  {
    name: "Twitter",
    href: footerData.socialLinks.twitter,
    Icon: FaTwitter,
  },
];

export default function Footer() {
  const year = 2026;

  return (
    <footer className="relative bg-[#242428] text-white">
      <div className="mx-auto max-w-[1500px] px-5 pb-8 pt-28 sm:px-8 lg:px-12 lg:pt-50">

        {/* Main footer grid */}
        <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.45fr_0.9fr_1.25fr] lg:gap-10">

          {/* Column 1: Foundation */}
          <div>
            <Link
              href="/"
              aria-label="HrdyaSara Foundation homepage"
              className="inline-block"
            >
              <Image
                src={footerData.logo}
                alt="HrdyaSara Foundation"
                width={350}
                height={100}
                className="h-auto w-[230px] object-contain sm:w-[260px]"
              />
            </Link>

            <p className="mt-4 max-w-[350px] text-[13px] leading-6 text-white/75 sm:mt-5 sm:text-[14px] sm:leading-7">
              {footerData.description}
            </p>

            <Link
              href="/connect/contact-us"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#E29B50] px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0900B] hover:shadow-lg sm:mt-7 sm:px-6 sm:py-3 sm:text-sm"
            >
              Contact Us
              <Heart size={15} fill="currentColor" />
            </Link>
          </div>

          {/* Columns 2 and 3 */}
          <div className="grid grid-cols-1 gap-4 md:contents">
            <FooterLinks
              title="Our Initiatives"
              links={footerData.initiatives}
            />

            {/* RaSa footer column temporarily hidden
            {footerData.rasa.length > 0 && (
              <FooterLinks
                title="RASA"
                links={footerData.rasa}
              />
            )}
            */}
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="mb-4 text-[13px] font-bold uppercase tracking-wide sm:mb-6 sm:text-[15px]">
              Contact
            </h3>

            <div className="space-y-4 text-[12px] leading-6 sm:space-y-5 sm:text-[14px] sm:leading-7">
              <div className="flex items-start gap-3">
                <MapPin
                  size={19}
                  className="mt-1 shrink-0 text-[#F0900B]"
                />
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    footerData.contact.address,
                  )}`}
                  aria-label="Open foundation address in Google Maps"
                  className="text-white/75 transition-colors hover:text-[#F0900B] hover:underline"
                >
                  {footerData.contact.address}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  size={19}
                  className="mt-1 shrink-0 text-[#F0900B]"
                />

                <div className="flex min-w-0 flex-col gap-1">
                  {footerData.contact.emails.map(
                    (email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="break-all text-[#F0900B] transition-colors hover:text-[#FFC27D] hover:underline"
                      >
                        {email}
                      </a>
                    )
                  )}
                </div>
              </div>

              <a
                href={footerData.contact.phoneHref}
                className="flex items-center gap-3 text-white/80 transition-colors hover:text-[#F0900B]"
              >
                <Phone
                  size={19}
                  className="shrink-0 text-[#F0900B]"
                />
                {footerData.contact.phone}
              </a>
            </div>

            {/* Social icons */}
            <div className="mt-7 flex flex-wrap gap-3">
              {socialItems
                .filter((item) => item.href)
                .map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0900B]"
                  >
                    <Icon size={16} />
                  </a>
                ))}
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="mt-10 border-t border-white/15 pt-6 sm:mt-14">
          <div className="flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
            <p className="text-xs leading-6 text-white/60 sm:text-sm">
              © {year} HrdyaSara Foundation. All Rights Reserved.
            </p>

            {footerData.bottomLinks.length > 0 && (
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
                {footerData.bottomLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-xs text-white/65 transition-colors hover:text-[#F0900B] hover:underline sm:text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
