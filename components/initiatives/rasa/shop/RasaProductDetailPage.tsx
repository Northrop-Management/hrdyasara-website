"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Info,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  ZoomIn,
  X,
} from "lucide-react";
import {
  rasaProductPageCopy,
  type RasaProductRecord,
} from "@/data/initiatives/rasa/products";
import {
  formatRasaPrice,
  rasaShopCategories,
  rasaShopProducts,
} from "@/data/initiatives/rasa/shop";
import { useRasaCart } from "@/components/initiatives/rasa/cart/RasaCartContext";

type ProductTab = "description" | "information" | "reviews";

export default function RasaProductDetailPage({
  product,
  relatedProducts,
}: {
  product: RasaProductRecord;
  relatedProducts: RasaProductRecord[];
}) {
  const { addItem, items, itemCount } = useRasaCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<ProductTab>("description");
  const [search, setSearch] = useState("");
  const [addedMessage, setAddedMessage] = useState("");
  const [isZoomed, setIsZoomed] = useState(false);

  const searchResults = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    if (!query) return [];
    return rasaShopProducts
      .filter((item) =>
        `${item.name} ${item.description}`.toLocaleLowerCase().includes(query),
      )
      .slice(0, 4);
  }, [search]);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  function addProductToCart(productToAdd: RasaProductRecord, count = 1) {
    for (let index = 0; index < count; index += 1) {
      addItem({
        id: `collection-${productToAdd.id}`,
        name: productToAdd.name,
        image: productToAdd.image,
        imageAlt: productToAdd.imageAlt,
        description: productToAdd.description,
        price: productToAdd.price,
      });
    }

    setAddedMessage(`${productToAdd.name} added to your cart.`);
    window.setTimeout(() => setAddedMessage(""), 3000);
  }

  return (
    <div className="bg-white">
      <section
        aria-label="Product breadcrumbs"
        className="bg-[#FFF8F4] px-4 py-3 sm:px-7 lg:px-8"
      >
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-2 text-xs text-[#75635D] sm:text-sm">
          <Link className="hover:text-[#A91A25]" href="/">
            {rasaProductPageCopy.breadcrumbHome}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            className="hover:text-[#A91A25]"
            href="/initiatives/rasa/shop"
          >
            {rasaProductPageCopy.breadcrumbShop}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-semibold text-[#4D3029]">
            {product.name}
          </span>
        </div>
      </section>

      <section
        aria-labelledby="product-page-title"
        className="relative isolate overflow-hidden bg-[linear-gradient(112deg,#A70F24_0%,#BE1829_58%,#A20D21_100%)] px-5 py-7 text-center text-white sm:py-9"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(244,111,91,0.22),transparent_68%)]"
        />
        <div className="relative mx-auto max-w-[900px]">
          <p className="text-[10px] font-semibold tracking-[0.28em] text-[#FFF0E5] sm:text-xs">
            R A S A &nbsp; C O L L E C T I O N
          </p>
          <h1
            id="product-page-title"
            className="mt-2 font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-tight"
          >
            {product.name}
          </h1>
          <span
            aria-hidden="true"
            className="mx-auto mt-3 block h-[3px] w-14 rounded-full bg-[#F4B263]"
          />
        </div>
      </section>

      <section
        aria-label={`${product.name} product information`}
        className="px-4 pb-10 pt-5 sm:px-7 sm:pb-14 sm:pt-8 lg:px-8"
      >
        <div className="mx-auto grid max-w-[1360px] items-start gap-6 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-8">
          <aside className="order-2 self-start lg:sticky lg:top-24 lg:order-1">
            <div className="space-y-5 rounded-[20px] border border-[#F0E3DC] bg-white p-5 shadow-[0_8px_28px_rgba(87,48,35,0.09)] sm:p-6">
              <section aria-labelledby="product-search-heading">
                <h2
                  id="product-search-heading"
                  className="text-base font-bold text-[#762B24]"
                >
                  {rasaProductPageCopy.searchHeading}
                </h2>
                <form
                  className="mt-3 flex items-center gap-2 rounded-xl border border-[#E8D8CF] px-3 py-2"
                  role="search"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <Search
                    aria-hidden="true"
                    className="shrink-0 text-[#9F3129]"
                    size={17}
                  />
                  <input
                    aria-label={rasaProductPageCopy.searchPlaceholder}
                    className="min-w-0 flex-1 bg-transparent text-sm text-[#3D302B] outline-none placeholder:text-[#978781]"
                    onChange={(event) => setSearch(event.currentTarget.value)}
                    placeholder={rasaProductPageCopy.searchPlaceholder}
                    type="search"
                    value={search}
                  />
                </form>
                {search.trim() && (
                  <ul
                    aria-label="Product search results"
                    className="mt-2 space-y-1"
                  >
                    {searchResults.length ? (
                      searchResults.map((item) => (
                        <li key={item.id}>
                          <Link
                            className="block rounded-lg px-3 py-2 text-sm text-[#4D3029] hover:bg-[#FFF5EE] hover:text-[#A91A25]"
                            href={`/initiatives/rasa/shop/${item.slug}`}
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))
                    ) : (
                      <li className="px-3 py-2 text-xs text-[#75635D]">
                        No matching products.
                      </li>
                    )}
                  </ul>
                )}
              </section>

              <section aria-labelledby="product-categories-heading">
                <h2
                  id="product-categories-heading"
                  className="text-base font-bold text-[#762B24]"
                >
                  {rasaProductPageCopy.categoriesHeading}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-2 block h-[2px] w-9 bg-[#F58232]"
                />
                <ul className="mt-3 space-y-2.5">
                  {rasaShopCategories.map((category) => {
                    const count = rasaShopProducts.filter(
                      (item) => item.category === category.id,
                    ).length;
                    return (
                      <li key={category.id}>
                        <Link
                          className={`flex items-center justify-between gap-3 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-[#FFF5EE] hover:text-[#A91A25] ${
                            product.category === category.id
                              ? "font-semibold text-[#A91A25]"
                              : "text-[#40332F]"
                          }`}
                          href={`/initiatives/rasa/shop?category=${encodeURIComponent(category.id)}`}
                        >
                          <span>{category.label}</span>
                          <span className="text-xs text-[#75635D]">
                            ({count})
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>

              <section
                aria-labelledby="product-cart-heading"
                className="border-t border-[#F0E3DC] pt-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2
                    id="product-cart-heading"
                    className="text-base font-bold text-[#762B24]"
                  >
                    {rasaProductPageCopy.cartHeading}
                  </h2>
                  <span className="rounded-full bg-[#FFF0E5] px-2.5 py-1 text-xs font-semibold text-[#A91A25]">
                    {itemCount}
                  </span>
                </div>
                {items.length ? (
                  <>
                    <ul className="mt-3 space-y-2.5">
                      {items.slice(0, 3).map((item) => (
                        <li
                          key={item.id}
                          className="flex items-start justify-between gap-3 text-xs"
                        >
                          <span className="min-w-0 text-[#4D3029]">
                            {item.name}
                            <span className="ml-1 text-[#8B7B74]">
                              × {item.quantity}
                            </span>
                          </span>
                          <span className="shrink-0 font-semibold text-[#762B24]">
                            {formatRasaPrice(item.price * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {items.length > 3 && (
                      <p className="mt-2 text-xs text-[#75635D]">
                        + {items.length - 3} more products
                      </p>
                    )}
                    <div className="mt-3 flex justify-between border-t border-[#F0E3DC] pt-3 text-sm font-bold text-[#762B24]">
                      <span>Subtotal</span>
                      <span>{formatRasaPrice(subtotal)}</span>
                    </div>
                  </>
                ) : (
                  <p className="mt-3 text-sm text-[#75635D]">
                    {rasaProductPageCopy.emptyCart}
                  </p>
                )}
                <Link
                  className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#B83227] px-4 text-xs font-bold tracking-[0.06em] text-white transition-colors hover:bg-[#9F2821] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83227]"
                  href="/cart"
                >
                  <ShoppingBag aria-hidden="true" size={16} />
                  {rasaProductPageCopy.viewCart}
                </Link>
                <p className="mt-2 text-center text-[11px] leading-4 text-[#75635D]">
                  {rasaProductPageCopy.cartUpdateNote}
                </p>
              </section>
            </div>
          </aside>

          <div className="order-1 min-w-0 lg:order-2">
            <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1.05fr)_minmax(300px,0.95fr)] md:gap-8">
              <div>
                <div className="group relative aspect-square overflow-hidden rounded-[20px] bg-[#F3E9E1] shadow-[0_8px_26px_rgba(80,40,28,0.11)]">
                  <Image
                    alt={product.imageAlt}
                    className="object-cover"
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(max-width: 767px) 92vw, (max-width: 1023px) 45vw, 40vw"
                    src={product.image}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#D23C4D] px-3 py-1.5 text-xs font-semibold italic text-white shadow-sm">
                    Sale!
                  </span>
                  <button
                    aria-label={`Zoom in on ${product.name}`}
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#4D3029] shadow-md transition-colors hover:bg-white hover:text-[#A91A25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    onClick={() => setIsZoomed(true)}
                    type="button"
                  >
                    <ZoomIn aria-hidden="true" size={20} />
                  </button>
                </div>
              </div>

              <div className="min-w-0 pt-1">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9F3129]">
                  {product.category}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-[#3D2421] sm:text-4xl">
                  {product.name}
                </h2>
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-sm text-[#988D88] line-through">
                    {formatRasaPrice(product.originalPrice)}
                  </span>
                  <span className="font-serif text-2xl font-semibold text-[#D23C4D]">
                    {formatRasaPrice(product.price)}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-[#625852]">
                  {product.description}
                </p>
                <p className="mt-4 flex items-center gap-2 text-sm text-[#765A34]">
                  <Info aria-hidden="true" size={17} />
                  {rasaProductPageCopy.inStock}
                </p>

                <div className="mt-6">
                  <p
                    className="mb-2 text-sm font-semibold text-[#3D302B]"
                    id="product-quantity-label"
                  >
                    {rasaProductPageCopy.quantityLabel}
                  </p>
                  <div className="inline-flex h-11 items-center rounded-xl border border-[#E8D8CF] bg-white">
                    <button
                      aria-label="Decrease quantity"
                      className="flex h-11 w-10 items-center justify-center rounded-l-xl text-[#9F3129] hover:bg-[#FFF5EE] focus-visible:outline-2 focus-visible:outline-[#B83227]"
                      onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                      type="button"
                    >
                      <Minus aria-hidden="true" size={16} />
                    </button>
                    <span
                      aria-live="polite"
                      aria-labelledby="product-quantity-label"
                      className="min-w-9 text-center text-sm font-semibold text-[#3D302B]"
                      id="product-quantity"
                    >
                      {quantity}
                    </span>
                    <button
                      aria-label="Increase quantity"
                      className="flex h-11 w-10 items-center justify-center rounded-r-xl text-[#9F3129] hover:bg-[#FFF5EE] focus-visible:outline-2 focus-visible:outline-[#B83227]"
                      onClick={() => setQuantity((value) => Math.min(99, value + 1))}
                      type="button"
                    >
                      <Plus aria-hidden="true" size={16} />
                    </button>
                  </div>
                  <button
                    className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#E78631] px-5 text-xs font-bold tracking-[0.08em] text-white shadow-sm transition-colors hover:bg-[#D97525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97525] sm:w-auto sm:min-w-[220px]"
                    onClick={() => addProductToCart(product, quantity)}
                    type="button"
                  >
                    <ShoppingBag aria-hidden="true" size={18} />
                    {rasaProductPageCopy.addToCartLabel}
                  </button>
                  <p aria-live="polite" className="mt-2 min-h-5 text-sm text-[#4D6651]">
                    {addedMessage}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#75635D]">
                    Product photos, descriptions, and prices are sample content.
                    Please confirm product details and availability with RaSa.
                  </p>
                </div>
              </div>
            </div>

            <section
              aria-label="Product information"
              className="mt-9 overflow-hidden rounded-[18px] border border-[#F0E3DC]"
            >
              <div
                aria-label="Product information tabs"
                className="flex flex-wrap border-b border-[#F0E3DC] bg-[#FFF9F5]"
                role="tablist"
              >
                {(
                  [
                    ["description", rasaProductPageCopy.descriptionTab],
                    ["information", rasaProductPageCopy.additionalInformationTab],
                    ["reviews", rasaProductPageCopy.reviewsTab],
                  ] as const
                ).map(([tab, label]) => (
                  <button
                    aria-selected={activeTab === tab}
                    className={`min-h-12 border-b-2 px-4 text-xs font-semibold transition-colors sm:px-6 sm:text-sm ${
                      activeTab === tab
                        ? "border-[#D23C4D] text-[#A91A25]"
                        : "border-transparent text-[#75635D] hover:text-[#A91A25]"
                    }`}
                    id={`product-tab-${tab}`}
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    role="tab"
                    type="button"
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div
                aria-labelledby={`product-tab-${activeTab}`}
                className="min-h-36 p-4 sm:p-6"
                role="tabpanel"
              >
                {activeTab === "description" && (
                  <div className="space-y-3 text-sm leading-6 text-[#625852]">
                    <h3 className="font-semibold text-[#3D302B]">
                      About {product.name}
                    </h3>
                    <p>{product.longDescription}</p>
                  </div>
                )}
                {activeTab === "information" && (
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-[#3D302B]">
                      {rasaProductPageCopy.productDetailsHeading}
                    </h3>
                    <dl className="divide-y divide-[#F0E3DC]">
                      {product.details.map((detail) => (
                        <div
                          className="grid gap-1 py-2.5 text-sm sm:grid-cols-[160px_1fr]"
                          key={detail.label}
                        >
                          <dt className="font-semibold text-[#4D3029]">
                            {detail.label}
                          </dt>
                          <dd className="text-[#625852]">{detail.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
                {activeTab === "reviews" && (
                  <div className="space-y-2 text-sm leading-6 text-[#625852]">
                    <h3 className="font-semibold text-[#3D302B]">
                      Customer Reviews
                    </h3>
                    <p>{rasaProductPageCopy.noReviews}</p>
                    <p>
                      Reviews are not collected on this preview site.
                    </p>
                  </div>
                )}
              </div>
            </section>

            <section
              aria-label="More product information"
              className="mt-7 space-y-3"
            >
              {product.sections.map((section, index) => (
                <details
                  className="group rounded-xl border border-[#F0E3DC] bg-white"
                  key={section.title}
                  open={index === 0}
                >
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 text-sm font-semibold text-[#4D3029] marker:hidden focus-visible:outline-2 focus-visible:outline-[#B83227]">
                    {section.title}
                    <Plus
                      aria-hidden="true"
                      className="shrink-0 text-[#A91A25] transition-transform group-open:rotate-45"
                      size={17}
                    />
                  </summary>
                  <div className="space-y-2 px-4 pb-4 text-sm leading-6 text-[#625852]">
                    {section.content.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </details>
              ))}
            </section>

            <section
              aria-labelledby="related-products-heading"
              className="mt-10"
            >
              <div className="mb-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-[#9F3129]">
                    DISCOVER MORE
                  </p>
                  <h2
                    id="related-products-heading"
                    className="mt-1 font-serif text-2xl font-bold text-[#3D2421] sm:text-3xl"
                  >
                    {rasaProductPageCopy.relatedProductsHeading}
                  </h2>
                </div>
                <Link
                  className="hidden items-center gap-1 text-sm font-semibold text-[#A91A25] hover:text-[#762B24] sm:inline-flex"
                  href="/initiatives/rasa/shop"
                >
                  <ArrowLeft aria-hidden="true" size={15} />
                  {rasaProductPageCopy.backToShop}
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((relatedProduct) => (
                  <article
                    className="min-w-0 overflow-hidden rounded-[15px] border border-[#F0E3DC] bg-white p-2 shadow-[0_5px_16px_rgba(80,40,28,0.06)]"
                    key={relatedProduct.id}
                  >
                    <Link
                      aria-label={`View ${relatedProduct.name} details`}
                      className="group block"
                      href={`/initiatives/rasa/shop/${relatedProduct.slug}`}
                    >
                      <div className="relative aspect-square overflow-hidden rounded-[10px] bg-[#F3E9E1]">
                        <Image
                          alt={relatedProduct.imageAlt}
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                          fill
                          sizes="(max-width: 639px) 43vw, (max-width: 1023px) 42vw, 20vw"
                          src={relatedProduct.image}
                        />
                      </div>
                      <h3 className="mt-2 truncate text-xs font-semibold text-[#3D302B] hover:text-[#A91A25] sm:text-sm">
                        {relatedProduct.name}
                      </h3>
                      <p className="mt-1 text-xs font-bold text-[#D23C4D]">
                        {formatRasaPrice(relatedProduct.price)}
                      </p>
                    </Link>
                    <button
                      className="mt-2 flex min-h-9 w-full items-center justify-center gap-1 rounded-full bg-[#FCE9DD] px-2 text-[10px] font-bold tracking-[0.06em] text-[#9F3129] transition-colors hover:bg-[#F6D7C6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83227] sm:text-xs"
                      onClick={() => addProductToCart(relatedProduct)}
                      type="button"
                    >
                      <ShoppingBag aria-hidden="true" size={14} />
                      {rasaProductPageCopy.addToCartLabel}
                    </button>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      {isZoomed && (
        <div
          aria-label={`${product.name} image preview`}
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setIsZoomed(false)}
          role="dialog"
        >
          <button
            aria-label="Close image preview"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#3D302B] shadow-lg"
            onClick={() => setIsZoomed(false)}
            type="button"
          >
            <X aria-hidden="true" size={22} />
          </button>
          <Image
            alt={product.imageAlt}
            className="max-h-[90vh] w-auto max-w-full rounded-xl object-contain"
            height={1000}
            onClick={(event) => event.stopPropagation()}
            src={product.image}
            width={1000}
          />
        </div>
      )}
    </div>
  );
}
