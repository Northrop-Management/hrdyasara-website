export type ContactMethodIcon = "location" | "email" | "phone";
export type ContactFieldIcon = "user" | "email" | "phone";
export type ContactMethodLine = string | { label: string; href: string };

export type ContactFormField = {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  type: "text" | "email" | "tel";
  autoComplete: string;
  icon: ContactFieldIcon;
  width: "half" | "full";
};

export type ContactMethod = {
  id: string;
  title: string;
  icon: ContactMethodIcon;
  lines: ContactMethodLine[];
};

export const contactUsData = {
  metadata: {
    title: "Contact Us | HrdyaSara Foundation",
    description:
      "Get in touch with HrdyaSara Foundation to collaborate, support, or learn more about our work.",
  },
  hero: {
    eyebrow: "GET IN TOUCH",
    heading: "Contact Us",
    description:
      "We’d love to hear from you. Reach out to collaborate, support, or learn more about our work.",
  },
  contactMethods: [
    {
      id: "visit",
      title: "Visit Us",
      icon: "location",
      lines: [
        "Address: 130-B, Ashirvad Apartments,",
        "Gautam Nagar, New Delhi - 110049",
      ],
    },
    {
      id: "mail",
      title: "Mail Us",
      icon: "email",
      lines: [
        { label: "jayashree@hrdyasara.org", href: "mailto:jayashree@hrdyasara.org" },
        { label: "contact@hrdyasara.org", href: "mailto:contact@hrdyasara.org" },
      ],
    },
    {
      id: "call",
      title: "Call Us",
      icon: "phone",
      lines: [{ label: "+91 98732 04215", href: "tel:+919873204215" }],
    },
  ] satisfies ContactMethod[],
  form: {
    heading: "Get In Touch With Us",
    helper: "Your email address will not be published. Required fields are marked *",
    fields: [
      {
        id: "first-name",
        name: "firstName",
        label: "First Name",
        placeholder: "First Name *",
        type: "text",
        autoComplete: "given-name",
        icon: "user",
        width: "half",
      },
      {
        id: "last-name",
        name: "lastName",
        label: "Last Name",
        placeholder: "Last Name *",
        type: "text",
        autoComplete: "family-name",
        icon: "user",
        width: "half",
      },
      {
        id: "email",
        name: "email",
        label: "Email Address",
        placeholder: "Email Address *",
        type: "email",
        autoComplete: "email",
        icon: "email",
        width: "full",
      },
      {
        id: "phone",
        name: "phone",
        label: "Phone Number",
        placeholder: "Phone Number *",
        type: "tel",
        autoComplete: "tel",
        icon: "phone",
        width: "full",
      },
    ] satisfies ContactFormField[],
    messageLabel: "Your Message",
    messagePlaceholder: "Your Message *",
    recipient: "contact@hrdyasara.org",
    subject: "Contact request from HrdyaSara Foundation website",
    submitLabel: "Submit",
    submitNote: "You will receive a confirmation email shortly after submitting.",
  },
  image: {
    src: "/connect/contact-us/hrdyasara-community-event-banner.webp",
    alt: "HrdyaSara Foundation display banner at a community event",
  },
  location: {
    heading: "Our Location",
    address: ["130-B, Ashirvad Apartments,", "Gautam Nagar, New Delhi - 110049"],
    mapHref:
      "https://www.google.com/maps/search/?api=1&query=130-B%2C+Ashirvad+Apartments%2C+Gautam+Nagar%2C+New+Delhi+110049",
    mapLabel: "Open HrdyaSara Foundation in Google Maps",
    mapButtonLabel: "Open in Maps",
  },
  donation: {
    heading: "Donation",
    description: "All donations are eligible for 80G deductions.",
    registrationLabel: "Our Unique Registration No.",
    registrationNumber: "ACTH30671E20219",
    qrCodeImage: "/donate/hrdyasara-upi-donation-qr.webp",
    qrCodeAlt: "HrdyaSara Foundation donation QR code",
    qrPlaceholder: "Contact us for donation details",
    contactLabel: "Email us",
    contactHref: "mailto:contact@hrdyasara.org?subject=Donation%20enquiry",
  },
  quote: {
    text: "In the near future, the HrdyaSara Foundation will launch an online portal on our website to showcase and sell products crafted by our community. Additionally, we will feature and promote the work of specially-abled weavers from across the country on this platform.",
  },
};
