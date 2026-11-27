import {
  rasaProducts,
  type RasaProductCategory,
} from "@/data/initiatives/rasa/products";

export type RasaProduct = Omit<
  (typeof rasaProducts)[number],
  "details" | "sections" | "longDescription"
> & {
  isNew: boolean;
  isSale: boolean;
  isFeatured: boolean;
  inStock: boolean;
};

export const rasaShopCategories: {
  id: RasaProductCategory;
  label: string;
}[] = [
  { id: "Sarees", label: "Sarees" },
  { id: "Kaftans", label: "Kaftans" },
  { id: "Textiles & Outfits", label: "Textiles & Outfits" },
];

export const rasaShopProducts: RasaProduct[] = rasaProducts.map(
  (product, index) => ({
    ...product,
    isNew: false,
    isSale: product.originalPrice > product.price,
    isFeatured: index < 3,
    inStock: true,
  }),
);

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
  productsPerPage: 3,
  accessibility: {
    productsRegion: "RaSa products",
    searchButton: "Search products",
    sortLabel: "Sort products",
    resultsSummary: "Showing {first}–{last} of {total} results",
    noResults: "No results",
    productPages: "Product pages",
    nextPage: "Next products page",
    goToPage: "Go to products page {page}",
  },
  catalogNotice:
    "Preview catalog: product photographs and prices are samples. Your cart is saved in this browser; checkout is not connected yet.",
  stockLabels: {
    sale: "Sale!",
    soldOut: "Sold Out",
    addToCart: "Add to Cart",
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
