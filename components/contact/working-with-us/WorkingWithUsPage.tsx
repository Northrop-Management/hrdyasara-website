"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  HandHeart,
  Heart,
  Leaf,
  Mail,
  Phone,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import {
  workingWithUsData,
  type WorkingWithUsFieldIcon,
  type WorkingWithUsOpportunityIcon,
} from "@/data/contact/workingWithUs";

const fieldIcons: Record<WorkingWithUsFieldIcon, LucideIcon> = {
  user: UserRound,
  email: Mail,
  phone: Phone,
};

const opportunityIcons: Record<WorkingWithUsOpportunityIcon, LucideIcon> = {
  volunteer: HandHeart,
  collaborate: UsersRound,
  support: Heart,
};

export default function WorkingWithUsPage() {
  const [formStatus, setFormStatus] = useState("");
  const [statusKind, setStatusKind] = useState<"success" | "error" | null>(null);
  const [submitting, setSubmitting] = useState(false);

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
          type: "work",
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
          result?.error ?? "Unable to submit inquiry. Please try again.",
        );
        return;
      }

      setStatusKind("success");
      setFormStatus(
        result.message ??
          "Thank you! Your inquiry has been received and a confirmation email has been sent to your inbox.",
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
        aria-labelledby="working-with-us-heading"
        className="relative isolate flex min-h-[245px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#A70F24_0%,#B8172A_55%,#921122_100%)] px-5 pb-[70px] pt-10 text-white sm:min-h-[280px] sm:px-8 sm:pb-[82px] sm:pt-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(244,111,91,0.22),transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-8 h-48 w-64 -rotate-12 rounded-[45%] bg-[#EC6D58]/20 blur-2xl"
        />
        <Heart
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-5 hidden h-12 w-12 text-[#F7A45C]/80 sm:block"
          strokeWidth={1}
        />
        <Leaf
          aria-hidden="true"
          className="pointer-events-none absolute right-[3%] top-10 hidden h-20 w-20 rotate-[28deg] text-[#F7A45C]/55 sm:block"
          strokeWidth={0.8}
        />

        <div className="relative z-10 mx-auto w-full max-w-[900px] text-center">
          <div className="mb-3 flex items-center justify-center gap-4 text-[10px] font-semibold tracking-[0.3em] text-[#FFF0E5] sm:text-xs">
            <span className="h-px w-8 bg-[#F7B27A]" />
            {workingWithUsData.hero.eyebrow}
            <span className="h-px w-8 bg-[#F7B27A]" />
          </div>
          <h1
            id="working-with-us-heading"
            className="text-[clamp(1.75rem,5vw,3.8rem)] font-bold leading-[1.05] tracking-[-0.035em]"
          >
            {workingWithUsData.hero.heading}
          </h1>
          <span
            aria-hidden="true"
            className="mx-auto mt-1 block h-1 w-20 -rotate-2 rounded-full bg-[#F58232]"
          />
          <p className="mx-auto mt-3 max-w-[700px] text-[13px] leading-5 text-[#FFF1E8] sm:text-[15px] sm:leading-6">
            {workingWithUsData.hero.description}
          </p>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 115"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[68px] w-full sm:h-[80px]"
        >
          <path
            d="M0 19C120 13 182 74 350 83c146 8 220-36 382-26 152 9 228 47 379 26 127-18 214-80 329-61v93H0Z"
            fill="#F58232"
          />
          <path
            d="M0 42C127 30 190 85 354 92c146 7 221-33 380-25 151 8 232 43 378 23 126-17 215-71 328-55v80H0Z"
            fill="#ffffff"
          />
        </svg>
      </section>

      <section
        aria-label="Ways to work with HrdyaSara Foundation"
        className="relative overflow-hidden bg-white px-4 pb-14 pt-4 sm:px-7 sm:pb-16 sm:pt-5 lg:px-10"
      >
        <div className="relative z-10 mx-auto max-w-[1180px]">
          <section
            aria-labelledby="why-join-heading"
            className="relative overflow-hidden rounded-[20px] border border-[#F6E4D8] bg-white px-5 py-5 shadow-[0_8px_24px_rgba(89,35,27,0.06)] sm:px-7 sm:py-6"
          >
            <Leaf
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 h-16 w-16 rotate-[28deg] text-[#F4B37E]/45 sm:right-6 sm:h-20 sm:w-20"
              strokeWidth={0.9}
            />
            <div className="relative z-10">
              <div className="mb-2 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFE8DA] text-[#D73A24]">
                  <UsersRound aria-hidden="true" size={22} strokeWidth={1.8} />
                </span>
                <span
                  aria-hidden="true"
                  className="h-7 w-[2px] bg-[#F58232]"
                />
                <h2
                  id="why-join-heading"
                  className="text-[18px] font-bold tracking-[-0.02em] text-[#B71929] sm:text-[21px]"
                >
                  {workingWithUsData.introduction.heading}
                </h2>
              </div>
              <div className="space-y-2 pl-0.5 text-[12px] leading-[1.6] text-[#3F3733] sm:space-y-2.5 sm:text-[13px] sm:leading-[1.65]">
                {workingWithUsData.introduction.paragraphs.map(
                  (paragraph) => (
                    <p key={paragraph} className="max-w-[1080px]">
                      {paragraph}
                    </p>
                  ),
                )}
              </div>
            </div>
          </section>

          <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-2">
            <form
              onSubmit={handleSubmit}
              className="rounded-[20px] border border-white bg-[linear-gradient(145deg,#FFF9F4_0%,#FFFDFB_100%)] p-4 shadow-[0_8px_24px_rgba(89,35,27,0.07)] sm:p-5"
            >
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <h2 className="text-[20px] font-bold leading-tight tracking-[-0.02em] text-[#B71929] sm:text-[22px]">
                {workingWithUsData.form.heading}
              </h2>
              <span
                aria-hidden="true"
                className="mt-1.5 block h-[3px] w-16 -rotate-2 rounded-full bg-[#F58232]"
              />
              <p className="mt-2 text-[10px] leading-4 text-[#635954] sm:text-[11px]">
                {workingWithUsData.form.helper}
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {workingWithUsData.form.fields.map((field) => {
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
                          required={field.required}
                          className="h-10 w-full rounded-full border border-[#E8DDD6] bg-white/80 pl-9 pr-3 text-[11px] text-[#352B27] outline-none placeholder:text-[#786E69] focus:border-[#D7643B] focus:ring-2 focus:ring-[#F9D7C8]/60 sm:text-xs"
                        />
                      </div>
                    </div>
                  );
                })}
                <div className="col-span-2">
                  <label className="sr-only" htmlFor="working-with-us-message">
                    {workingWithUsData.form.messageLabel}
                  </label>
                  <textarea
                    id="working-with-us-message"
                    name="message"
                    placeholder={workingWithUsData.form.messagePlaceholder}
                    rows={4}
                    className="min-h-[90px] w-full resize-y rounded-[16px] border border-[#E8DDD6] bg-white/80 px-3.5 py-3 text-[11px] text-[#352B27] outline-none placeholder:text-[#786E69] focus:border-[#D7643B] focus:ring-2 focus:ring-[#F9D7C8]/60 sm:text-xs"
                  />
                </div>
              </div>

              <div className="mt-3 space-y-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(100deg,#C71931_0%,#F07826_100%)] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-white shadow-[0_5px_13px_rgba(194,47,37,0.18)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D] disabled:opacity-60"
                >
                  {submitting
                    ? "Submitting…"
                    : workingWithUsData.form.submitLabel}
                  <ArrowRight aria-hidden="true" size={16} />
                </button>
                {formStatus ? (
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
                ) : (
                  <p className="text-center text-[10px] leading-4 text-[#766861]">
                    {workingWithUsData.form.submitNote}
                  </p>
                )}
              </div>
            </form>

            <section
              aria-label="Join our community"
              className="flex flex-col rounded-[20px] border border-white bg-[linear-gradient(145deg,#FFF9F4_0%,#FFFDFB_100%)] p-4 shadow-[0_8px_24px_rgba(89,35,27,0.07)] sm:p-5"
            >
              <div className="relative min-h-[210px] flex-1 overflow-hidden rounded-[17px] bg-[#F1E8E1] sm:min-h-[245px]">
                <Image
                  src={workingWithUsData.community.image}
                  alt={workingWithUsData.community.imageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <p className="mt-3 border-l-[3px] border-[#F58232] pl-3 text-[12px] leading-[1.55] text-[#3F3733] sm:text-[13px]">
                {workingWithUsData.community.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {workingWithUsData.community.opportunities.map(
                  (opportunity) => {
                    const Icon = opportunityIcons[opportunity.icon];

                    return (
                      <a
                        key={opportunity.id}
                        href={opportunity.href}
                        className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[#FFF0E5] px-3.5 py-2 text-[11px] font-semibold text-[#A91A25] transition-colors hover:bg-[#FFE3D1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D] sm:text-xs"
                      >
                        <Icon
                          aria-hidden="true"
                          className="h-[17px] w-[17px] text-[#E74A24]"
                          strokeWidth={1.8}
                        />
                        {opportunity.label}
                      </a>
                    );
                  },
                )}
              </div>
            </section>
          </div>

          <aside className="relative mt-5 overflow-hidden rounded-[18px] bg-[linear-gradient(100deg,#B8152B_0%,#D63A32_58%,#F07826_100%)] px-5 py-4 text-white shadow-[0_8px_22px_rgba(150,31,31,0.14)] sm:px-8 sm:py-4.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 65"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full opacity-30"
            >
              <path
                d="M0 10c163 44 259 36 420 24 147-11 236-41 382-23 169 21 255 40 410 24 100-10 166-24 228-29v59H0Z"
                fill="#FCA24C"
              />
            </svg>
            <div className="relative flex items-center justify-center gap-4 sm:gap-5">
              <HandHeart
                aria-hidden="true"
                className="h-10 w-10 shrink-0 text-white sm:h-12 sm:w-12"
                strokeWidth={1.5}
              />
              <span
                aria-hidden="true"
                className="h-8 w-px shrink-0 bg-white/60"
              />
              <p className="text-center text-[13px] font-semibold leading-5 sm:text-[17px]">
                {workingWithUsData.closing.text}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
