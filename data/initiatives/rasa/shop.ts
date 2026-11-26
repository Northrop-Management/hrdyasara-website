export type RasaProductCategory =
  | "Block Printed"
  | "Digitally Printed"
  | "Hand Painted"
  | "Kaftan";

export type RasaProduct = {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  category: RasaProductCategory;
  originalPrice: number;
  price: number;
  isNew: boolean;
  isSale: boolean;
  isFeatured: boolean;
  inStock: boolean;
};

export const rasaShopCategories: {
  id: RasaProductCategory;
  label: string;
}[] = [
  { id: "Block Printed", label: "Block Printed" },
  { id: "Digitally Printed", label: "Digitally Printed" },
  { id: "Hand Painted", label: "Hand Painted" },
  { id: "Kaftan", label: "Kaftan" },
];

export const rasaShopProducts: RasaProduct[] = [
  {
    id: "neelajam",
    name: "Neelajam",
    image: "/about/ChatGPT Image Nov 21, 2026, 04_30_25 PM-2.png",
    imageAlt: "Model wearing a green and cream saree",
    description:
      "Digitally printed modal satin saree with a hand-painted floral pallu",
    category: "Digitally Printed",
    originalPrice: 17049,
    price: 11499,
    isNew: true,
    isSale: true,
    isFeatured: true,
    inStock: false,
  },
  {
    id: "pema",
    name: "Pema",
    image: "/about/ChatGPT Image Nov 21, 2026, 03_31_28 PM-5.png",
    imageAlt: "Family gathering with a woman wearing an orange saree",
    description: "Block printed modal satin saree with a hand-painted border",
    category: "Block Printed",
    originalPrice: 17049,
    price: 12999,
    isNew: false,
    isSale: true,
    isFeatured: false,
    inStock: true,
  },
  {
    id: "paarisha",
    name: "Paarisha",
    image: "/about/ChatGPT Image Nov 21, 2026, 03_31_29 PM-6.png",
    imageAlt: "Parents welcoming a newborn in traditional white and gold clothing",
    description: "Digitally printed modal satin kaftan",
    category: "Kaftan",
    originalPrice: 3000,
    price: 2300,
    isNew: true,
    isSale: true,
    isFeatured: true,
    inStock: true,
  },
  {
    id: "gulnaar",
    name: "Gulnaar",
    image: "/about/Adv-AMITA-V-JOSEPH-1.jpg",
    imageAlt: "Model wearing a dark green traditional saree",
    description: "Hand-painted cotton saree inspired by garden florals",
    category: "Hand Painted",
    originalPrice: 16999,
    price: 12499,
    isNew: false,
    isSale: true,
    isFeatured: true,
    inStock: true,
  },
  {
    id: "mogra",
    name: "Mogra",
    image: "/about/ChatGPT Image Nov 21, 2026, 04_30_26 PM-3.png",
    imageAlt: "Young girl wearing a dark festive outfit",
    description: "Block-printed festive dress material with floral details",
    category: "Block Printed",
    originalPrice: 14999,
    price: 10999,
    isNew: false,
    isSale: true,
    isFeatured: false,
    inStock: true,
  },
  {
    id: "saanjh",
    name: "Saanjh",
    image: "/hero/Young Artist Painting Floral Cloth.png",
    imageAlt: "Artist hand-painting a floral design onto cloth",
    description: "Hand-painted cotton dress material with a floral motif",
    category: "Hand Painted",
    originalPrice: 7999,
    price: 5999,
    isNew: false,
    isSale: true,
    isFeatured: false,
    inStock: true,
  },
  {
    id: "jamuni",
    name: "Jamuni",
    image: "/about/ChatGPT Image Nov 21, 2026, 03_31_24 PM-2.png",
    imageAlt: "Colorful hand-printed artwork",
    description: "A colorful, hand-printed textile inspired by joyful art",
    category: "Digitally Printed",
    originalPrice: 4499,
    price: 3299,
    isNew: false,
    isSale: false,
    isFeatured: false,
    inStock: true,
  },
  {
    id: "zareen",
    name: "Zareen",
    image: "/hero/Cheerful Girl in Red Embellished Top.png",
    imageAlt: "Model wearing a red embellished outfit",
    description: "Red festive fabric with hand-finished embellishments",
    category: "Digitally Printed",
    originalPrice: 5499,
    price: 4299,
    isNew: false,
    isSale: false,
    isFeatured: false,
    inStock: true,
  },
];

export const formatRasaPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const rasaShopData = {
  metadata: {
    title: "Shop RaSa | HrdyaSara Foundation",
    description:
      "Shop handcrafted RaSa textiles and support creativity, inclusion, and meaningful opportunities for HrdyaSara artists.",
  },
  hero: {
    eyebrow: "R A S A   C O L L E C T I O N",
    heading: "Shop",
    description: "Handcrafted creations made with love, artistry, and purpose.",
  },
  sidebar: {
    categoriesHeading: "Categories",
    priceHeading: "Price Range",
    minimumPriceLabel: "Minimum price",
    maximumPriceLabel: "Maximum price",
    quickFiltersHeading: "Quick Filters",
    applyLabel: "Apply Filter",
    quickFilters: [
      { id: "new", label: "New" },
      { id: "sale", label: "Sale" },
      { id: "featured", label: "Featured" },
    ],
  },
  searchPlaceholder: "Search products...",
  sortOptions: [
    { id: "default", label: "Default sorting" },
    { id: "price-low", label: "Price: low to high" },
    { id: "price-high", label: "Price: high to low" },
    { id: "name", label: "Name: A to Z" },
  ],
  productsPerPage: 6,
  accessibility: {
    productsRegion: "RaSa products",
    searchButton: "Search products",
    sortLabel: "Sort products",
    resultsSummary: "Showing {first}–{last} of {total} results",
    noResults: "No results",
    productPages: "Product pages",
    previousPage: "Previous products page",
    nextPage: "Next products page",
    goToPage: "Go to products page {page}",
  },
  catalogNotice:
    "Preview catalog: product photographs and prices are samples. Cart and checkout are not connected yet.",
  stockLabels: {
    sale: "Sale!",
    soldOut: "Sold Out",
    addToCart: "Add to Cart",
    cartUnavailable:
      "Purchases will be available when the RaSa shop is connected.",
  },
  emptyState: {
    heading: "No products found",
    description: "Try changing your search or filters to see more products.",
    clearFilters: "Clear filters",
  },
  impact: {
    heading: "Every purchase supports the HrdyaSara community.",
    description:
      "Your support helps us nurture creativity, provide opportunities, and make a meaningful difference in the lives of our children.",
  },
} as const;
