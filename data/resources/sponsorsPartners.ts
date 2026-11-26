export type SponsorPartnerIcon =
  | "trust"
  | "school"
  | "collaboration"
  | "sustainability"
  | "creative";

export type SponsorPartner = {
  id: string;
  category: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: SponsorPartnerIcon;
  imageSide: "left" | "right";
};

export const sponsorsPartnersData = {
  metadata: {
    title: "Sponsors & Partners | HrdyaSara Foundation",
    description:
      "Meet the sponsors and partners helping HrdyaSara Foundation build a more inclusive and compassionate world.",
  },
  hero: {
    eyebrow: "OUR SUPPORTERS",
    heading: "Sponsors & Partners",
    description:
      "A heartfelt acknowledgement to the organizations that stand with us in creating a more inclusive and compassionate world.",
  },
  partners: [
    {
      id: "sant-nirankari-charitable-foundation",
      category: "A PARTNERSHIP OF TRUST",
      name: "Sant Nirankari Charitable Foundation",
      description:
        "The collaboration between the Sant Nirankari Charitable Foundation and Hrdya Sara has been a game-changer for children in need, enabling access to essential support, care, and resources.",
      image: "/hero/Celebratory Certificate Presentation on Stage.png",
      imageAlt:
        "A participant being celebrated at a HrdyaSara Foundation event",
      icon: "trust",
      imageSide: "left",
    },
    {
      id: "mcd-school-budhella-village",
      category: "COMMUNITY SUPPORT",
      name: "MCD School – Budhella Village",
      description:
        "Their gracious spotlight on our cause through social media created widespread awareness and invaluable support, providing furniture and essentials for our children.",
      image: "/hero/Caring Teacher and Smiling Child.png",
      imageAlt: "A teacher sharing a warm moment with a student",
      icon: "school",
      imageSide: "right",
    },
    {
      id: "osttra",
      category: "A MEANINGFUL COLLABORATION",
      name: "OSTTRA",
      description:
        "We’re proud to announce our partnership with OSTTRA, a collaboration to empower and support the aspirations of our special children.",
      image: "/hero/Hrdya Sara’s Foundation Group Portrait.png",
      imageAlt: "HrdyaSara Foundation members and supporters at a gathering",
      icon: "collaboration",
      imageSide: "left",
    },
    {
      id: "evergreen-shipping-agency",
      category: "TOWARDS A GREENER TOMORROW",
      name: "Evergreen Shipping Agency India Pvt. Ltd.",
      description:
        "In collaboration with MCD, they led a plantation drive, planting trees in South Delhi and reinforcing their commitment to a cleaner, greener environment.",
      image: "/hero/Community Foundation Gathering in the Garden.png",
      imageAlt: "HrdyaSara community members gathered outdoors among trees",
      icon: "sustainability",
      imageSide: "right",
    },
    {
      id: "angavastram",
      category: "A CREATIVE ALLIANCE",
      name: "AngaVastram",
      description:
        "Hrdya Sara is grateful to Ms. Ritu Sharma and Angavastram for providing a platform to showcase the artwork and fabrics created by our special children.",
      image: "/hero/Young Artist Painting Floral Cloth.png",
      imageAlt: "An artist painting a colorful design on fabric",
      icon: "creative",
      imageSide: "left",
    },
  ] satisfies SponsorPartner[],
  visit: {
    heading: "Visit AngaVastram",
    address: [
      "10, Karbala Road, Aliganj, Block C1,",
      "BK Dutt Colony, New Delhi, Delhi 110003",
    ],
    mapHref:
      "https://www.google.com/maps/search/?api=1&query=10+Karbala+Road%2C+Aliganj%2C+Block+C1%2C+BK+Dutt+Colony%2C+New+Delhi%2C+Delhi+110003",
    mapLabel: "Open AngaVastram’s address in Google Maps",
    mapCtaLabel: "OPEN IN MAPS",
  },
};
