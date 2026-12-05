export type WorkingWithUsFieldIcon = "user" | "email" | "phone";
export type WorkingWithUsFieldWidth = "half" | "full";
export type WorkingWithUsOpportunityIcon =
  | "volunteer"
  | "collaborate"
  | "support";

export type WorkingWithUsField = {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  type: "text" | "email" | "tel";
  autoComplete: string;
  icon: WorkingWithUsFieldIcon;
  width: WorkingWithUsFieldWidth;
  required: boolean;
};

export const workingWithUsData = {
  metadata: {
    title: "Work With Us | HrdyaSara Foundation",
    description:
      "Join HrdyaSara Foundation as a volunteer, collaborator, or supporter and help build a stronger, more inclusive community.",
  },
  hero: {
    eyebrow: "JOIN OUR JOURNEY",
    heading: "Work With Us",
    description:
      "Contribute your time, skills, family, organisation, and compassion to build a stronger and more inclusive community.",
  },
  introduction: {
    heading: "Why Join Us",
    paragraphs: [
      "Although the birth of Hrdya Sara took place on a sad note with our angel’s departure, that did not stop us from continuing to help and support people in distress. This in return helped us to form a happy and content community where we share, discuss, and find solutions to our challenges.",
      "It would be our pleasure to have you on board with us on our infinite journey. You could join Hrdya Sara and our community with your skills, time, family, organisation, and so on. Hrdya Sara is our sincerest vision through which Sara will now travel and see various places. And our friends who could not meet or see Sara and her journey due to various circumstances in life can now go down the memory lane. Please feel free to chat with us or email us.",
    ],
  },
  form: {
    heading: "Join Us & Let’s Make A Difference!",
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
        required: true,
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
        required: true,
      },
      {
        id: "email",
        name: "email",
        label: "Your Email",
        placeholder: "Your Email *",
        type: "email",
        autoComplete: "email",
        icon: "email",
        width: "full",
        required: true,
      },
      {
        id: "phone",
        name: "phone",
        label: "Phone",
        placeholder: "Phone",
        type: "tel",
        autoComplete: "tel",
        icon: "phone",
        width: "full",
        required: false,
      },
    ] satisfies WorkingWithUsField[],
    messageLabel: "Message",
    messagePlaceholder: "Message...",
    recipient: "contact@hrdyasara.org",
    subject: "Working with HrdyaSara Foundation",
    submitLabel: "Submit",
    submitNote: "You will receive a confirmation email shortly after submitting.",
  },
  community: {
    image: "/home/who-we-are/hrdyasara-foundation-community-group-portrait.webp",
    imageAlt: "HrdyaSara Foundation volunteers, families, and supporters together",
    description:
      "Volunteers, families, organisations, and well-wishers are always welcome to become part of our growing community.",
    opportunities: [
      {
        id: "volunteer",
        label: "Volunteer",
        icon: "volunteer",
        href: "/connect/volunteer-with-us",
      },
      {
        id: "collaborate",
        label: "Collaborate",
        icon: "collaborate",
        href: "mailto:contact@hrdyasara.org?subject=Collaborate%20with%20HrdyaSara",
      },
      {
        id: "support",
        label: "Support",
        icon: "support",
        href: "/connect/contact-us",
      },
    ] satisfies {
      id: string;
      label: string;
      icon: WorkingWithUsOpportunityIcon;
      href: string;
    }[],
  },
  closing: {
    text: "Together, we can create care, belonging, and meaningful change.",
  },
};
