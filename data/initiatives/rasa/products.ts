export type RasaProductCategory =
  | "Sarees"
  | "Kaftans"
  | "Textiles & Outfits";

export type RasaProductDetail = {
  label: string;
  value: string;
};

export type RasaProductSection = {
  title: string;
  content: string[];
};

export type RasaProductRecord = {
  id: string;
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  longDescription: string;
  category: RasaProductCategory;
  originalPrice: number;
  price: number;
  details: RasaProductDetail[];
  sections: RasaProductSection[];
};

// Edit each product entry below to change its name, imagery, pricing, details,
// and page description. Shared copy can be adjusted here and customized per item.
const sharedSections = {
  careInstructions:
    "Care requirements vary by fabric and finish. Please contact the RaSa team to confirm the recommended care for this design.",
  occasion:
    "A distinctive design for celebratory gatherings and other special occasions.",
  styleTip:
    "Pair the design with simple, complementary accessories to keep the textile artwork in focus.",
  delivery:
    "Please contact the RaSa team to confirm availability and delivery timelines before ordering.",
  returns:
    "Please review the RaSa Shipping and Refund & Exchange policies before placing an order.",
  disclaimer:
    "This is a preview listing. Photos, descriptions, and prices are sample content; confirm final product details and availability with RaSa before purchase.",
};

function createRasaProduct({
  id,
  name,
  image,
  imageAlt,
  description,
  category,
  color,
  design,
  originalPrice,
  price,
  longDescription,
  careInstructions = sharedSections.careInstructions,
  occasion = sharedSections.occasion,
  styleTip = sharedSections.styleTip,
  delivery = sharedSections.delivery,
  returns = sharedSections.returns,
  disclaimer = sharedSections.disclaimer,
}: {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  category: RasaProductCategory;
  color: string;
  design: string;
  originalPrice: number;
  price: number;
  longDescription: string;
  careInstructions?: string;
  occasion?: string;
  styleTip?: string;
  delivery?: string;
  returns?: string;
  disclaimer?: string;
}): RasaProductRecord {
  return {
    id,
    slug: id,
    name,
    image,
    imageAlt,
    description,
    longDescription,
    category,
    originalPrice,
    price,
    details: [
      { label: "Product Name", value: name },
      { label: "Category", value: category },
      { label: "Color", value: color },
      { label: "Design", value: design },
    ],
    sections: [
      { title: "Additional Details", content: [longDescription] },
      { title: "Care Instructions", content: [careInstructions] },
      { title: "Occasion", content: [occasion] },
      { title: "Style Tip", content: [styleTip] },
      { title: "Delivery Information", content: [delivery] },
      { title: "Delivery & Returns", content: [returns] },
      { title: "Disclaimer", content: [disclaimer] },
    ],
  };
}

export const rasaProducts: RasaProductRecord[] = [
  createRasaProduct({
    id: "pema",
    name: "Pema",
    image: "/initiatives/rasa/products/Pema-1-536x536.webp",
    imageAlt: "Model wearing a blue saree with vibrant floral patterns",
    description:
      "Hand-painted saree featuring a vibrant multicolour floral design.",
    category: "Sarees",
    color: "Blue with multicolour floral accents",
    design: "Hand-painted floral design",
    originalPrice: 17049,
    price: 12999,
    longDescription:
      "Pema features a vibrant floral design created by RaSa artists. Its expressive colors and hand-painted artwork make this saree a distinctive piece in the collection.",
    styleTip:
      "Pair Pema's vibrant floral artwork with simple, complementary accessories.",
  }),
  createRasaProduct({
    id: "neeljalam",
    name: "Neeljalam",
    image: "/initiatives/rasa/products/Neeljalam-1-536x536.webp",
    imageAlt: "Model wearing a turquoise saree with white floral patterns",
    description: "Turquoise saree with blue and white floral motifs.",
    category: "Sarees",
    color: "Turquoise with blue and white details",
    design: "Floral motifs",
    originalPrice: 17049,
    price: 11499,
    longDescription:
      "Neeljalam brings together a turquoise palette and blue-and-white floral motifs for a fresh, expressive RaSa look.",
    styleTip:
      "Keep accessories understated to let Neeljalam's blue and white motifs stand out.",
  }),
  createRasaProduct({
    id: "malati",
    name: "Malati",
    image: "/initiatives/rasa/products/Malati-1-536x536.webp",
    imageAlt: "Model wearing a light neutral saree with detailed patterns",
    description: "Soft neutral saree with intricate traditional patterns.",
    category: "Sarees",
    color: "Soft neutral tones",
    design: "Intricate traditional patterns",
    originalPrice: 16999,
    price: 12499,
    longDescription:
      "Malati pairs a soft neutral palette with intricate traditional patterns, creating an elegant RaSa design.",
  }),
  createRasaProduct({
    id: "panna",
    name: "Panna",
    image: "/initiatives/rasa/products/Panna-2-536x536.webp",
    imageAlt: "Model wearing a blush-pink saree with a contrasting border",
    description:
      "Blush-pink saree with a detailed print and contrasting border.",
    category: "Sarees",
    color: "Blush pink with a contrasting border",
    design: "Detailed print",
    originalPrice: 16999,
    price: 12499,
    longDescription:
      "Panna pairs a blush-pink base with a contrasting border and a detailed print for a graceful RaSa look.",
  }),
  createRasaProduct({
    id: "adwitiya",
    name: "Adwitiya",
    image: "/initiatives/rasa/products/Adwitiya-2-536x536.webp",
    imageAlt: "Model wearing a light pink saree with a vibrant pallu",
    description: "Light pink saree with a vibrant patterned pallu.",
    category: "Sarees",
    color: "Light pink with vibrant accents",
    design: "Patterned pallu",
    originalPrice: 16999,
    price: 12499,
    longDescription:
      "Adwitiya brings a light pink palette together with a vibrant patterned pallu, making the design's artwork the focus.",
  }),
  createRasaProduct({
    id: "gangajamuna",
    name: "Gangajamuna",
    image: "/initiatives/rasa/products/Gangajamuna-22-536x536.webp",
    imageAlt: "Model wearing a white saree with an ornate multicolour border",
    description: "White saree with an ornate multicolour border.",
    category: "Sarees",
    color: "White with a multicolour border",
    design: "Ornate border",
    originalPrice: 16999,
    price: 12499,
    longDescription:
      "Gangajamuna features a clean white base framed by an ornate multicolour border.",
  }),
  createRasaProduct({
    id: "suvarana",
    name: "Suvarana",
    image: "/initiatives/rasa/products/Suvarana-1-536x536.webp",
    imageAlt: "Model wearing an orange and cream saree with floral accents",
    description: "Orange and cream saree with floral accents.",
    category: "Sarees",
    color: "Orange and cream",
    design: "Floral accents",
    originalPrice: 16999,
    price: 12499,
    longDescription:
      "Suvarana combines orange and cream tones with floral accents for a warm, expressive RaSa design.",
  }),
  createRasaProduct({
    id: "mudita",
    name: "Mudita",
    image: "/initiatives/rasa/products/Mudita-2-536x536.webp",
    imageAlt: "Model wearing a cream saree with bold floral motifs",
    description: "Cream saree featuring bold green and red floral motifs.",
    category: "Sarees",
    color: "Cream with green and red accents",
    design: "Bold floral motifs",
    originalPrice: 16999,
    price: 12499,
    longDescription:
      "Mudita features bold green and red floral motifs against a cream base, giving this RaSa design a lively character.",
  }),
  createRasaProduct({
    id: "davy-grey",
    name: "Davy Grey",
    image: "/initiatives/rasa/products/Davy-Grey-6-e1739168981604-536x536.jpg",
    imageAlt: "Model wearing a grey outfit with subtle floral details",
    description: "Grey RaSa outfit with subtle floral details.",
    category: "Textiles & Outfits",
    color: "Grey",
    design: "Subtle floral details",
    originalPrice: 5499,
    price: 4299,
    longDescription:
      "Davy Grey pairs a soft grey palette with subtle floral details for an understated RaSa outfit.",
  }),
  createRasaProduct({
    id: "lino-roses",
    name: "Lino Roses",
    image: "/initiatives/rasa/products/Lino-Roses-2-536x536.webp",
    imageAlt: "Model wearing a white saree with pink rose patterns",
    description: "White saree adorned with pink rose patterns.",
    category: "Sarees",
    color: "White with pink accents",
    design: "Pink rose patterns",
    originalPrice: 16999,
    price: 12499,
    longDescription:
      "Lino Roses pairs a white base with pink rose patterns for a delicate floral look.",
  }),
  createRasaProduct({
    id: "red-kaftan",
    name: "Red Kaftan",
    image:
      "/initiatives/rasa/products/kaftan-redcolor-2-1-e1739165462554-536x536.jpeg",
    imageAlt: "Model wearing a red kaftan with colourful floral details",
    description: "Red kaftan with colourful patterned detailing.",
    category: "Kaftans",
    color: "Red with colourful accents",
    design: "Patterned detailing",
    originalPrice: 3000,
    price: 2300,
    longDescription:
      "The Red Kaftan features colourful patterned detailing against a vibrant red base.",
    styleTip:
      "Let the red color and patterned detailing be the focal point of your look.",
  }),
  createRasaProduct({
    id: "bright-turquoise-kaftan",
    name: "Bright Turquoise Kaftan",
    image:
      "/initiatives/rasa/products/kaftan-Bright-Turquoise22-scaled-e1739167850676-536x536.jpeg",
    imageAlt: "Model wearing a turquoise kaftan with white detailing",
    description: "Turquoise kaftan featuring white ornamental detailing.",
    category: "Kaftans",
    color: "Turquoise with white details",
    design: "White ornamental detailing",
    originalPrice: 3000,
    price: 2300,
    longDescription:
      "Bright Turquoise Kaftan combines a vivid turquoise color with white ornamental detailing.",
  }),
];

export const rasaProductPageCopy = {
  pageTitle: "Product",
  searchHeading: "Search RaSa",
  inStock: "Availability to be confirmed",
  addToCartLabel: "ADD TO CART",
  addingToCartLabel: "ADDED TO CART",
  descriptionTab: "Description",
  additionalInformationTab: "Additional Information",
  reviewsTab: "Reviews",
  noReviews: "There are no reviews for this product yet.",
  relatedProductsHeading: "Related Products",
  searchPlaceholder: "Search products...",
  categoriesHeading: "Categories",
  cartHeading: "Shopping Cart",
  emptyCart: "Your cart is empty.",
  viewCart: "VIEW CART",
  backToShop: "Back to Shop",
  breadcrumbHome: "Home",
  breadcrumbShop: "Shop",
  quantityLabel: "Quantity",
  productDetailsHeading: "Key Product Details",
  cartUpdateNote: "Cart contents and totals are saved in this browser.",
} as const;
