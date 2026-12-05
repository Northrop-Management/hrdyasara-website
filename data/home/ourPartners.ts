
export type Partner = {
  id: string;
  name: string;
  logo: string;
  website?: string;
};

export const ourPartnersData = {
  ariaLabel: "Our Partners",

  partners: [
    {
      id: "evergreen",
      name: "Evergreen",
      logo: "/home/our-partners/partner-evergreen-shipping-logo.webp",
    },
    {
      id: "osttra",
      name: "OSTTRA",
      logo: "/home/our-partners/partner-osttra-logo.webp",
    },
    {
      id: "sant-nirankari",
      name: "Sant Nirankari Mission",
      logo: "/home/our-partners/partner-sant-nirankari-mission-logo.webp",
    },
  ] satisfies Partner[],
};
