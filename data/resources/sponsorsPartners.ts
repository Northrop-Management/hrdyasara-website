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
      id: "osttra",
      category: "A MEANINGFUL COLLABORATION",
      name: "OSTTRA",
      description:
        "This partnership isn’t merely symbolic; it’s a commitment—a commitment to empower, nurture, and support the aspirations of our special children. Today, we’re proud to announce the signing of an MOU with OSTTRA, formalizing our joint mission to propel our cause forward. We’re overjoyed to announce our monumental partnership with OSTTRA, a corporation that has not only recognized the potential of our special children but has embraced their talent and spirit wholeheartedly. OSTTRA holds a special place in our journey as they were the pioneers, extending their hand to invite our children to perform at their annual day celebration—an event that marked the beginning of a beautiful relationship. This partnership isn’t merely symbolic; it’s a commitment—a commitment to empower, nurture, and support the aspirations of our special children. Today, we’re proud to announce the signing of an MOU with OSTTRA, formalizing our joint mission to propel our cause forward.",
      image: "/resources/sponsors-partners/osttra-mou-signing-ceremony.webp",
      imageAlt: "HrdyaSara Foundation members and supporters at a gathering",
      icon: "collaboration",
      imageSide: "left",
    },
    {
      id: "osttra-dedication",
      category: "MEANINGFUL COLLABORATION",
      name: "OSTTRA’s dedication",
      description:
        "OSTTRA’s dedication to inclusivity, their unwavering support for our children’s performances, and now their commitment through this MOU, speaks volumes about their ethos and their belief in making a tangible difference in our society. This is not just a one-time collaboration; it’s the inception of a long-term relationship. We foresee a future filled with shared successes, innovative initiatives, and a collective impact on the lives of our special children. Thank you, OSTTRA, for standing beside us, for believing in our mission, and for being instrumental in the journey of empowering these incredible young talents. Together, we’ll create a world where inclusivity and empowerment reign supreme! Here’s to a future filled with possibilities, achievements, and most importantly, a future where every child, regardless of their abilities, shines brightly!",
      image: "/resources/sponsors-partners/partner-osttra-inclusivity-commitment.webp",
      imageAlt: "OSTTRA employees gathered at an event",
      icon: "collaboration",
      imageSide: "right",
    },
     {
      id: "evergreen-shipping-agency",
      category: "TOWARDS A GREENER TOMORROW",
      name: "Evergreen Shipping Agency India Pvt. Ltd.",
      description:
        "Hrdya Sara’s initiative to organize a plantation drive for Every Green Shipping Agency India Private Ltd. was nothing short of inspiring. Witnessing their unwavering dedication to conserving Mother Nature and addressing pollution was truly overwhelming. The commitment they displayed in planting trees in South Delhi, in collaboration with the MCD, showcased a profound understanding of the urgent need to protect our environment. What was particularly heartening was their emphasis on not just planting trees but also ensuring the ongoing care and protection of these plants post-plantation. Their holistic approach speaks volumes about their genuine concern for environmental sustainability. We eagerly anticipate the opportunity to engage in many more green drives with Hrdya Sara in the future, knowing that their passion for conservation aligns perfectly with our shared commitment to creating a greener, healthier world for generations to come.",
      image: "/resources/sponsors-partners/partner-evergreen-plantation-drive.webp",
      imageAlt: "HrdyaSara community members gathered outdoors among trees",
      icon: "sustainability",
      imageSide: "left",
    },
    {
      id: "angavastram",
      category: "A CREATIVE ALLIANCE",
      name: "AngaVastram",
      description:
        "Hrdya Sara feels immensely blessed to have found a space in Angavastram, the venture run by Ms. Ritu Sharma. Earlier this year, during a casual conversation with Ritu, I expressed my dream of showcasing the beautiful artwork created by my special children on fabric. Ritu generously and unconditionally shared her expertise on fabrics and production, guiding me through every small step to turn this dream into reality. Not only did she support me with her valuable insights, but she has also graciously offered a space at Angavastram to display our sarees and fabrics, allowing interested individuals to see and purchase them personally. Our paths crossed on a divine journey years ago, but little did we know that we would be working together towards such a meaningful cause. This is just the beginning, and we have a long way to go. Visit at: 10, Karbala Road, Aliganj, Block C1, BK Dutt Colony, New Delhi, Delhi 110003",
      image: "/resources/sponsors-partners/partner-angavastram-ritu-sharma.webp",
      imageAlt: "An artist painting a colorful design on fabric",
      icon: "creative",
      imageSide: "right",
    },
    {
      id: "sant-nirankari-charitable-foundation",
      category: "A PARTNERSHIP OF TRUST",
      name: "Sant Nirankari Charitable Foundation",
      description:
        "The collaboration between the Sant Nirankari Charitable Foundation and Hrdya Sara has been a game-changer for children in need. Their steadfast support has been instrumental in securing fundamental necessities for our children, transforming their lives in profound ways. The invitation to meet their global head was not just an honor but a testament to the genuine partnership between our organizations, fostering a stronger bond rooted in shared compassion",
      image: "/resources/sponsors-partners/sant-nirankari-charitable-foundation-partnership.webp",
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
        "Their gracious spotlight on our cause through their extensive pan-India social media network ignited widespread awareness and garnered invaluable support. What’s truly remarkable is the unspoken trust they placed in us, going beyond formal agreements to extend vital aid, and providing furniture and essentials for out-of-school children in MCD school. This deep level of trust exemplifies the heart of our collaboration and inspires us to embark on a long journey together, delving into various initiatives aimed at creating meaningful change for those we serve. We eagerly anticipate the myriad possibilities and enduring impact our continued collaboration will bring forth.",
      image: "/resources/sponsors-partners/sant-nirankari-foundation-mcd-budhela-drive.webp",
      imageAlt: "A teacher sharing a warm moment with a student",
      icon: "school",
      imageSide: "right",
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
