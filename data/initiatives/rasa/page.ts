import { rasaProducts } from "@/data/initiatives/rasa/products";

export const rasaPageData = {
  hero: {
    eyebrow: "A HRDYASARA INITIATIVE",
    title: "RaSa",
    heading:
      "A Celebration of Artistic Talents of Specially-Abled Individuals",
    description:
      "Where creativity, expression and inclusion come together through hand-painted art and thoughtful fashion.",
    actionLabel: "EXPLORE RASA",
    actionHref: "#rasa-story",
    backgroundImage: "/initiatives/rasa/rasa-handloom-hero-backdrop.webp",
  },
  story: {
    eyebrow: "OUR STORY",
    logoLabel: "RaSa",
    initiativeLabel: "A HRDYASARA INITIATIVE",
    headingLines: [
      "A Celebration of",
      "Artistic Talents of",
      "Specially-Abled Individuals",
    ],
    paragraphs: [
      [
        {
          text: "With ‘RaSa’, we’re thrilled to unveil a brand new chapter in the world of fashion, one that’s not just about style, but about celebrating the incredible talents and creativity of special artists, who bring to life a ",
          emphasis: false,
        },
        { text: "world of colour.", emphasis: true },
      ],
      [
        {
          text: "Emotions like admiration, delight, and awe, stirred by the beauty of art, have inspired our exceptionally talented, specially-abled artists at Hrdya Sara to create something truly unique. Under the guidance of a dedicated art teacher, these artists have poured their emotions onto fabrics, crafting magical masterpieces that are not only beautiful but also filled with ",
          emphasis: false,
        },
        { text: "soulful expression,", emphasis: true },
        {
          text: " reflecting their unique perspectives. RaSa’s debut collection features a ",
          emphasis: false,
        },
        { text: "stunning array of sarees,", emphasis: true },
        {
          text: " meticulously hand-painted by these incredible individuals.",
          emphasis: false,
        },
      ],
      [
        {
          text: "But this is just the beginning—RaSa is set to explore ",
          emphasis: false,
        },
        { text: "creativity beyond boundaries.", emphasis: true },
        {
          text: " We’re experimenting with various textiles, including bedsheets, cushion covers, dress materials, t-shirts, and skirts. In the future, we aspire to offer customization options that cater to individual tastes and preferences.",
          emphasis: false,
        },
      ],
      [
        {
          text: "At HSF, we believe RaSa is not just about fashion; it’s ",
          emphasis: false,
        },
        { text: "a movement", emphasis: true },
        {
          text: " that empowers specially-abled individuals to become self-reliant through art. Every purchase made supports these talented artists, fostering their independence and confidence while promoting sustainability through their craft.",
          emphasis: false,
        },
      ],
    ],
  },
  tribute: {
    heading: "A tribute to RaSa’s legacy",
    image: "/initiatives/rasa/rasa-founder-handwritten-legacy-tribute.webp",
    imageAlt:
      "Handwritten tribute from Jayashree S. Godwin about RaSa honoring her father’s fabric craftsmanship and Sara’s legacy, while creating opportunities through art and inclusion.",
  },
  collection: {
    eyebrow: "A HRDYASARA INITIATIVE",
    heading: "The RaSa Collection",
    flourish: "❧",
    description:
      "Twelve sample pieces featuring sarees and kaftans from the RaSa collection.",
    notice:
      "Preview only: product photos and prices are illustrative placeholders.",
    countLabel: "12 SAMPLE DESIGNS",
    interactionHint: "Auto-advances every 5 seconds; swipe or use the arrows.",
    previousLabel: "Previous RaSa products",
    nextLabel: "Next RaSa products",
    regionLabel: "RaSa sample products",
    pauseAutoplayLabel: "Pause automatic RaSa product carousel",
    resumeAutoplayLabel: "Resume automatic RaSa product carousel",
    products: rasaProducts,
    saleLabel: "Sale!",
    addToCartLabel: "ADD TO CART",
  },
} as const;
