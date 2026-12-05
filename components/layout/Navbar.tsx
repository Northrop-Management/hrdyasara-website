
import Image from "next/image";
import Link from "next/link";

import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import HeaderActions from "./HeaderActions";

export default function Navbar() {
  return (
    <div className="relative w-full bg-white">
      <div className="mx-auto flex h-[84px] max-w-[1920px] items-center justify-between gap-3 px-4 sm:px-5 lg:gap-4 lg:px-7 2xl:px-10">

        {/* Original HrdyaSara Logo */}
        <Link
          href="/"
          aria-label="HrdyaSara Home"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/shared/logo/hrdyasara-foundation-heart-logo.webp"
            alt="HrdyaSara Logo"
            width={2000}
            height={500}
            loading="eager"
            className="h-auto w-[clamp(128px,42vw,168px)] object-contain md:w-[132px] lg:w-[176px] xl:w-[250px] 2xl:w-[330px]"
          />
        </Link>

        {/* Tablet and desktop navigation */}
        <div className="hidden min-w-0 flex-1 justify-center md:flex">
          <DesktopNav />
        </div>

        {/* Profile, Cart, Donate Today */}
        <div className="flex shrink-0 items-center gap-2">
          <HeaderActions />
          <MobileNav />
        </div>

      </div>
    </div>
  );
}
