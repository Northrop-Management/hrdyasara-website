"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  HandHeart,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  Send,
  UserRound,
  X,
  ZoomIn,
  type LucideIcon,
} from "lucide-react";
import {
  contactUsData,
  type ContactFieldIcon,
  type ContactMethodIcon,
} from "@/data/contact/contactUs";

const methodIcons: Record<ContactMethodIcon, LucideIcon> = {
  location: MapPin,
  email: Send,
  phone: Phone,
};

const fieldIcons: Record<ContactFieldIcon, LucideIcon> = {
  user: UserRound,
  email: Mail,
  phone: Phone,
};

export default function ContactUsPage() {
  const [formStatus, setFormStatus] = useState("");
  const [statusKind, setStatusKind] = useState<"success" | "error" | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    if (!qrOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setQrOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [qrOpen]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setFormStatus("");
    setStatusKind(null);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const firstName = String(formData.get("firstName") ?? "");
    const lastName = String(formData.get("lastName") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const message = String(formData.get("message") ?? "");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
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
        setStatusKind("error");
        setFormStatus(
          result?.error ?? "Unable to send your message. Please try again.",
        );
        return;
      }

      setStatusKind("success");
      setFormStatus(
        result.message ??
          "Thank you! We have sent a confirmation email to your inbox.",
      );
      form.reset();
    } catch {
      setStatusKind("error");
      setFormStatus("Network error. Please email contact@hrdyasara.org directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section
        aria-labelledby="contact-heading"
        className="relative isolate flex min-h-[225px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#A70F24_0%,#B8172A_55%,#921122_100%)] px-5 pb-[68px] pt-9 text-white sm:min-h-[255px] sm:px-8 sm:pb-[78px] sm:pt-11"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(244,111,91,0.2),transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-8 h-48 w-64 -rotate-12 rounded-[45%] bg-[#EC6D58]/20 blur-2xl"
        />
        <HandHeart
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-5 hidden h-28 w-28 rotate-[-12deg] text-[#FFA66B]/75 sm:block"
          strokeWidth={0.9}
        />
        <Leaf
          aria-hidden="true"
          className="pointer-events-none absolute right-[3%] top-2 hidden h-20 w-20 rotate-[28deg] text-[#FFA66B]/55 sm:block"
          strokeWidth={0.8}
        />

        <div className="relative z-10 mx-auto w-full max-w-[820px] text-center">
          <div className="mb-2 flex items-center justify-center gap-4 text-[10px] font-semibold tracking-[0.3em] text-[#FFF0E5] sm:text-xs">
            <span className="h-px w-8 bg-[#F7B27A]" />
            {contactUsData.hero.eyebrow}
            <span className="h-px w-8 bg-[#F7B27A]" />
          </div>
          <h1
            id="contact-heading"
            className="font-serif text-[clamp(1.75rem,5vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
          >
            {contactUsData.hero.heading}
          </h1>
          <p className="mx-auto mt-3 max-w-[600px] text-[13px] leading-5 text-[#FFF1E8] sm:text-[15px] sm:leading-6">
            {contactUsData.hero.description}
          </p>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 105"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[66px] w-full sm:h-[76px]"
        >
          <path
            d="M0 39C140 1 270 35 405 62c150 30 277 16 418-9 142-25 252 8 379 26 111 15 173-4 238-32v58H0Z"
            fill="#F58232"
          />
          <path
            d="M0 56C137 14 269 46 409 72c148 27 273 11 414-12 144-23 255 13 383 29 109 14 171-4 234-30v46H0Z"
            fill="#FFF8F2"
          />
        </svg>
      </section>

      <section
        aria-label="Contact details and enquiry form"
        className="relative overflow-hidden bg-[#FFF8F2] px-4 pb-14 pt-2 sm:px-7 sm:pb-16 lg:px-10"
      >
        <div className="relative z-10 mx-auto max-w-[1180px]">
          <div className="grid overflow-hidden rounded-[20px] border border-[#F2DDD0] bg-white/80 shadow-[0_8px_24px_rgba(89,35,27,0.08)] md:grid-cols-3">
            {contactUsData.contactMethods.map((method, index) => {
              const Icon = methodIcons[method.icon];

              return (
                <div
                  key={method.id}
                  className={`flex items-center gap-3 px-4 py-4 sm:px-5 ${
                    index < contactUsData.contactMethods.length - 1
                      ? "border-b border-[#F3DACC] md:border-b-0 md:border-r"
                      : ""
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#E96C24]">
                    <Icon aria-hidden="true" size={19} strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-[13px] font-bold text-[#2E2522] sm:text-sm">
                      {method.title}
                    </h2>
                    <div className="mt-0.5 space-y-0.5 text-[11px] leading-[1.35] text-[#554A46] sm:text-xs">
                      {method.lines.map((line) =>
                        typeof line === "string" ? (
                          <p key={line}>{line}</p>
                        ) : (
                          <a
                            key={line.href}
                            href={line.href}
                            className="block truncate hover:text-[#B71929]"
                          >
                            {line.label}
                          </a>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-[1.12fr_0.88fr]">
            <div className="flex flex-col gap-4">
              <form
                onSubmit={handleSubmit}
                className="rounded-[20px] border border-[#F2DDD0] bg-white/75 p-4 shadow-[0_8px_24px_rgba(89,35,27,0.06)] sm:p-5"
              >
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#7D101A] sm:text-[25px]">
                  {contactUsData.form.heading}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-1.5 block h-[2px] w-12 bg-[#F58232]"
                />
                <p className="mt-2 text-[10px] leading-4 text-[#635954] sm:text-[11px]">
                  {contactUsData.form.helper}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  {contactUsData.form.fields.map((field) => {
                    const Icon = fieldIcons[field.icon];

                    return (
                      <div
                        key={field.id}
                        className={
                          field.width === "full" ? "col-span-2" : "col-span-1"
                        }
                      >
                        <label className="sr-only" htmlFor={field.id}>
                          {field.label}
                        </label>
                        <div className="relative">
                          <Icon
                            aria-hidden="true"
                            className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9A8B83]"
                            strokeWidth={1.7}
                          />
                          <input
                            id={field.id}
                            name={field.name}
                            type={field.type}
                            autoComplete={field.autoComplete}
                            placeholder={field.placeholder}
                            required
                            className="h-10 w-full rounded-[10px] border border-[#E8DDD6] bg-white pl-9 pr-3 text-[11px] text-[#352B27] outline-none placeholder:text-[#8D817B] focus:border-[#D7643B] focus:ring-2 focus:ring-[#F9D7C8]/60 sm:h-10 sm:text-xs"
                          />
                        </div>
                      </div>
                    );
                  })}
                  <div className="col-span-2">
                    <label className="sr-only" htmlFor="contact-message">
                      {contactUsData.form.messageLabel}
                    </label>
                    <div className="relative">
                      <MessageCircle
                        aria-hidden="true"
                        className="absolute left-3 top-3 h-3.5 w-3.5 text-[#9A8B83]"
                        strokeWidth={1.7}
                      />
                      <textarea
                        id="contact-message"
                        name="message"
                        placeholder={contactUsData.form.messagePlaceholder}
                        required
                        rows={3}
                        className="min-h-[82px] w-full resize-y rounded-[10px] border border-[#E8DDD6] bg-white py-2.5 pl-9 pr-3 text-[11px] text-[#352B27] outline-none placeholder:text-[#8D817B] focus:border-[#D7643B] focus:ring-2 focus:ring-[#F9D7C8]/60 sm:text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-3 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#C71931_0%,#F07826_100%)] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.06em] text-white shadow-[0_5px_13px_rgba(194,47,37,0.18)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D] disabled:opacity-60"
                    >
                      {submitting ? "Sending…" : contactUsData.form.submitLabel}
                      <ArrowRight aria-hidden="true" size={15} />
                    </button>
                    {!formStatus && (
                      <p className="text-[10px] leading-4 text-[#766861]">
                        {contactUsData.form.submitNote}
                      </p>
                    )}
                  </div>
                  {formStatus && (
                    <p
                      role={statusKind === "error" ? "alert" : "status"}
                      aria-live="polite"
                      className={`rounded-xl border px-3.5 py-2.5 text-xs leading-5 ${
                        statusKind === "error"
                          ? "border-[#F3C5CA] bg-[#FFF2F3] text-[#A70F24]"
                          : "border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]"
                      }`}
                    >
                      {formStatus}
                    </p>
                  )}
                </div>
              </form>

              <div className="grid overflow-hidden rounded-[20px] border border-[#F2DDD0] bg-white/75 shadow-[0_8px_24px_rgba(89,35,27,0.06)] sm:grid-cols-[1fr_0.95fr]">
                <div className="relative min-h-[190px] overflow-hidden bg-[#E8EFE4] sm:min-h-[180px]">
                  <iframe
                    title="HrdyaSara Foundation Office Location Map"
                    src="https://maps.google.com/maps?q=130-B,+Ashirvad+Apartments,+Gautam+Nagar,+New+Delhi+110049&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[190px] w-full border-0"
                  />
                </div>
                <div className="flex items-center gap-3 px-4 py-4 sm:px-5">
                  <MapPin
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 fill-[#F07826] text-[#F07826]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h2 className="text-[13px] font-bold text-[#2E2522] sm:text-sm">
                      {contactUsData.location.heading}
                    </h2>
                    <p className="mt-1 text-[11px] leading-4 text-[#554A46] sm:text-xs">
                      {contactUsData.location.address.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                    <a
                      href={contactUsData.location.mapHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#F1A16F] px-3 py-1 text-[10px] font-semibold text-[#9E311D] hover:bg-[#FFF0E5]"
                    >
                      {contactUsData.location.mapButtonLabel}
                      <ArrowRight aria-hidden="true" size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-[20px] border-[4px] border-white bg-[#F0E7DF] shadow-[0_8px_24px_rgba(89,35,27,0.1)] sm:min-h-[300px]">
                <Image
                  src={contactUsData.image.src}
                  alt={contactUsData.image.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>

              <section
                aria-labelledby="donation-heading"
                className="grid min-h-[155px] overflow-hidden rounded-[20px] border border-[#F2DDD0] bg-white/75 shadow-[0_8px_24px_rgba(89,35,27,0.06)] sm:grid-cols-[0.88fr_1.12fr]"
              >
                <div className="flex min-h-[165px] items-center justify-center border-b border-[#F2DDD0] bg-[#FFFCF9] p-4 sm:border-b-0 sm:border-r">
                  {contactUsData.donation.qrCodeImage ? (
                    <button
                      type="button"
                      onClick={() => setQrOpen(true)}
                      aria-label="Enlarge donation QR code"
                      className="group relative flex flex-col items-center gap-2 rounded-2xl border border-[#F2DDD0] bg-white p-2.5 shadow-sm transition hover:border-[#C51F2D] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D]"
                    >
                      <Image
                        src={contactUsData.donation.qrCodeImage}
                        alt={contactUsData.donation.qrCodeAlt}
                        width={150}
                        height={150}
                        className="h-[132px] w-[132px] object-contain"
                      />
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#A70F24] group-hover:underline">
                        <ZoomIn aria-hidden="true" size={12} />
                        Click to enlarge QR
                      </span>
                    </button>
                  ) : (
                    <div className="flex h-full min-h-[112px] w-full flex-col items-center justify-center gap-2 rounded-xl bg-[#FFF2E8] px-3 text-center text-[#C74A24]">
                      <QrCode aria-hidden="true" className="h-10 w-10" />
                      <span className="text-[10px] font-semibold leading-4">
                        {contactUsData.donation.qrPlaceholder}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-center px-4 py-4">
                  <h2
                    id="donation-heading"
                    className="font-serif text-[19px] font-bold leading-tight text-[#8D111C] sm:text-[21px]"
                  >
                    {contactUsData.donation.heading}
                  </h2>
                  <p className="mt-1 text-[11px] leading-4 text-[#554A46]">
                    {contactUsData.donation.description}
                  </p>
                  <p className="mt-2 border-t border-[#F3DACC] pt-2 text-[10px] font-semibold leading-4 text-[#C95C26]">
                    {contactUsData.donation.registrationLabel}
                    <span className="mt-0.5 block font-bold text-[#46362F]">
                      {contactUsData.donation.registrationNumber}
                    </span>
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href="/donate"
                      className="inline-flex w-fit items-center gap-1 rounded-full bg-[#B83227] px-3.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#9F2821]"
                    >
                      Donate Now
                      <ArrowRight aria-hidden="true" size={13} />
                    </Link>
                    <a
                      href={contactUsData.donation.contactHref}
                      className="inline-flex w-fit items-center gap-1 text-[11px] font-bold text-[#C51F2D] underline decoration-[#F58232] underline-offset-4"
                    >
                      {contactUsData.donation.contactLabel}
                      <ArrowRight aria-hidden="true" size={13} />
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </div>

          <aside className="relative mt-5 overflow-hidden rounded-[18px] bg-[linear-gradient(100deg,#B8152B_0%,#D63A32_58%,#F07826_100%)] px-5 py-4 text-white shadow-[0_8px_22px_rgba(150,31,31,0.14)] sm:px-8 sm:py-5">
            <Leaf
              aria-hidden="true"
              className="pointer-events-none absolute -right-1 bottom-0 h-16 w-16 rotate-[-20deg] text-white/30 sm:h-20 sm:w-20"
              strokeWidth={1}
            />
            <div className="relative flex items-start gap-4 sm:gap-5">
              <span
                aria-hidden="true"
                className="font-serif text-[42px] font-bold leading-[0.8] text-white sm:text-[52px]"
              >
                “
              </span>
              <p className="border-l border-white/50 pl-4 font-serif text-[12px] leading-[1.65] text-white/95 sm:pl-5 sm:text-[14px]">
                {contactUsData.quote.text}
              </p>
            </div>
          </aside>
        </div>
      </section>

      {qrOpen && contactUsData.donation.qrCodeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-heading"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setQrOpen(false);
          }}
        >
          <div className="relative w-full max-w-[400px] rounded-[24px] border border-[#F2DDD0] bg-[#FFFDF9] p-6 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              aria-label="Close donation QR popup"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF0E5] text-[#8D111C] transition hover:bg-[#FBE2DB]"
            >
              <X size={18} />
            </button>
            <h3
              id="qr-modal-heading"
              className="font-serif text-2xl font-bold text-[#8D111C]"
            >
              Scan to Donate
            </h3>
            <p className="mt-1 text-xs text-[#554A46]">
              {contactUsData.donation.description}
            </p>
            <div className="mx-auto mt-4 w-fit rounded-2xl border border-[#F2DDD0] bg-white p-4 shadow-sm">
              <Image
                src={contactUsData.donation.qrCodeImage}
                alt={contactUsData.donation.qrCodeAlt}
                width={260}
                height={260}
                className="h-[240px] w-[240px] object-contain sm:h-[260px] sm:w-[260px]"
              />
            </div>
            <p className="mt-4 text-xs font-semibold text-[#C95C26]">
              {contactUsData.donation.registrationLabel}{" "}
              <span className="font-bold text-[#46362F]">
                {contactUsData.donation.registrationNumber}
              </span>
            </p>
            <Link
              href="/donate"
              onClick={() => setQrOpen(false)}
              className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#B83227] px-5 text-xs font-semibold text-white transition hover:bg-[#9F2821]"
            >
              Open Full Donation Page
              <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
