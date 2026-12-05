"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Award,
  CalendarDays,
  Cross,
  HandHeart,
  Mail,
  Music,
  Palette,
  PawPrint,
  Phone,
  Soup,
  TreePine,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import {
  volunteerWithUsData,
  type VolunteerFieldIcon,
  type VolunteerInterestIcon,
} from "@/data/contact/volunteerWithUs";

const fieldIcons: Record<VolunteerFieldIcon, LucideIcon> = {
  user: UserRound,
  email: Mail,
  phone: Phone,
};

const interestIcons: Record<VolunteerInterestIcon, LucideIcon> = {
  tree: TreePine,
  food: Soup,
  music: Music,
  art: Palette,
  animals: PawPrint,
  medical: Cross,
  award: Award,
  musicLevels: Music,
  event: CalendarDays,
};

export default function VolunteerWithUsPage() {
  const [formStatus, setFormStatus] = useState("");
  const [statusKind, setStatusKind] = useState<"success" | "error" | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const images = volunteerWithUsData.images;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || images.length < 2) return;

    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [images.length]);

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
    const interests = formData
      .getAll("interests")
      .map((interest) => String(interest));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "volunteer",
          firstName,
          lastName,
          email,
          phone,
          interests,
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
          result?.error ?? "Unable to submit application. Please try again.",
        );
        return;
      }

      setStatusKind("success");
      setFormStatus(
        result.message ??
          "Thank you for volunteering! A confirmation email has been sent to your inbox.",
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
        aria-labelledby="volunteer-heading"
        className="relative isolate flex min-h-[150px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#D32F43_0%,#B91831_58%,#D93438_100%)] px-5 py-7 text-white sm:min-h-[170px] sm:py-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,132,88,0.2),transparent_68%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M905 150c125-24 220-34 310-64 92-31 160-62 225-86v150H905Z"
            fill="#F58232"
          />
          <path
            d="M990 150c117-24 203-36 292-67 61-21 112-44 158-68v135H990Z"
            fill="#D52D3C"
          />
        </svg>
        <div className="relative z-10 mx-auto text-center">
          <div className="mb-1 flex items-center justify-center gap-5 text-[#FF9A45]">
            <span
              aria-hidden="true"
              className="h-[3px] w-10 rounded-full bg-[#FF9A45]"
            />
            <HandHeart aria-hidden="true" className="h-10 w-10 text-white" strokeWidth={1.6} />
            <span
              aria-hidden="true"
              className="h-[3px] w-10 rounded-full bg-[#FF9A45]"
            />
          </div>
          <h1
            id="volunteer-heading"
            className="text-[clamp(2rem,4vw,2.8rem)] font-semibold leading-tight tracking-[-0.025em]"
          >
            {volunteerWithUsData.hero.heading}
          </h1>
        </div>
      </section>

      <section
        aria-label="Volunteer opportunities"
        className="relative overflow-hidden bg-white px-4 pb-14 pt-4 sm:px-7 sm:pb-16 sm:pt-5 lg:px-10"
      >
        <div className="mx-auto max-w-[1100px]">
          <div className="relative rounded-[22px] bg-[linear-gradient(110deg,#FFF7F2_0%,#FFF9F6_100%)] px-6 py-5 shadow-[0_6px_20px_rgba(89,35,27,0.035)] sm:px-10 sm:py-5">
            <span
              aria-hidden="true"
              className="absolute bottom-7 left-5 top-7 w-[4px] rounded-full bg-[linear-gradient(#E8343D,#F58232)] sm:left-10"
            />
            <p className="mx-auto max-w-[930px] text-center text-[13px] leading-[1.6] text-[#30313B] sm:text-[14px] sm:leading-[1.65]">
              {volunteerWithUsData.introduction}
            </p>
          </div>

          <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <form
              onSubmit={handleSubmit}
              className="rounded-[20px] border border-[#F6E8E1] bg-white p-4 shadow-[0_8px_24px_rgba(89,35,27,0.055)] sm:p-6"
            >
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#FFF0E8] text-[#E74A35]">
                  <UsersRound aria-hidden="true" size={27} strokeWidth={1.8} />
                </span>
                <div>
                  <h2 className="text-[21px] font-bold leading-tight tracking-[-0.02em] text-[#C92739] sm:text-[24px]">
                    {volunteerWithUsData.form.heading}
                  </h2>
                  <p className="mt-1 text-[12px] leading-5 text-[#625C5B] sm:text-[13px]">
                    {volunteerWithUsData.form.helper}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {volunteerWithUsData.form.fields.map((field) => {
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
                          className="absolute left-3.5 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-[#F17624]"
                          strokeWidth={1.8}
                        />
                        <input
                          id={field.id}
                          name={field.name}
                          type={field.type}
                          autoComplete={field.autoComplete}
                          placeholder={field.placeholder}
                          required={field.required}
                          className="h-10 w-full rounded-[13px] border border-[#DDD9D7] bg-white pl-10 pr-3 text-[12px] text-[#352B27] outline-none placeholder:text-[#565159] focus:border-[#D7643B] focus:ring-2 focus:ring-[#F9D7C8]/60 sm:text-[13px]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <fieldset className="mt-4">
                <legend className="mb-2 text-[15px] font-bold text-[#C92739] sm:text-[16px]">
                  {volunteerWithUsData.form.interestsHeading}
                </legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
                  {volunteerWithUsData.form.interests.map((interest) => {
                    const Icon = interestIcons[interest.icon];

                    return (
                      <label
                        key={interest.id}
                        className="flex min-h-9 cursor-pointer items-center gap-2 rounded-[10px] bg-[#FFF7F2] px-2.5 py-1.5 text-[11px] leading-4 text-[#37343A] transition-colors hover:bg-[#FFF0E6] sm:text-[12px]"
                      >
                        <input
                          type="checkbox"
                          name="interests"
                          value={interest.label}
                          className="h-3.5 w-3.5 shrink-0 accent-[#D23C4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D]"
                        />
                        <Icon
                          aria-hidden="true"
                          className="h-[19px] w-[19px] shrink-0 text-[#F17624]"
                          strokeWidth={1.8}
                        />
                        <span>{interest.label}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-5 space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-10 items-center justify-center gap-3 rounded-full bg-[linear-gradient(100deg,#D9273F_0%,#F58232_100%)] px-7 text-[13px] font-bold uppercase text-white shadow-[0_5px_13px_rgba(194,47,37,0.16)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D] disabled:opacity-60"
                  >
                    {submitting
                      ? "Submitting…"
                      : volunteerWithUsData.form.submitLabel}
                    <ArrowRight aria-hidden="true" size={18} />
                  </button>
                  {!formStatus && (
                    <p className="text-[10px] leading-4 text-[#766861]">
                      {volunteerWithUsData.form.submitNote}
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

            <div className="relative flex min-h-[320px] flex-col items-center justify-center px-2 py-3 sm:min-h-[380px] sm:px-4 lg:min-h-0">
              <div
                aria-hidden="true"
                className="absolute inset-x-3 inset-y-4 rotate-[-5deg] rounded-[30px] bg-[#F9A16C] sm:inset-x-5 sm:inset-y-6"
              />
              <div className="relative h-full min-h-[310px] w-full overflow-hidden rounded-[24px] border-[6px] border-white bg-[#F2E8E1] shadow-[0_12px_24px_rgba(89,35,27,0.16)] sm:min-h-[360px]">
                {images.map((image, index) => (
                  <Image
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    className={`object-cover object-center transition-opacity duration-700 ${
                      index === activeImage
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                    }`}
                  />
                ))}
              </div>
              <div
                className="relative z-10 mt-3 flex items-center justify-center gap-2"
                role="tablist"
                aria-label="Volunteer photos"
              >
                {images.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    role="tab"
                    aria-selected={index === activeImage}
                    aria-label={`Show photo ${index + 1}`}
                    onClick={() => setActiveImage(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      index === activeImage
                        ? "w-6 bg-[#E24B38]"
                        : "w-2.5 bg-[#E7C3B4] hover:bg-[#F58232]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
