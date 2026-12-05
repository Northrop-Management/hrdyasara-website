"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HandHeart,
  Heart,
  Mail,
  Music2,
  ShieldCheck,
  Soup,
  UsersRound,
  X,
  ZoomIn,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const impactAreas = [
  {
    title: "Nutrition & Holistic Care",
    description:
      "Daily nourishment, health check-ups, and compassionate care for special children and families.",
    Icon: Soup,
  },
  {
    title: "Educational Scholarships",
    description:
      "Hrdya Sara Awards & Scholarships supporting inclusive schooling and learning resources.",
    Icon: BookOpen,
  },
  {
    title: "Music & Arts Therapy",
    description:
      "Creative expression workshops building confidence, emotional security, and joy.",
    Icon: Music2,
  },
  {
    title: "Women & Artisan Livelihoods",
    description:
      "Empowering Self-Help Groups and specially-abled weavers through the RaSa initiative.",
    Icon: UsersRound,
  },
] as const;

export default function DonatePage() {
  const [qrOpen, setQrOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!qrOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setQrOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [qrOpen]);

  async function handleReceiptSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setSubmitted(false);
    setFormStatus("");
    const form = event.currentTarget;
    const formData = new FormData(form);

    const firstName = String(formData.get("firstName") ?? "");
    const lastName = String(formData.get("lastName") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const amount = String(formData.get("amount") ?? "");
    const reference = String(formData.get("reference") ?? "");
    const notes = String(formData.get("notes") ?? "");

    const message = [
      "Donation / 80G Receipt Request",
      `Amount (INR): ${amount || "Not specified"}`,
      `UPI / Transaction Ref: ${reference || "Not provided"}`,
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "donate",
          firstName,
          lastName,
          email,
          phone,
          message,
          website: String(formData.get("website") ?? ""),
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
        error?: string;
      } | null;

      if (!response.ok || !result?.ok) {
        setFormStatus(
          result?.error ?? "Unable to submit request. Please try again.",
        );
        return;
      }

      setSubmitted(true);
      setFormStatus(
        result.message ??
          "Thank you! Your request is being processed and will be completed within 24–48 hours. Our team will manually send your receipt.",
      );
      form.reset();
    } catch {
      setFormStatus("Network error. Please email contact@hrdyasara.org directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[#FFF8F4]">
      <section
        aria-labelledby="donate-hero-heading"
        className="relative isolate overflow-hidden bg-[linear-gradient(112deg,#A70F24_0%,#B8172A_55%,#921122_100%)] px-5 pb-[76px] pt-11 text-white sm:px-8 sm:pb-[88px] sm:pt-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(244,111,91,0.22),transparent_68%)]"
        />
        <div className="relative z-10 mx-auto max-w-[880px] text-center">
          <div className="mb-3 flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#FFF0E5] sm:text-xs">
            <span className="h-px w-8 bg-[#F7B27A]" />
            Support Our Mission
            <span className="h-px w-8 bg-[#F7B27A]" />
          </div>
          <h1
            id="donate-hero-heading"
            className="font-serif text-[clamp(1.7rem,5vw,3.8rem)] font-bold leading-[1.08] tracking-[-0.03em]"
          >
            Donate to HrdyaSara Foundation
          </h1>
          <p className="mx-auto mt-4 max-w-[650px] text-sm leading-6 text-[#FFF1E8] sm:text-base sm:leading-7">
            Every contribution empowers special children, individuals with
            disabilities, and women with holistic care, nutrition, education,
            and dignity.
          </p>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 105"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[56px] w-full sm:h-[72px]"
        >
          <path
            d="M0 39C140 1 270 35 405 62c150 30 277 16 418-9 142-25 252 8 379 26 111 15 173-4 238-32v58H0Z"
            fill="#F58232"
          />
          <path
            d="M0 56C137 14 269 46 409 72c148 27 273 11 414-12 144-23 255 13 383 29 109 14 171-4 234-30v46H0Z"
            fill="#FFF8F4"
          />
        </svg>
      </section>

      <section className="mx-auto max-w-[1180px] px-4 pb-12 pt-4 sm:px-7 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: QR + 80G + Impact */}
          <div className="flex flex-col gap-6">
            <div className="grid overflow-hidden rounded-[24px] border border-[#F2DDD0] bg-white shadow-[0_10px_28px_rgba(89,35,27,0.08)] sm:grid-cols-[0.9fr_1.1fr]">
              <div className="flex flex-col items-center justify-center border-b border-[#F2DDD0] bg-[#FFFCF9] p-6 sm:border-b-0 sm:border-r">
                <button
                  type="button"
                  onClick={() => setQrOpen(true)}
                  aria-label="Enlarge donation QR code"
                  className="group flex flex-col items-center gap-2.5 rounded-2xl border border-[#F2DDD0] bg-white p-3.5 shadow-sm transition hover:border-[#C51F2D] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D]"
                >
                  <Image
                    src="/donate/hrdyasara-upi-donation-qr.webp"
                    alt="HrdyaSara Foundation UPI Donation QR Code"
                    width={450}
                    height={610}
                    quality={95}
                    loading="eager"
                    className="h-auto w-[175px] object-contain sm:w-[205px]"
                  />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A70F24] group-hover:underline">
                    <ZoomIn aria-hidden="true" size={14} />
                    Click to enlarge QR
                  </span>
                </button>
              </div>

              <div className="flex flex-col justify-center p-6">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FFF0E5] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#B83227]">
                  <ShieldCheck aria-hidden="true" size={14} />
                  80G Tax Exempt
                </span>
                <h2 className="mt-3 font-serif text-2xl font-bold text-[#7D101A]">
                  Scan &amp; Donate via UPI
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#554A46]">
                  Scan the QR code with any UPI app (GPay, PhonePe, Paytm, BHIM).
                  All donations are eligible for 80G tax deductions.
                </p>
                <div className="mt-4 rounded-xl border border-[#F3DACC] bg-[#FFF9F4] p-3.5 text-xs">
                  <p className="font-semibold text-[#C95C26]">
                    80G Unique Registration No.
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-[#352B27]">
                    {siteConfig.registrationNumber}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
                  <a
                    href={`mailto:${siteConfig.contact.primaryEmail}?subject=Donation%20Enquiry`}
                    className="inline-flex items-center gap-1.5 font-bold text-[#A70F24] underline decoration-[#F58232] underline-offset-4"
                  >
                    <Mail aria-hidden="true" size={14} />
                    {siteConfig.contact.primaryEmail}
                  </a>
                  <span className="text-[#B8ACA6]">•</span>
                  <span className="text-[#554A46]">{siteConfig.contact.phone}</span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {impactAreas.map(({ title, description, Icon }) => (
                <article
                  key={title}
                  className="rounded-[20px] border border-[#F2DDD0] bg-white p-5 shadow-[0_6px_18px_rgba(89,35,27,0.05)]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#C51F2D]">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-bold text-[#7D101A]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#554A46] sm:text-sm">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right: 80G Receipt & Donor Confirmation Form */}
          <form
            onSubmit={handleReceiptSubmit}
            className="h-fit rounded-[24px] border border-[#F2DDD0] bg-white p-6 shadow-[0_10px_28px_rgba(89,35,27,0.08)] sm:p-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FBE9E7] text-[#B83227]">
                <HandHeart aria-hidden="true" size={22} />
              </span>
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#7D101A]">
                  Request 80G Receipt / Pledge
                </h2>
                <p className="text-xs text-[#635954]">
                  Your request is processed within 24–48 hours and our team will
                  manually send your official 80G receipt.
                </p>
              </div>
            </div>

            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="donate-first" className="block text-xs font-semibold text-[#352B27]">
                  First Name *
                </label>
                <input
                  id="donate-first"
                  name="firstName"
                  type="text"
                  required
                  className="mt-1 h-11 w-full rounded-xl border border-[#E8DDD6] px-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                />
              </div>
              <div>
                <label htmlFor="donate-last" className="block text-xs font-semibold text-[#352B27]">
                  Last Name *
                </label>
                <input
                  id="donate-last"
                  name="lastName"
                  type="text"
                  required
                  className="mt-1 h-11 w-full rounded-xl border border-[#E8DDD6] px-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                />
              </div>
              <div>
                <label htmlFor="donate-email" className="block text-xs font-semibold text-[#352B27]">
                  Email Address *
                </label>
                <input
                  id="donate-email"
                  name="email"
                  type="email"
                  required
                  className="mt-1 h-11 w-full rounded-xl border border-[#E8DDD6] px-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                />
              </div>
              <div>
                <label htmlFor="donate-phone" className="block text-xs font-semibold text-[#352B27]">
                  Phone Number *
                </label>
                <input
                  id="donate-phone"
                  name="phone"
                  type="tel"
                  required
                  className="mt-1 h-11 w-full rounded-xl border border-[#E8DDD6] px-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                />
              </div>
              <div>
                <label htmlFor="donate-amount" className="block text-xs font-semibold text-[#352B27]">
                  Amount (INR)
                </label>
                <input
                  id="donate-amount"
                  name="amount"
                  type="text"
                  placeholder="e.g. ₹2,500"
                  className="mt-1 h-11 w-full rounded-xl border border-[#E8DDD6] px-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                />
              </div>
              <div>
                <label htmlFor="donate-ref" className="block text-xs font-semibold text-[#352B27]">
                  UPI / Transaction Reference
                </label>
                <input
                  id="donate-ref"
                  name="reference"
                  type="text"
                  placeholder="Optional reference ID"
                  className="mt-1 h-11 w-full rounded-xl border border-[#E8DDD6] px-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="donate-notes" className="block text-xs font-semibold text-[#352B27]">
                  Address / PAN for 80G Receipt (Optional)
                </label>
                <textarea
                  id="donate-notes"
                  name="notes"
                  rows={3}
                  placeholder="Share your address or cause preference..."
                  className="mt-1 w-full rounded-xl border border-[#E8DDD6] p-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(100deg,#B8152B_0%,#F07826_100%)] px-6 text-sm font-bold text-white shadow-[0_6px_16px_rgba(184,21,43,0.2)] transition hover:opacity-95 disabled:opacity-60"
            >
              <Heart aria-hidden="true" size={16} fill="currentColor" />
              {submitting ? "Submitting…" : "Submit 80G Receipt Request"}
              <ArrowRight aria-hidden="true" size={16} />
            </button>

            {formStatus && (
              <p
                role={submitted ? "status" : "alert"}
                className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-3 text-xs leading-5 ${
                  submitted
                    ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]"
                    : "border-[#F3C5CA] bg-[#FFF2F3] text-[#A70F24]"
                }`}
              >
                {submitted && (
                  <CheckCircle2 aria-hidden="true" size={16} className="shrink-0" />
                )}
                {formStatus}
              </p>
            )}

            <p className="mt-4 text-center text-[11px] leading-5 text-[#75635D]">
              Office: {siteConfig.contact.fullAddress} •{" "}
              <Link
                href="/connect/contact-us"
                className="font-semibold text-[#A70F24] hover:underline"
              >
                Contact Us
              </Link>
            </p>
          </form>
        </div>
      </section>

      {qrOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="donate-qr-modal-heading"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setQrOpen(false);
          }}
        >
          <div className="relative w-full max-w-[420px] rounded-[24px] border border-[#F2DDD0] bg-[#FFFDF9] p-6 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              aria-label="Close donation QR popup"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF0E5] text-[#8D111C] transition hover:bg-[#FBE2DB]"
            >
              <X size={18} />
            </button>
            <h3
              id="donate-qr-modal-heading"
              className="font-serif text-2xl font-bold text-[#8D111C]"
            >
              Scan to Donate
            </h3>
            <p className="mt-1 text-xs text-[#554A46]">
              All donations are eligible for 80G tax deductions.
            </p>
            <div className="mx-auto mt-4 w-fit rounded-2xl border border-[#F2DDD0] bg-white p-4 shadow-sm">
              <Image
                src="/donate/hrdyasara-upi-donation-qr.webp"
                alt="HrdyaSara Foundation UPI Donation QR Code"
                width={600}
                height={813}
                quality={95}
                className="h-auto w-[250px] object-contain sm:w-[310px]"
              />
            </div>
            <p className="mt-4 text-xs font-semibold text-[#C95C26]">
              80G Unique Registration No.{" "}
              <span className="font-bold text-[#46362F]">
                {siteConfig.registrationNumber}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
