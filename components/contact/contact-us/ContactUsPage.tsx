"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fullName = `${formData.get("firstName")} ${formData.get("lastName")}`;
    const body = [
      `Name: ${fullName}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone")}`,
      "",
      "Message:",
      formData.get("message"),
    ].join("\n");
    const mailto = `mailto:${contactUsData.form.recipient}?subject=${encodeURIComponent(
      contactUsData.form.subject,
    )}&body=${encodeURIComponent(body)}`;

    setFormStatus(contactUsData.form.submitNote);
    window.location.href = mailto;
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
            className="font-serif text-[clamp(2.4rem,5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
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

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,#C71931_0%,#F07826_100%)] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.06em] text-white shadow-[0_5px_13px_rgba(194,47,37,0.18)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D]"
                  >
                    {contactUsData.form.submitLabel}
                    <ArrowRight aria-hidden="true" size={15} />
                  </button>
                  <p
                    aria-live="polite"
                    className="text-[10px] leading-4 text-[#766861]"
                  >
                    {formStatus || contactUsData.form.submitNote}
                  </p>
                </div>
              </form>

              <div className="grid overflow-hidden rounded-[20px] border border-[#F2DDD0] bg-white/75 shadow-[0_8px_24px_rgba(89,35,27,0.06)] sm:grid-cols-[1fr_0.95fr]">
                <a
                  href={contactUsData.location.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={contactUsData.location.mapLabel}
                  className="group relative min-h-[150px] overflow-hidden bg-[#E8EFE4] sm:min-h-[145px]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 520 260"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 h-full w-full transition-transform duration-300 group-hover:scale-105"
                  >
                    <rect width="520" height="260" fill="#E8EFE4" />
                    <path
                      d="M-20 240 110 75 225 220 355 30 540 190M15-20l105 105 85-100M270 290l-12-115 127-70 156 35"
                      fill="none"
                      stroke="#FFFDF8"
                      strokeWidth="22"
                    />
                    <path
                      d="M-20 240 110 75 225 220 355 30 540 190M15-20l105 105 85-100M270 290l-12-115 127-70 156 35"
                      fill="none"
                      stroke="#D4DCCB"
                      strokeWidth="2"
                    />
                    <path
                      d="M0 133 145 116l74 52 117-8M215 260l58-92 82-25 45-143"
                      fill="none"
                      stroke="#FDFBF5"
                      strokeWidth="12"
                    />
                  </svg>
                  <MapPin
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 fill-[#C51F2D] text-white drop-shadow-md"
                    strokeWidth={1.8}
                  />
                </a>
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
                <div className="flex min-h-[145px] items-center justify-center border-b border-[#F2DDD0] bg-[#FFFCF9] p-4 sm:border-b-0 sm:border-r">
                  {contactUsData.donation.qrCodeImage ? (
                    <Image
                      src={contactUsData.donation.qrCodeImage}
                      alt={contactUsData.donation.qrCodeAlt}
                      width={148}
                      height={148}
                      className="h-full max-h-[145px] w-full max-w-[145px] object-contain"
                    />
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
                  <a
                    href={contactUsData.donation.contactHref}
                    className="mt-2 inline-flex w-fit items-center gap-1 text-[11px] font-bold text-[#C51F2D] underline decoration-[#F58232] underline-offset-4"
                  >
                    {contactUsData.donation.contactLabel}
                    <ArrowRight aria-hidden="true" size={13} />
                  </a>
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
    </>
  );
}
