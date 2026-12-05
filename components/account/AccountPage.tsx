"use client";

import Link from "next/link";
import { UserRound } from "lucide-react";

/* Customer Login / Register / Logout functionality temporarily commented out
import { useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  HeartHandshake,
  Info,
  LockKeyhole,
  LogOut,
  Mail,
  UserRoundPlus,
} from "lucide-react";

// Login, registration, and logout handlers will be re-enabled when customer accounts launch.
*/

export default function AccountPage() {
  return (
    <div className="bg-[#FFF8F4]">
      <section
        aria-labelledby="account-page-heading"
        className="relative isolate flex min-h-[205px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#9F2632_0%,#BE3F49_52%,#A82A38_100%)] px-5 pb-9 pt-5 text-white sm:min-h-[235px] sm:pb-10"
      >
        <div className="relative z-10 flex flex-col items-center text-center">
          <UserRound
            aria-hidden="true"
            className="h-11 w-11 sm:h-12 sm:w-12"
            strokeWidth={1.4}
          />
          <h1
            id="account-page-heading"
            className="mt-2 font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.03em]"
          >
            My Account
          </h1>
          <span
            aria-hidden="true"
            className="mt-4 h-1 w-[86px] rounded-full bg-[#F4B456]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[560px] px-4 py-14 text-center sm:px-7">
        <div className="rounded-[24px] border border-[#F2E2DA] bg-white p-8 shadow-[0_12px_30px_rgba(115,63,45,0.10)]">
          <h2 className="font-serif text-2xl font-bold text-[#96372D]">
            Account Access Temporarily Unavailable
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#55504D]">
            Customer sign-in and registration are currently paused. Please reach
            out to us directly if you need assistance.
          </p>
          <Link
            href="/connect/contact-us"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#B83227] px-6 text-sm font-semibold text-white transition hover:bg-[#9F2821]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
