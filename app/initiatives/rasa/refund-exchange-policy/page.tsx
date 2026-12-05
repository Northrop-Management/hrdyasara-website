import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Refund & Exchange Policy",
  description:
    "RaSa refund and exchange policy for damaged deliveries, product exchanges, and quality complaints.",
  path: "/initiatives/rasa/refund-exchange-policy",
});

const exchangeDetails = [
  "Complaint Order Number",
  "Invoice number",
  "Details of your request or complaint",
  "Images or videos to support the complaint with Batch details clearly visible as below, without which we cannot process the request",
];

const evidenceCases = [
  "In case the product is not sealed/ torn / defective products – clear images or video of the not sealed/ torn / defective products along with clear images or video of unsealed or torn (if any), mono-carton, and outer packaging images too. Please also send images to show the seal has been tampered with if that is the claim along with the above.",
  "In case the product received is empty or the volume of the product is less or the product is missing in the package or a wrong product has been delivered – clear images or video of the empty/ faulty/ product with less volume/ or the product missing/ or wrong product delivered along with clear images or video of spillage (if any wherever applicable), mono-carton and outer packaging images too.",
  "In case the internal packaging and the outer packaging received are very dirty – clear images or video of the complete open package received along with clear images or video of the mono-carton and outer packaging.",
];

const returnDocument = [
  "Address of dispatch",
  "Name & Address of the customer",
  "Order number",
  "Contents of the package",
];

const qualityDetails = [
  "Order number",
  "Product(s) that is highlighted for quality issue",
  "Details of your request",
  "Images or videos to support the complaint along with an image of the back label of the product where the Batch details are clearly visible",
];

export default function RefundExchangePolicyPage() {
  return (
    <>
      <section
        aria-labelledby="refund-policy-heading"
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
            id="refund-policy-heading"
            className="font-serif text-[clamp(2.1rem,4.6vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
          >
            Refund &amp; Exchange Policy
          </h1>
          <p className="mx-auto mt-3 max-w-[640px] text-[13px] leading-5 text-[#FFF1E8] sm:text-[15px] sm:leading-6">
            How to request an exchange or raise a quality complaint for a RaSa
            order.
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
        aria-label="Refund and exchange policy details"
        className="bg-[#FFF8F2] px-4 pb-16 pt-3 sm:px-7 sm:pb-20 sm:pt-5"
      >
        <article className="mx-auto max-w-[1000px] space-y-5 rounded-[20px] border border-[#F0E3DA] bg-white px-5 py-6 text-[14px] leading-7 text-[#554A45] shadow-[0_8px_24px_rgba(89,35,27,0.06)] sm:space-y-6 sm:rounded-[24px] sm:px-10 sm:py-10 sm:text-[15px]">
          <p>
            If you claim a Quality issue or a defect in the product or if it
            was damaged during the delivery process, please send us an email
            with the following details, within 48 hours of the delivery date.
            We will issue a product exchange for any product that is returned
            in a saleable and undamaged condition, in its original packaging,
            and can be verified to be damaged/faulty. Please allow one to three
            weeks from the day you return your package, for your exchange
            request to be fully processed and closed.
          </p>
          <p>
            Please write to us within 48 hours of receiving the product that
            you would like to exchange or refund at{" "}
            <a
              href="mailto:refunds@hrdyasarafoundation.org"
              className="font-medium text-[#A70F24] underline decoration-[#E7B7A8] underline-offset-4 hover:text-[#D23C4D]"
            >
              refunds@hrdyasarafoundation.org
            </a>{" "}
            with the following details:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            {exchangeDetails.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <ul className="list-disc space-y-3 pl-5">
            {evidenceCases.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Mono carton refers to the Hrdyasara foundation’s box/packaging the
            individual product comes in, while outer packaging refers to the
            larger box the entire order is shipped in. Images of both are
            required to process claims.
          </p>
          <p>
            Once all the details are received, it would take our team 3 working
            days to revert to the complaint/ query/ issue. In case an exchange
            is approved for your complaint, you will be informed of the same
            with an authorization number, and a reverse pick-up of the product
            will be arranged. In the case of a product refund, once your
            request is approved the refund will be reflected in your account
            within 10-15 days and you will be sent an email confirming the
            same.
          </p>
          <p>
            All products to be exchanged must be sent back to us packed in the
            same packaging as it was received in and physically accompanied in
            the reverse pick-up by the original receipt and a document that
            states the following:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            {returnDocument.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Please also email this document and share an image of the reverse
            pick-up consignment (inside and outside packaging) with our
            Customer Care representative whom you have been in touch with on
            email. Once the package is received by our warehouse team the
            exchange order will be processed within 24 hours. You will then be
            informed of the new consignment tracking details.
          </p>
          <p>Please note orders for Gift boxes are not applicable for exchange or refund here.</p>
          <p>Hrdya Sara Foundation is not responsible for damage after delivery.</p>

          <h2 className="border-t border-[#F0E3DA] pt-6 font-serif text-[1.55rem] font-semibold leading-tight text-[#A70F24] sm:text-[1.8rem]">
            Product Quality-Related Complaints
          </h2>
          <p>
            In the case of a product quality concern, please send us an email
            at{" "}
            <a
              href="mailto:info@hrdyasarafoundation.org"
              className="font-medium text-[#A70F24] underline decoration-[#E7B7A8] underline-offset-4 hover:text-[#D23C4D]"
            >
              info@hrdyasarafoundation.org
            </a>{" "}
            within 7 days of the date of receipt of the product and with the
            following details. We shall take 24 to 48 hours to review the email
            and revert back:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            {qualityDetails.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <p>
            In the case of a quality issue highlighted, our team will first
            connect with you and then our customer team representative will
            then request to have the product sent back to our factory for a
            quality assessment, the quality report will then be available post
            7 working days from receiving the product for quality check.
          </p>
          <p>
            All products to be shared for inspection must be physically
            accompanied in the reverse pick-up by the original receipt and a
            document that states the following:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            {returnDocument.map((item) => (
              <li key={`quality-${item}`}>{item}</li>
            ))}
          </ul>
          <p>
            Please also email this document and share an image of the reverse
            pick-up consignment (inside and outside packaging) with our
            Customer Care representative whom you have been in touch with by
            email.
          </p>
          <p>
            If the product passes the test and matches the complaint, we shall
            initiate a return/exchange process within 7 days of the consignment
            being received by our quality inspection team. The overall quality
            inspection process starting from pick-up to the final response
            would involve a time period of 3 weeks minimum.
          </p>
          <p>
            Damages due to neglect, improper usage, or wrong application will
            not be covered under our Exchange/Returns Policy. Exchange of
            product due to allergic/skin reactions is not applicable. Exchange
            of a product due to reasons including personal dislike of the
            product; dislike of the material; or dislike of color that cannot
            be backed by proof of quality issues with the product itself is not
            applicable.
          </p>
          <p className="font-semibold text-[#302724]">
            No cash refunds are permitted.
          </p>
        </article>
      </section>
    </>
  );
}
