import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Shipping Policy",
  description:
    "RaSa shipping policy for dispatch location, delivery timelines, charges, and claims.",
  path: "/initiatives/rasa/shipping-policy",
});

const policyPoints = [
  {
    label: "Dispatch Location",
    text: "Purchases are shipped from our warehouse in New Delhi – 110049 by courier.",
  },
  {
    label: "Dispatch Timeline",
    text: "Orders placed before 3 PM will be dispatched the next day. Orders placed after this time will be dispatched within 48 hours, from Monday to Saturday only*.",
  },
  {
    label: "COVID-19 Notice",
    text: "Due to the recent pandemic, delivery timelines may be affected. We appreciate your patience in case of delays. We are currently accepting online orders for shipping within India, but reserve the right to pause deliveries to any region if necessary.",
  },
  {
    label: "Delivery Hours",
    text: "Deliveries are made between 10:00 AM and 6:00 PM, Monday to Saturday, excluding public holidays.",
  },
  {
    label: "Signature Requirement",
    text: "Goods must be signed for upon delivery. If you are unavailable, please arrange for someone else to sign, such as a family member, colleague, or neighbor. However, we are not responsible for goods signed for by someone else.",
  },
  {
    label: "OTP Verification",
    text: "Certain courier partners may require an OTP for delivery completion. The OTP will be sent to the phone number provided when the order is placed.",
  },
  {
    label: "Post-Delivery Responsibility",
    text: "We are not responsible for damage after delivery.",
  },
  {
    label: "Claims",
    text: "Any claims for shortages or damages must be reported to customer service within 48 hours of delivery.",
  },
  {
    label: "Shipping Charges",
    text: "Shipping and handling rates vary based on product, packaging, size, volume, type, and other factors. Charges are provided at checkout before payment.",
  },
];

const notes = [
  "Orders placed on Sunday will be dispatched within 48 hours.",
  "Not applicable on public holidays.",
  "Not applicable on offer days.",
];

export default function ShippingPolicyPage() {
  return (
    <>
      <section
        aria-labelledby="shipping-policy-heading"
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
        <div className="relative z-10 mx-auto w-full max-w-[820px] text-center">
          <div className="mb-2 flex items-center justify-center gap-4 text-[10px] font-semibold tracking-[0.3em] text-[#FFF0E5] sm:text-xs">
            <span className="h-px w-8 bg-[#F7B27A]" />
            RASA
            <span className="h-px w-8 bg-[#F7B27A]" />
          </div>
          <h1
            id="shipping-policy-heading"
            className="font-serif text-[clamp(1.75rem,5vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
          >
            Shipping Policy
          </h1>
          <p className="mx-auto mt-3 max-w-[600px] text-[13px] leading-5 text-[#FFF1E8] sm:text-[15px] sm:leading-6">
            How RaSa orders are dispatched, delivered, and handled after they
            leave our warehouse.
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
        aria-label="Shipping policy details"
        className="bg-[#FFF8F2] px-4 pb-16 pt-3 sm:px-7 sm:pb-20 sm:pt-5"
      >
        <article className="mx-auto max-w-[1000px] rounded-[20px] border border-[#F0E3DA] bg-white px-5 py-6 shadow-[0_8px_24px_rgba(89,35,27,0.06)] sm:rounded-[24px] sm:px-10 sm:py-10">
          <ul className="space-y-5 text-[14px] leading-7 text-[#554A45] sm:space-y-6 sm:text-[15px]">
            {policyPoints.map((point) => (
              <li key={point.label}>
                <strong className="font-semibold text-[#302724]">
                  {point.label}:
                </strong>{" "}
                {point.text}
              </li>
            ))}
          </ul>

          <ul className="mt-8 space-y-2 border-t border-[#F0E3DA] pt-6 text-[14px] leading-7 text-[#554A45] sm:text-[15px]">
            {notes.map((note) => (
              <li key={note}>* {note}</li>
            ))}
          </ul>
        </article>
      </section>
    </>
  );
}
