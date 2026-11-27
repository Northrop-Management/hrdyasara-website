"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Pencil,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Tag,
  Trash2,
} from "lucide-react";
import { formatRasaPrice } from "@/data/initiatives/rasa/shop";
import { useRasaCart } from "./RasaCartContext";

export default function RasaCartPage() {
  const { items, itemCount, isReady, storageError, setItemQuantity, removeItem } =
    useRasaCart();
  const [couponCode, setCouponCode] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  function applyCoupon(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage(
      couponCode.trim()
        ? "Coupon codes are not available in this preview yet."
        : "Enter a coupon code first.",
    );
  }

  return (
    <div className="bg-[#FFF8F4]">
      <section
        aria-labelledby="cart-heading"
        className="relative isolate flex min-h-[190px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#A70F24_0%,#BE1829_58%,#A20D21_100%)] px-5 pb-8 pt-5 text-white sm:min-h-[215px]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 230"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M0 137c145-58 231-20 369 17 161 44 286 46 453 5 169-42 279-67 421-54 76 7 138 23 197 38v35c-91-30-180-45-282-44-146 1-239 36-387 57-177 26-319 6-474-30C166 132 82 128 0 169Z"
            fill="#F4B263"
            opacity="0.88"
          />
          <path
            d="M0 162c162-44 236-43 389-6 164 40 277 53 445 25 182-30 290-72 438-68 70 2 123 14 168 27v90H0Z"
            fill="#FFF8F4"
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF8F4] text-[#D65A2D] shadow-sm sm:h-14 sm:w-14">
            <ShoppingCart aria-hidden="true" size={25} strokeWidth={1.8} />
          </span>
          <h1
            id="cart-heading"
            className="mt-2 font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.03em] text-white"
          >
            Your Cart
          </h1>
          <span
            aria-hidden="true"
            className="mt-3 h-1 w-[68px] rounded-full bg-[#F4B263]"
          />
        </div>
      </section>

      <section
        aria-label="Shopping cart items and order summary"
        className="px-4 pb-8 pt-5 sm:px-7 sm:pb-12 sm:pt-7 lg:px-8"
      >
        <div className="mx-auto grid max-w-[1370px] items-start gap-5 lg:grid-cols-[minmax(0,2.15fr)_minmax(340px,0.95fr)] lg:gap-7">
          <div className="min-w-0 rounded-[20px] border border-white bg-white/80 p-3 shadow-[0_8px_28px_rgba(87,48,35,0.09)] sm:p-4">
            {storageError && (
              <p
                role="alert"
                className="mb-3 rounded-xl bg-[#FFF0E8] px-4 py-3 text-sm text-[#9F3129]"
              >
                {storageError}
              </p>
            )}

            {!isReady ? (
              <p
                aria-live="polite"
                className="flex min-h-44 items-center justify-center text-sm text-[#75635D]"
              >
                Loading your cart…
              </p>
            ) : items.length === 0 ? (
              <div className="flex min-h-56 flex-col items-center justify-center px-4 py-8 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF0E5] text-[#D65A2D]">
                  <ShoppingBag aria-hidden="true" size={25} />
                </span>
                <h2 className="mt-4 font-serif text-2xl font-bold text-[#762B24]">
                  Your cart is empty
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#75635D]">
                  Explore the RaSa collection and add something special to your
                  cart.
                </p>
                <Link
                  href="/initiatives/rasa/shop"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#B83227] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#9F2821] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83227]"
                >
                  <ArrowLeft aria-hidden="true" size={17} />
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <>
                <div
                  aria-hidden="true"
                  className="mb-3 hidden grid-cols-[minmax(0,1.8fr)_0.7fr_0.85fr_0.8fr_24px] items-center gap-3 rounded-xl bg-[#F9EFEA] px-5 py-3 text-sm font-bold text-[#762B24] md:grid"
                >
                  <span>Product</span>
                  <span className="text-center">Price</span>
                  <span className="text-center">Quantity</span>
                  <span className="text-center">Subtotal</span>
                  <span />
                </div>

                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="grid grid-cols-2 items-center gap-x-3 gap-y-3 rounded-xl bg-[#FFFAF7] p-3 sm:p-4 md:grid-cols-[minmax(0,1.8fr)_0.7fr_0.85fr_0.8fr_24px] md:gap-3 md:px-4"
                    >
                      <div className="col-span-2 flex min-w-0 items-center gap-3 md:col-span-1">
                        <div className="relative h-[70px] w-[70px] shrink-0 overflow-hidden rounded-xl bg-[#F2E6DE] shadow-sm sm:h-[78px] sm:w-[78px]">
                          <Image
                            src={item.image}
                            alt={item.imageAlt}
                            fill
                            sizes="(max-width: 767px) 78px, 80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-[13px] font-semibold leading-5 text-[#27201D] sm:text-sm">
                            {item.name}
                          </h2>
                          {item.description && (
                            <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-[#75635D]">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[13px] md:block md:text-center">
                        <span className="text-[11px] text-[#75635D] md:hidden">
                          Price
                        </span>
                        <span className="font-semibold text-[#C94A2D]">
                          {formatRasaPrice(item.price)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 md:justify-center">
                        <span className="text-[11px] text-[#75635D] md:hidden">
                          Quantity
                        </span>
                        <div
                          aria-label={`Quantity for ${item.name}`}
                          className="inline-flex h-9 items-center rounded-xl border border-[#F0E3DC] bg-white shadow-sm"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setItemQuantity(item.id, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-9 w-8 items-center justify-center rounded-l-xl text-[#9F3129] transition-colors hover:bg-[#FFF0E8] focus-visible:outline-2 focus-visible:outline-[#B83227]"
                          >
                            <Minus aria-hidden="true" size={15} />
                          </button>
                          <span
                            aria-live="polite"
                            className="min-w-7 text-center text-sm font-semibold text-[#27201D]"
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setItemQuantity(item.id, item.quantity + 1)
                            }
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-9 w-8 items-center justify-center rounded-r-xl text-[#9F3129] transition-colors hover:bg-[#FFF0E8] focus-visible:outline-2 focus-visible:outline-[#B83227]"
                          >
                            <Plus aria-hidden="true" size={15} />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[13px] md:block md:text-center">
                        <span className="text-[11px] text-[#75635D] md:hidden">
                          Subtotal
                        </span>
                        <span className="font-bold text-[#C94A2D]">
                          {formatRasaPrice(item.price * item.quantity)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="flex h-9 w-9 items-center justify-center justify-self-end rounded-full text-[#714239] transition-colors hover:bg-[#FBE7E1] hover:text-[#B83227] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83227] md:justify-self-center"
                      >
                        <Trash2 aria-hidden="true" size={17} />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-col gap-4 border-t border-[#F0E3DC] pt-5 sm:flex-row sm:items-center">
                  <form
                    onSubmit={applyCoupon}
                    className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row"
                  >
                    <label className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-[#E9D9D0] bg-white px-4 text-[#D65A2D]">
                      <Tag aria-hidden="true" size={17} />
                      <span className="sr-only">Coupon code</span>
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(event) => setCouponCode(event.target.value)}
                        placeholder="Coupon code"
                        className="min-w-0 flex-1 bg-transparent text-sm text-[#302621] outline-none placeholder:text-[#998B84]"
                      />
                    </label>
                    <button
                      type="submit"
                      className="min-h-11 rounded-full bg-[#D64D20] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#BD3D18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83227]"
                    >
                      Apply Coupon
                    </button>
                  </form>

                  <Link
                    href="/initiatives/rasa/shop"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#B83227] px-4 text-sm font-semibold text-[#9F3129] transition-colors hover:bg-[#FFF0E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83227] sm:ml-auto"
                  >
                    <ArrowLeft aria-hidden="true" size={17} />
                    Continue Shopping
                  </Link>
                </div>
              </>
            )}

            {statusMessage && (
              <p
                role="status"
                className="mt-3 text-sm text-[#8D3A2D]"
              >
                {statusMessage}
              </p>
            )}
          </div>

          <aside className="rounded-[22px] border border-white bg-white/90 p-4 shadow-[0_8px_28px_rgba(87,48,35,0.1)] sm:p-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E5] text-[#D65A2D]">
                <ShoppingBag aria-hidden="true" size={23} />
              </span>
              <h2 className="font-serif text-[23px] font-bold tracking-[-0.03em] text-[#762B24]">
                Shopping Cart
              </h2>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="h-px flex-1 bg-[#F0E3DC]" />
              <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-[#F4A24D]" />
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="font-semibold text-[#27201D]">Subtotal</dt>
                <dd className="font-bold text-[#C33E3F]">
                  {formatRasaPrice(subtotal)}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="font-semibold text-[#27201D]">Shipping</dt>
                <dd className="text-right">
                  <span className="block font-semibold text-[#27201D]">
                    Free shipping
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-[#75635D]">
                    Preview estimate. Address confirmed at checkout.
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setStatusMessage(
                        "Address selection will be available when checkout is connected.",
                      )
                    }
                    className="mt-1 inline-flex items-center gap-1 font-semibold text-[#D65A2D] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83227]"
                  >
                    Change address
                    <Pencil aria-hidden="true" size={13} />
                  </button>
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-[#FBF0E6] px-4 py-3">
              <span className="font-serif text-xl font-bold text-[#762B24]">
                Total
              </span>
              <span className="font-serif text-xl font-bold text-[#762B24]">
                {formatRasaPrice(subtotal)}
              </span>
            </div>
            <p className="mt-3 text-center text-[11px] leading-4 text-[#75635D]">
              {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
            </p>
            <button
              type="button"
              disabled={!isReady || items.length === 0}
              onClick={() =>
                setStatusMessage(
                  "Checkout and payment are not connected yet. Your cart is saved in this browser.",
                )
              }
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(100deg,#A92D25_0%,#B93427_100%)] px-4 text-base font-semibold text-white shadow-[0_5px_12px_rgba(169,45,37,0.18)] transition-all hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83227] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingBag aria-hidden="true" size={17} />
              Proceed to Checkout
              <ArrowRight aria-hidden="true" size={18} />
            </button>
            <p className="mt-3 text-center text-[11px] leading-4 text-[#75635D]">
              Preview cart only — checkout is not connected yet.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
