"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[760px] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B93832]">
        Something Went Wrong
      </p>
      <h1 className="mt-3 font-serif text-3xl font-bold text-[#252020] sm:text-4xl">
        Unable to load this page
      </h1>
      <p className="mt-4 max-w-md text-sm leading-7 text-[#655D58] sm:text-base">
        An unexpected error occurred. You can try loading the page again or
        return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#B83227] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#9F2821]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#E7DCD2] bg-white px-6 text-sm font-semibold text-[#302B28] transition-colors hover:border-[#B83227] hover:text-[#B83227]"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
