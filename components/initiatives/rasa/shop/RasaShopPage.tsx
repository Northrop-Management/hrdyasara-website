"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import {
  ChevronRight,
  Filter,
  Heart,
  Leaf,
  Search,
  ShoppingBasket,
  Sparkles,
  Star,
  Tag,
} from "lucide-react";
import {
  formatRasaPrice,
  rasaShopCategories,
  rasaShopData,
  rasaShopProducts,
  type RasaProduct,
} from "@/data/initiatives/rasa/shop";
import type { RasaProductCategory } from "@/data/initiatives/rasa/products";
import { useRasaCart } from "@/components/initiatives/rasa/cart/RasaCartContext";

type QuickFilter = "new" | "sale" | "featured";
type SortOption = "default" | "price-low" | "price-high" | "name";

const quickFilterIcons = {
  new: Sparkles,
  sale: Tag,
  featured: Star,
} satisfies Record<QuickFilter, typeof Sparkles>;

const minimumCatalogPrice = Math.min(
  ...rasaShopProducts.map((product) => product.price),
);
const maximumCatalogPrice = Math.max(
  ...rasaShopProducts.map((product) => product.price),
);

function ProductCard({ product }: { product: RasaProduct }) {
  const { addItem } = useRasaCart();

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#F1E5DE] bg-white p-2 shadow-[0_6px_18px_rgba(80,40,28,0.07)] transition-shadow hover:shadow-[0_12px_26px_rgba(80,40,28,0.13)]">
      <div className="group relative aspect-square overflow-hidden rounded-[12px] bg-[#F3E9E1]">
        <Link
          href={`/initiatives/rasa/shop/${product.slug}`}
          aria-label={`View ${product.name} details`}
          className="absolute inset-0"
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 639px) 90vw, (max-width: 1023px) 42vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </Link>
        {product.isSale && (
          <span className="absolute left-2 top-2 rounded-full bg-[#E95920] px-2.5 py-1 text-[10px] font-semibold italic text-white shadow-sm sm:text-xs">
            {rasaShopData.stockLabels.sale}
          </span>
        )}
        {!product.inStock && (
          <span className="absolute inset-x-4 bottom-[62px] rounded-full bg-[#F9E4C4]/95 px-3 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.08em] text-[#3D2D24] shadow-sm sm:text-xs">
            {rasaShopData.stockLabels.soldOut}
          </span>
        )}
        <button
          type="button"
          disabled={!product.inStock}
          onClick={() =>
            addItem({
              id: `collection-${product.id}`,
              name: product.name,
              image: product.image,
              imageAlt: product.imageAlt,
              description: product.description,
              price: product.price,
            })
          }
          aria-label={`Add ${product.name} to cart`}
          className="absolute inset-x-3 bottom-3 z-10 flex min-h-12 items-center justify-center rounded-full bg-[#E78631] pl-14 pr-4 text-[11px] font-bold uppercase tracking-[0.06em] text-white shadow-md transition-colors hover:bg-[#D97525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:bg-[#D79A7B] sm:inset-x-4 sm:bottom-4 sm:min-h-14 sm:pl-16 sm:text-xs"
        >
          <span className="absolute left-1.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#32241F] shadow-sm sm:left-2 sm:h-11 sm:w-11">
            <ShoppingBasket aria-hidden="true" size={19} />
          </span>
          {product.inStock
            ? rasaShopData.stockLabels.addToCart
            : rasaShopData.stockLabels.soldOut}
        </button>
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-2.5 text-center">
        <h2 className="text-[13px] font-semibold leading-tight text-[#32241F] sm:text-sm">
          <Link
            href={`/initiatives/rasa/shop/${product.slug}`}
            className="hover:text-[#A91A25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D]"
          >
            {product.name}
          </Link>
        </h2>
        <p className="mt-1 line-clamp-2 min-h-[2.25rem] text-[11px] leading-[1.45] text-[#625852] sm:text-xs">
          {product.description}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          {product.isSale && (
            <span className="text-[11px] text-[#988D88] line-through sm:text-xs">
              {formatRasaPrice(product.originalPrice)}
            </span>
          )}
          <span className="text-[13px] font-bold text-[#E9531D] sm:text-sm">
            {formatRasaPrice(product.price)}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function RasaShopPage({
  initialCategory,
}: {
  initialCategory?: RasaProductCategory;
}) {
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : [],
  );
  const [quickFilter, setQuickFilter] = useState<QuickFilter | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>("default");
  const [draftPriceRange, setDraftPriceRange] = useState({
    minimum: minimumCatalogPrice,
    maximum: maximumCatalogPrice,
  });
  const [appliedPriceRange, setAppliedPriceRange] = useState({
    minimum: minimumCatalogPrice,
    maximum: maximumCatalogPrice,
  });
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.toLocaleLowerCase();
    const matchingProducts = rasaShopProducts.filter((product) => {
      const matchesSearch =
        !query ||
        `${product.name} ${product.description} ${product.category}`
          .toLocaleLowerCase()
          .includes(query);
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);
      const matchesPrice =
        product.price >= appliedPriceRange.minimum &&
        product.price <= appliedPriceRange.maximum;
      const matchesQuickFilter =
        !quickFilter ||
        (quickFilter === "new" && product.isNew) ||
        (quickFilter === "sale" && product.isSale) ||
        (quickFilter === "featured" && product.isFeatured);

      return (
        matchesSearch && matchesCategory && matchesPrice && matchesQuickFilter
      );
    });

    return [...matchingProducts].sort((first, second) => {
      if (sortOption === "price-low") return first.price - second.price;
      if (sortOption === "price-high") return second.price - first.price;
      if (sortOption === "name") return first.name.localeCompare(second.name);
      return rasaShopProducts.indexOf(first) - rasaShopProducts.indexOf(second);
    });
  }, [
    appliedPriceRange.maximum,
    appliedPriceRange.minimum,
    quickFilter,
    searchTerm,
    selectedCategories,
    sortOption,
  ]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredProducts.length / rasaShopData.productsPerPage),
  );
  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * rasaShopData.productsPerPage,
    currentPage * rasaShopData.productsPerPage,
  );
  const firstResult = filteredProducts.length
    ? (currentPage - 1) * rasaShopData.productsPerPage + 1
    : 0;
  const lastResult = Math.min(
    currentPage * rasaShopData.productsPerPage,
    filteredProducts.length,
  );

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearchTerm(searchInput.trim());
    setCurrentPage(1);
  }

  function toggleCategory(category: string) {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((value) => value !== category)
        : [...current, category],
    );
    setCurrentPage(1);
  }

  function toggleQuickFilter(filter: QuickFilter) {
    setQuickFilter((current) => (current === filter ? null : filter));
    setCurrentPage(1);
  }

  function clearFilters() {
    setSearchInput("");
    setSearchTerm("");
    setSelectedCategories([]);
    setQuickFilter(null);
    setSortOption("default");
    setDraftPriceRange({
      minimum: minimumCatalogPrice,
      maximum: maximumCatalogPrice,
    });
    setAppliedPriceRange({
      minimum: minimumCatalogPrice,
      maximum: maximumCatalogPrice,
    });
    setCurrentPage(1);
  }

  return (
    <>
      <section
        aria-labelledby="rasa-shop-heading"
        className="relative isolate flex min-h-[170px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#A70F24_0%,#BE1829_58%,#A20D21_100%)] px-5 py-7 text-white sm:min-h-[190px] sm:py-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(244,111,91,0.22),transparent_68%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M930 200c130-23 245-40 335-77 76-31 125-72 175-111v188H930Z"
            fill="#F58232"
          />
          <path
            d="M1000 200c112-24 225-41 309-78 57-25 98-54 131-82v160H1000Z"
            fill="#C61D2C"
          />
          <path
            d="M0 167c200 14 352-3 503 11 199 19 353-4 509-20 174-18 280 10 428 2v40H0Z"
            fill="#F06B39"
            opacity="0.35"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 160 170"
          fill="none"
          className="pointer-events-none absolute -left-2 top-3 hidden h-[150px] w-[150px] text-[#F8B77E]/75 sm:block"
        >
          <path
            d="M8 163C37 127 48 84 78 35M42 117c-19-9-26-19-28-34 17 2 28 11 33 24M53 91c-5-21-2-34 8-46 10 15 11 29 3 44M66 67c2-20 10-32 25-39 4 17-1 31-15 43M31 135c-1-18 5-30 19-40 7 15 6 28-5 41M79 37c7-17 19-27 37-30-1 18-9 29-25 36M48 108c14-1 25 4 33 16"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-[850px] text-center">
          <div className="mb-2 flex items-center justify-center gap-4 text-[10px] font-semibold tracking-[0.28em] text-[#FFF0E5] sm:text-xs">
            <span className="h-px w-9 bg-[#F7B27A]" />
            {rasaShopData.hero.eyebrow}
            <span className="h-px w-9 bg-[#F7B27A]" />
          </div>
          <h1
            id="rasa-shop-heading"
            className="text-[clamp(2.5rem,5vw,3.8rem)] font-bold leading-none tracking-[-0.035em]"
          >
            {rasaShopData.hero.heading}
          </h1>
          <p className="mx-auto mt-3 max-w-[600px] text-[13px] leading-5 text-[#FFF1E8] sm:text-[15px] sm:leading-6">
            {rasaShopData.hero.description}
          </p>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-7 w-full sm:h-9"
        >
          <path
            d="M0 23c176 14 291-8 457 4 214 16 337-7 508-17 189-11 300 18 475 9v23H0Z"
            fill="#FFFFFF"
          />
        </svg>
      </section>

      <section
        aria-label={rasaShopData.accessibility.productsRegion}
        className="bg-white px-4 pb-8 pt-5 sm:px-7 sm:pb-10 sm:pt-7 lg:px-8"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-6">
            <aside className="self-start rounded-[18px] border border-[#F1E5DE] bg-white p-5 shadow-[0_5px_18px_rgba(80,40,28,0.06)] sm:p-6 lg:sticky lg:top-28">
              <section aria-labelledby="categories-heading">
                <h2
                  id="categories-heading"
                  className="text-[16px] font-bold tracking-[-0.02em] text-[#A91A25]"
                >
                  {rasaShopData.sidebar.categoriesHeading}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-2 block h-[2px] w-9 bg-[#F58232]"
                />
                <div className="mt-3 space-y-2.5">
                  {rasaShopCategories.map((category) => {
                    const count = rasaShopProducts.filter(
                      (product) => product.category === category.id,
                    ).length;

                    return (
                      <label
                        key={category.id}
                        className="flex cursor-pointer items-center justify-between gap-2 text-[11px] text-[#38312E] sm:text-xs"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(category.id)}
                            onChange={() => toggleCategory(category.id)}
                            className="h-3.5 w-3.5 shrink-0 rounded accent-[#D23C4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D]"
                          />
                          <span>{category.label}</span>
                        </span>
                        <span className="text-[#756B66]">({count})</span>
                      </label>
                    );
                  })}
                </div>
              </section>

              <section
                aria-labelledby="price-heading"
                className="mt-5 border-t border-[#F0D8CA] pt-4"
              >
                <h2
                  id="price-heading"
                  className="text-[16px] font-bold tracking-[-0.02em] text-[#A91A25]"
                >
                  {rasaShopData.sidebar.priceHeading}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-2 block h-[2px] w-9 bg-[#F58232]"
                />
                <div className="mt-2 flex justify-between text-[11px] text-[#514843]">
                  <span>{formatRasaPrice(draftPriceRange.minimum)}</span>
                  <span>{formatRasaPrice(draftPriceRange.maximum)}</span>
                </div>
                <div className="mt-2 space-y-1">
                  <label className="sr-only" htmlFor="minimum-price">
                    {rasaShopData.sidebar.minimumPriceLabel}
                  </label>
                  <input
                    id="minimum-price"
                    type="range"
                    min={minimumCatalogPrice}
                    max={draftPriceRange.maximum}
                    step={1}
                    value={draftPriceRange.minimum}
                    onChange={(event) =>
                      setDraftPriceRange((current) => ({
                        ...current,
                        minimum: Number(event.target.value),
                      }))
                    }
                    className="block h-3 w-full cursor-pointer accent-[#C61D2C]"
                  />
                  <label className="sr-only" htmlFor="maximum-price">
                    {rasaShopData.sidebar.maximumPriceLabel}
                  </label>
                  <input
                    id="maximum-price"
                    type="range"
                    min={draftPriceRange.minimum}
                    max={maximumCatalogPrice}
                    step={1}
                    value={draftPriceRange.maximum}
                    onChange={(event) =>
                      setDraftPriceRange((current) => ({
                        ...current,
                        maximum: Number(event.target.value),
                      }))
                    }
                    className="block h-3 w-full cursor-pointer accent-[#C61D2C]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAppliedPriceRange(draftPriceRange);
                    setCurrentPage(1);
                  }}
                  className="mt-3 inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-full bg-[#FFE7D6] px-3 text-[11px] font-semibold text-[#A63A20] transition-colors hover:bg-[#FDD8BF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D]"
                >
                  <Filter aria-hidden="true" size={14} />
                  {rasaShopData.sidebar.applyLabel}
                </button>
              </section>

              <section
                aria-labelledby="quick-filters-heading"
                className="mt-5 border-t border-[#F0D8CA] pt-4"
              >
                <h2
                  id="quick-filters-heading"
                  className="text-[16px] font-bold tracking-[-0.02em] text-[#A91A25]"
                >
                  {rasaShopData.sidebar.quickFiltersHeading}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-2 block h-[2px] w-9 bg-[#F58232]"
                />
                <div className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:items-start">
                  {rasaShopData.sidebar.quickFilters.map((filter) => {
                    const Icon =
                      quickFilterIcons[filter.id as QuickFilter];
                    const isSelected = quickFilter === filter.id;

                    return (
                      <button
                        key={filter.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          toggleQuickFilter(filter.id as QuickFilter)
                        }
                        className={`inline-flex min-h-8 items-center gap-2 rounded-full border px-3 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D] ${
                          isSelected
                            ? "border-[#F9D7C2] bg-[#FFE5D3] text-[#A63A20]"
                            : "border-[#F2E3DB] bg-white text-[#423833] hover:bg-[#FFF0E6]"
                        }`}
                      >
                        <Icon aria-hidden="true" size={14} />
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </section>
            </aside>

            <div className="min-w-0">
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(190px,1fr)_auto_minmax(150px,0.75fr)] lg:items-center">
                <form
                  onSubmit={submitSearch}
                  role="search"
                  className="flex min-h-10 items-center overflow-hidden rounded-full border border-[#F0E3DC] bg-white pl-3 shadow-[0_3px_12px_rgba(80,40,28,0.05)]"
                >
                  <Search
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#91837D]"
                  />
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                    placeholder={rasaShopData.searchPlaceholder}
                    aria-label={rasaShopData.searchPlaceholder}
                    className="h-10 min-w-0 flex-1 bg-transparent px-2.5 text-[11px] text-[#3B322E] outline-none placeholder:text-[#796E69] sm:text-xs"
                  />
                  <button
                    type="submit"
                    aria-label={rasaShopData.accessibility.searchButton}
                    className="mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E95620] text-white transition-colors hover:bg-[#D84119] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D]"
                  >
                    <Search aria-hidden="true" size={16} />
                  </button>
                </form>

                <p
                  aria-live="polite"
                  className="text-center text-[10px] text-[#625852] sm:text-left lg:whitespace-nowrap"
                >
                  {filteredProducts.length
                    ? rasaShopData.accessibility.resultsSummary
                        .replace("{first}", String(firstResult))
                        .replace("{last}", String(lastResult))
                        .replace("{total}", String(filteredProducts.length))
                    : rasaShopData.accessibility.noResults}
                </p>

                <label className="sr-only" htmlFor="rasa-sort">
                  {rasaShopData.accessibility.sortLabel}
                </label>
                <select
                  id="rasa-sort"
                  value={sortOption}
                  onChange={(event) => {
                    setSortOption(event.target.value as SortOption);
                    setCurrentPage(1);
                  }}
                  className="h-10 w-full rounded-full border border-[#F0E3DC] bg-white px-3 text-[11px] text-[#5B504B] shadow-[0_3px_12px_rgba(80,40,28,0.04)] outline-none focus:border-[#E95620] focus:ring-2 focus:ring-[#F9D7C8]/60 sm:text-xs lg:max-w-[185px] lg:justify-self-end"
                >
                  {rasaShopData.sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {visibleProducts.length ? (
                <>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                  <p className="mt-3 text-center text-[10px] leading-4 text-[#7D706A]">
                    {rasaShopData.catalogNotice}
                  </p>
                </>
              ) : (
                <div className="mt-4 flex min-h-64 flex-col items-center justify-center rounded-[18px] border border-dashed border-[#E9CFC0] bg-white px-6 text-center">
                  <h2 className="text-lg font-semibold text-[#A91A25]">
                    {rasaShopData.emptyState.heading}
                  </h2>
                  <p className="mt-2 text-sm text-[#756B66]">
                    {rasaShopData.emptyState.description}
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-4 rounded-full bg-[#E95620] px-5 py-2 text-xs font-semibold text-white hover:bg-[#D84119] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F2D]"
                  >
                    {rasaShopData.emptyState.clearFilters}
                  </button>
                </div>
              )}

              {pageCount > 1 && (
                <nav
                  aria-label={rasaShopData.accessibility.productPages}
                  className="mt-6 flex items-center justify-center gap-1.5 sm:gap-2"
                >
                  {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                    (page) => (
                      <button
                        key={page}
                        type="button"
                        aria-label={rasaShopData.accessibility.goToPage.replace(
                          "{page}",
                          String(page),
                        )}
                        aria-current={currentPage === page ? "page" : undefined}
                        onClick={() => setCurrentPage(page)}
                        className={`h-12 min-w-12 rounded-full px-2 text-sm font-semibold shadow-[0_2px_8px_rgba(70,50,45,0.05)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E95620] sm:h-14 sm:min-w-14 sm:text-base ${
                          currentPage === page
                            ? "bg-[#E95620] text-white"
                            : "bg-white text-[#262626] hover:bg-[#FFF5F1]"
                        }`}
                      >
                        {page}
                      </button>
                    ),
                  )}
                  <button
                    type="button"
                    aria-label={rasaShopData.accessibility.nextPage}
                    disabled={currentPage === pageCount}
                    onClick={() => setCurrentPage((page) => page + 1)}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#262626] shadow-[0_2px_8px_rgba(70,50,45,0.05)] transition-colors hover:bg-[#FFF5F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E95620] disabled:cursor-not-allowed disabled:opacity-50 sm:h-14 sm:w-14"
                  >
                    <ChevronRight aria-hidden="true" size={17} />
                  </button>
                </nav>
              )}
            </div>
          </div>

          <aside className="relative mt-6 overflow-hidden rounded-[24px] border border-[#F1E5DE] bg-white px-5 py-5 shadow-[0_6px_20px_rgba(80,40,28,0.05)] sm:px-8 sm:py-6">
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 110"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
            >
              <path
                d="M0 60c135 6 179 56 333 50 129-5 197-56 319-50 138 8 236 55 382 47 176-9 245-53 406-42v45H0Z"
                fill="#F9A16C"
              />
            </svg>
            <div className="relative flex items-center justify-center gap-4 sm:gap-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center text-[#C93922] sm:h-16 sm:w-16">
                <Heart
                  aria-hidden="true"
                  className="absolute h-7 w-7 -translate-y-2 translate-x-2"
                  strokeWidth={1.8}
                />
                <Leaf
                  aria-hidden="true"
                  className="h-10 w-10 translate-y-2"
                  strokeWidth={1.5}
                />
              </span>
              <span
                aria-hidden="true"
                className="hidden h-12 w-px bg-[#F58232] sm:block"
              />
              <div className="max-w-[620px]">
                <h2 className="text-center text-[15px] font-bold text-[#B71929] sm:text-left sm:text-[18px]">
                  {rasaShopData.impact.heading}
                </h2>
                <p className="mt-1 text-center text-[11px] leading-[1.55] text-[#554A46] sm:text-left sm:text-[13px]">
                  {rasaShopData.impact.description}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
