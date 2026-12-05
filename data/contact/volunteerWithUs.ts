export type VolunteerFieldIcon = "user" | "email" | "phone";
export type VolunteerInterestIcon =
  | "tree"
  | "food"
  | "music"
  | "art"
  | "animals"
  | "medical"
  | "award"
  | "musicLevels"
  | "event";

export type VolunteerFormField = {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  type: "text" | "email" | "tel";
  autoComplete: string;
  icon: VolunteerFieldIcon;
  width: "half" | "full";
  required: boolean;
};

export const volunteerWithUsData = {
  metadata: {
    title: "Volunteer With Us | HrdyaSara Foundation",
    description:
      "Volunteer with HrdyaSara Foundation in art, music, mass media, networking, and community support.",
  },
  hero: {
    heading: "Volunteer With Us",
  },
  introduction:
    "Hrdya Sara is excited to welcome volunteers passionate about contributing in the fields of art, music, mass media, and networking. We believe these areas are vital in nurturing the creativity and development of our children. Volunteers will have the opportunity to make a meaningful impact while also gaining valuable experience. Upon completion of their assignments with us, we will provide certificates and letters of appreciation as a token of our gratitude for their support and dedication. We look forward to collaborating with individuals who share our vision of making a difference.",
  form: {
    heading: "Lend A Helping Hand",
    helper: "Fill out the form below and let us know how you’d like to contribute.",
    fields: [
      {
        id: "volunteer-first-name",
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
        id: "volunteer-last-name",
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
        id: "volunteer-email",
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
        id: "volunteer-phone",
        name: "phone",
        label: "Phone",
        placeholder: "Phone",
        type: "tel",
        autoComplete: "tel",
        icon: "phone",
        width: "full",
        required: false,
      },
    ] satisfies VolunteerFormField[],
    interestsHeading: "How would you like to contribute?",
    interests: [
      { id: "tree", label: "Gift a tree", icon: "tree" },
      { id: "food", label: "Share food", icon: "food" },
      { id: "music", label: "Share your music", icon: "music" },
      { id: "art", label: "Share an art class", icon: "art" },
      { id: "animals", label: "Care for animals", icon: "animals" },
      { id: "medical", label: "Sponsor medical help", icon: "medical" },
      { id: "awards", label: "Sponsor awards", icon: "award" },
      { id: "music-levels", label: "Sponsor musical levels", icon: "musicLevels" },
      { id: "fashion-event", label: "Sponsor fashion event", icon: "event" },
    ] satisfies {
      id: string;
      label: string;
      icon: VolunteerInterestIcon;
    }[],
    recipient: "contact@hrdyasara.org",
    subject: "Volunteer with HrdyaSara Foundation",
    submitLabel: "Submit",
    submitNote: "You will receive a confirmation email shortly after submitting.",
  },
  images: [
    {
      src: "/connect/volunteer-with-us/volunteer-portrait-sofa.webp",
      alt: "A volunteer sitting on a sofa",
    },
    {
      src: "/connect/volunteer-with-us/volunteer-wearing-pink-ribbon.webp",
      alt: "A volunteer wearing a pink ribbon",
    },
    {
      src: "/connect/volunteer-with-us/volunteer-smiling-red-top.webp",
      alt: "A volunteer smiling in a red top",
    },
    {
      src: "/connect/volunteer-with-us/volunteer-outdoors-sunglasses.webp",
      alt: "A volunteer outdoors in sunglasses",
    },
    {
      src: "/connect/volunteer-with-us/volunteer-formal-suit-portrait.webp",
      alt: "A volunteer in a suit",
    },
    {
      src: "/connect/volunteer-with-us/volunteer-portrait-wooden-wall.webp",
      alt: "A volunteer standing against a wooden wall",
    },
  ],
};
