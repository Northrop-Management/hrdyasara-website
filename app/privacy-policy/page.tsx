import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Learn how HrdyaSara Foundation collects, uses, shares, and protects personal information.",
  path: "/privacy-policy",
});

type PolicyPoint = {
  label: string;
  text: string;
};

function PolicyPoints({ items }: { items: PolicyPoint[] }) {
  return (
    <ul className="mt-4 list-disc space-y-3 pl-5 text-[14px] leading-7 text-[#554A45] sm:text-[15px]">
      {items.map((item) => (
        <li key={item.label}>
          <strong className="font-semibold text-[#302724]">{item.label}</strong>
          {` ${item.text}`}
        </li>
      ))}
    </ul>
  );
}

const collectedInformation: PolicyPoint[] = [
  {
    label: "Contact information.",
    text: "We might collect your name, email, mobile number, phone number, street, city, state, pincode, country, and IP address.",
  },
  {
    label: "Payment and billing information.",
    text: "We might collect your billing name, billing address, and payment method when you buy a ticket. We NEVER collect your credit card number, credit card expiry date, or other details pertaining to your credit card on our website. Credit card information will be obtained and processed by our online payment partner CC Avenue.",
  },
  {
    label: "Information you post.",
    text: "We collect the information you post in a public space on our website or on a third-party social media site belonging to Hrdyasara.org or Hrdyasarafoundation.org.",
  },
  {
    label: "Demographic information.",
    text: "We may collect demographic information about you, products you like, products you show interest in, or any other information provided by you during the use of our website. We might collect this as a part of a survey also.",
  },
  {
    label: "Other information.",
    text: "If you use our website, we may collect information about your IP address and the browser you’re using. We might look at what site you came from, the duration of time spent on our website, pages accessed, or what site you visit when you leave us. We might also collect the type of mobile device you are using or the version of the operating system your computer or device is running.",
  },
];

const collectionMethods: PolicyPoint[] = [
  {
    label: "We collect information directly from you.",
    text: "We collect information directly from you when you purchase a product or subscribe. We also collect information if you post a comment on our websites or ask us a question through phone or email.",
  },
  {
    label: "We collect information from you passively.",
    text: "We use tracking tools like Google Analytics, Google Webmaster, browser cookies, and web beacons for collecting information about your usage of our website.",
  },
  {
    label: "We get information about you from third parties.",
    text: "For example, if you use an integrated social media feature on our websites. The third-party social media site will give us certain information about you. This could include your name and email address.",
  },
];

const informationUses: PolicyPoint[] = [
  {
    label: "We use the information to contact you.",
    text: "We might use the information you provide to contact you for confirmation of a purchase on our website or for other promotional purposes.",
  },
  {
    label: "We use information to respond to your requests or questions.",
    text: "We might use your information to confirm your registration for an event or contest.",
  },
  {
    label: "We use information to improve our products and services.",
    text: "We might use your information to customize your experience with us. This could include displaying content based on your preferences.",
  },
  {
    label: "We use information to look at site trends and customer interests.",
    text: "We may use your information to make our website and products better. We may combine information we get from you with information about you we get from third parties.",
  },
  {
    label: "We use the information for security purposes.",
    text: "We may use information to protect our company, our customers, or our websites.",
  },
  {
    label: "We use the information for marketing purposes.",
    text: "We might send you information about special promotions or offers. We might also tell you about new features or products. These might be our own offers or products, or third-party offers or products we think you might find interesting. Or, for example, if you buy tickets from us we’ll enroll you in our newsletter.",
  },
  {
    label: "We use the information to send you transactional communications.",
    text: "We might send you emails or SMS about your account or a ticket purchase.",
  },
  {
    label: "We use information as otherwise permitted by law.",
    text: "",
  },
];

const informationSharing: PolicyPoint[] = [
  {
    label: "We will share information with third parties who perform services on our behalf.",
    text: "We share information with vendors who help us manage our online registration process, payment processors, or transactional message processors. Some vendors may be located outside of India.",
  },
  {
    label: "We will share information with our business partners.",
    text: "This includes a third party who provides or sponsors an event, or who operates a venue where we hold events. Our partners use the information we give them as described in their privacy policies.",
  },
  {
    label: "We may share information if we think we have to in order to comply with the law or to protect ourselves.",
    text: "We will share information to respond to a court order or subpoena. We may also share it if a government agency or investigatory body requests it. Or, we might also share information when we are investigating potential fraud.",
  },
  {
    label: "We may share information with any successor to all or part of our business.",
    text: "For example, if part of our business is sold we may give our customer list as part of that transaction.",
  },
  {
    label: "We may share your information for reasons not described in this policy.",
    text: "We will tell you before we do this.",
  },
];

function PolicySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-[#F0E3DA] pt-6 sm:pt-8">
      <h2 className="font-serif text-[20px] font-semibold leading-tight text-[#3A2925] sm:text-[24px]">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <section
        aria-labelledby="privacy-policy-heading"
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
            YOUR PRIVACY
            <span className="h-px w-8 bg-[#F7B27A]" />
          </div>
          <h1
            id="privacy-policy-heading"
            className="font-serif text-[clamp(1.75rem,5vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
          >
            Privacy Policy
          </h1>
          <p className="mx-auto mt-3 max-w-[600px] text-[13px] leading-5 text-[#FFF1E8] sm:text-[15px] sm:leading-6">
            How we collect, use, and share information when you visit our
            website.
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
        aria-label="Privacy policy details"
        className="bg-[#FFF8F2] px-4 pb-16 pt-3 sm:px-7 sm:pb-20 sm:pt-5"
      >
        <article className="mx-auto max-w-[1000px] rounded-[20px] border border-[#F0E3DA] bg-white px-5 py-6 shadow-[0_8px_24px_rgba(89,35,27,0.06)] sm:rounded-[24px] sm:px-10 sm:py-10">
          <p className="text-[14px] leading-7 text-[#554A45] sm:text-[15px]">
            hrdyasara.org or hrdyasarafoundation.org recognises the importance
            of maintaining your privacy. We value your privacy and appreciate
            your trust in us. This Policy describes how we treat user
            information we collect on{" "}
            <a
              href="http://www.hrdyasara.org/"
              className="font-medium text-[#A70F24] underline decoration-[#E7B7A8] underline-offset-4 hover:text-[#D23C4D]"
            >
              http://www.hrdyasara.org
            </a>{" "}
            or{" "}
            <a
              href="https://hrdyasarafoundation.org/"
              className="font-medium text-[#A70F24] underline decoration-[#E7B7A8] underline-offset-4 hover:text-[#D23C4D]"
            >
              https://hrdyasarafoundation.org/
            </a>{" "}
            and other offline sources. This Privacy Policy applies to current
            and former visitors to our website and to our online customers. By
            visiting and/or using our website, you agree to this Privacy
            Policy.
          </p>
          <p className="mt-4 text-[14px] leading-7 text-[#554A45] sm:text-[15px]">
            hrdyasara.org or hrdyasarafoundation.org is a property of Hrdyasara
            Foundation, an Indian Non-Profit Organisation registered under the
            Companies Act, 2013 having its registered office at 130-B, Ashirvad
            Apartments, Gautam Nagar, New Delhi - 110049.
          </p>

          <div className="mt-7 space-y-7 sm:mt-9 sm:space-y-9">
            <PolicySection title="The information we collect">
              <PolicyPoints items={collectedInformation} />
            </PolicySection>

            <PolicySection title="We collect information in different ways">
              <PolicyPoints items={collectionMethods} />
            </PolicySection>

            <PolicySection title="We use your personal information in many ways">
              <PolicyPoints items={informationUses} />
            </PolicySection>

            <PolicySection title="Sharing of information with third parties">
              <PolicyPoints items={informationSharing} />
            </PolicySection>

            <PolicySection title="Email opt-out">
              <p className="mt-3 text-[14px] leading-7 text-[#554A45] sm:text-[15px]">
                You can opt out of receiving our marketing emails. To stop
                receiving our promotional emails, please email{" "}
                <a
                  href="mailto:unsubscribe@Hrdyasara.org"
                  className="font-medium text-[#A70F24] underline decoration-[#E7B7A8] underline-offset-4 hover:text-[#D23C4D]"
                >
                  unsubscribe@Hrdyasara.org
                </a>{" "}
                or Hrdyasarafoundation.org. It may take about ten days to
                process your request. Even if you opt out of getting marketing
                messages, we will still be sending you transactional messages
                through email and SMS about your purchases.
              </p>
            </PolicySection>

            <PolicySection title="Third-party sites">
              <p className="mt-3 text-[14px] leading-7 text-[#554A45] sm:text-[15px]">
                If you click on one of the links to third-party websites, you
                may be taken to websites we do not control. This policy does
                not apply to the privacy practices of those websites. Read the
                privacy policy of other websites carefully. We are not
                responsible for these third-party sites.
              </p>
            </PolicySection>

            <PolicySection title="Grievance Officer">
              <p className="mt-3 text-[14px] leading-7 text-[#554A45] sm:text-[15px]">
                In accordance with Information Technology Act 2000 and rules
                made thereunder, the name and contact details of the Grievance
                Officer are provided below:
              </p>
              <address className="mt-4 space-y-1 not-italic text-[14px] leading-7 text-[#554A45] sm:text-[15px]">
                <strong className="font-semibold text-[#302724]">
                  Mrs. Jayshree S Godwin
                </strong>
                <br />
                130-B, Ashirvad Apartments, Gautam Nagar, New Delhi - 110049
                <br />
                Phone: 80063 33031
                <br />
                Email:{" "}
                <a
                  href="mailto:Jayashree@Hrdyasara.org"
                  className="font-medium text-[#A70F24] underline decoration-[#E7B7A8] underline-offset-4 hover:text-[#D23C4D]"
                >
                  Jayashree@Hrdyasara.org
                </a>{" "}
                or{" "}
                <a
                  href="mailto:info@Hrdyasara.org"
                  className="font-medium text-[#A70F24] underline decoration-[#E7B7A8] underline-offset-4 hover:text-[#D23C4D]"
                >
                  info@Hrdyasara.org
                </a>
              </address>
            </PolicySection>

            <PolicySection title="Questions or privacy concerns">
              <p className="mt-3 text-[14px] leading-7 text-[#554A45] sm:text-[15px]">
                If you have any questions about this Policy or other privacy
                concerns, you can also email us at{" "}
                <a
                  href="mailto:Jayashree@Hrdyasara.org"
                  className="font-medium text-[#A70F24] underline decoration-[#E7B7A8] underline-offset-4 hover:text-[#D23C4D]"
                >
                  Jayashree@Hrdyasara.org
                </a>{" "}
                or{" "}
                <a
                  href="mailto:info@Hrdyasara.org"
                  className="font-medium text-[#A70F24] underline decoration-[#E7B7A8] underline-offset-4 hover:text-[#D23C4D]"
                >
                  info@Hrdyasara.org
                </a>
                .
              </p>
            </PolicySection>

            <PolicySection title="Updates to this policy">
              <p className="mt-3 text-[14px] leading-7 text-[#554A45] sm:text-[15px]">
                This Privacy Policy was last updated on 05.11.2024. From time
                to time we may change our privacy practices. We will notify
                you of any material changes to this policy as required by law.
                We will also post an updated copy on our website. Please check
                our site periodically for updates.
              </p>
            </PolicySection>

            <PolicySection title="Jurisdiction">
              <p className="mt-3 text-[14px] leading-7 text-[#554A45] sm:text-[15px]">
                If you choose to visit the website, your visit and any dispute
                over privacy are subject to this Policy and the website’s terms
                of use. In addition to the foregoing, any disputes arising
                under this Policy shall be governed by the laws of India.
              </p>
            </PolicySection>
          </div>
        </article>
      </section>
    </>
  );
}
