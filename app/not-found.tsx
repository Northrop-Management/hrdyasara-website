import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for could not be found on HrdyaSara Foundation.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[760px] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B93832]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-3xl font-bold text-[#252020] sm:text-5xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-4 max-w-md text-sm leading-7 text-[#655D58] sm:text-base">
        The link may have moved or been updated. Explore our mission,
        initiatives, or reach out to our team below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#B83227] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#9F2821]"
        >
          Back to Home
        </Link>
        <Link
          href="/about/hrdyasara"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#E7DCD2] bg-white px-6 text-sm font-semibold text-[#302B28] transition-colors hover:border-[#B83227] hover:text-[#B83227]"
        >
          About HrdyaSara
        </Link>
        <Link
          href="/connect/contact-us"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#E7DCD2] bg-white px-6 text-sm font-semibold text-[#302B28] transition-colors hover:border-[#B83227] hover:text-[#B83227]"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
