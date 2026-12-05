"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, ShoppingBag } from "lucide-react";
import { formatRasaPrice } from "@/data/initiatives/rasa/shop";
import { useRasaCart } from "./RasaCartContext";

export default function RasaCheckoutPage() {
  const { items, isReady } = useRasaCart();
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  async function handleOrderSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || items.length === 0) return;

    setSubmitting(true);
    setStatus("");
    const formData = new FormData(event.currentTarget);

    const orderSummary = items
      .map(
        (item) =>
          `- ${item.name} x ${item.quantity} (${formatRasaPrice(item.price * item.quantity)})`,
      )
      .concat([`Subtotal: ${formatRasaPrice(subtotal)}`])
      .join("\n");

    const payload = {
      type: "order" as const,
      firstName: String(formData.get("firstName") ?? ""),
      lastName: String(formData.get("lastName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      message: `Shipping Address:\n${String(formData.get("address") ?? "")}\n\nNotes:\n${String(formData.get("notes") ?? "None")}`,
      orderSummary,
      website: String(formData.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        recipient?: string;
        subject?: string;
        textBody?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setStatus(result.error ?? "Unable to submit order inquiry.");
        return;
      }

      if (!result.delivered && result.recipient && result.subject && result.textBody) {
        window.location.href = `mailto:${result.recipient}?subject=${encodeURIComponent(
          result.subject,
        )}&body=${encodeURIComponent(result.textBody)}`;
      }
      setSubmitted(true);
      setStatus(
        result.message ??
          "Your RaSa order inquiry has been submitted. Our team will confirm availability and payment details shortly.",
      );
    } catch {
      setStatus("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[#FFF8F4]">
      <section className="bg-[linear-gradient(112deg,#A70F24_0%,#BE1829_58%,#A20D21_100%)] px-5 pb-12 pt-10 text-center text-white sm:px-8">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF8F4] text-[#D65A2D]">
          <ShoppingBag aria-hidden="true" size={24} />
        </span>
        <h1 className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.03em]">
          RaSa Checkout &amp; Order Request
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#FFF1E8]">
          Submit your order request and our RaSa support team will confirm
          artisan stock, shipping, and payment details.
        </p>
      </section>

      <section className="mx-auto max-w-[1160px] px-4 py-10 sm:px-7 lg:py-12">
        {!isReady ? (
          <p className="py-12 text-center text-sm text-[#75635D]">
            Loading your cart…
          </p>
        ) : items.length === 0 ? (
          <div className="rounded-[20px] border border-[#F2DDD0] bg-white p-8 text-center">
            <h2 className="font-serif text-2xl font-bold text-[#762B24]">
              Your cart is empty
            </h2>
            <p className="mt-2 text-sm text-[#75635D]">
              Add handcrafted items from the RaSa collection before checking out.
            </p>
            <Link
              href="/initiatives/rasa/shop"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#B83227] px-6 text-sm font-semibold text-white hover:bg-[#9F2821]"
            >
              <ArrowLeft aria-hidden="true" size={16} />
              Browse RaSa Shop
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <form
              onSubmit={handleOrderSubmit}
              className="rounded-[22px] border border-[#F2DDD0] bg-white p-6 shadow-[0_8px_24px_rgba(87,48,35,0.08)]"
            >
              <h2 className="font-serif text-2xl font-bold text-[#762B24]">
                Contact &amp; Delivery Details
              </h2>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="checkout-first" className="block text-xs font-semibold text-[#352B27]">
                    First Name *
                  </label>
                  <input
                    id="checkout-first"
                    name="firstName"
                    type="text"
                    required
                    className="mt-1 h-11 w-full rounded-xl border border-[#E8DDD6] px-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-last" className="block text-xs font-semibold text-[#352B27]">
                    Last Name *
                  </label>
                  <input
                    id="checkout-last"
                    name="lastName"
                    type="text"
                    required
                    className="mt-1 h-11 w-full rounded-xl border border-[#E8DDD6] px-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-email" className="block text-xs font-semibold text-[#352B27]">
                    Email Address *
                  </label>
                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    required
                    className="mt-1 h-11 w-full rounded-xl border border-[#E8DDD6] px-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" className="block text-xs font-semibold text-[#352B27]">
                    Phone Number *
                  </label>
                  <input
                    id="checkout-phone"
                    name="phone"
                    type="tel"
                    required
                    className="mt-1 h-11 w-full rounded-xl border border-[#E8DDD6] px-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-address" className="block text-xs font-semibold text-[#352B27]">
                    Shipping Address *
                  </label>
                  <textarea
                    id="checkout-address"
                    name="address"
                    required
                    rows={3}
                    className="mt-1 w-full rounded-xl border border-[#E8DDD6] p-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-notes" className="block text-xs font-semibold text-[#352B27]">
                    Order Notes (optional)
                  </label>
                  <input
                    id="checkout-notes"
                    name="notes"
                    type="text"
                    className="mt-1 h-11 w-full rounded-xl border border-[#E8DDD6] px-3 text-sm text-[#282321] outline-none focus:border-[#B83227]"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#B83227] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#9F2821] disabled:opacity-60"
                >
                  {submitting ? "Submitting…" : "Submit Order Request"}
                  <ArrowRight aria-hidden="true" size={16} />
                </button>
                <Link
                  href="/cart"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#9F3129] hover:underline"
                >
                  <ArrowLeft aria-hidden="true" size={15} />
                  Back to Cart
                </Link>
              </div>

              {status && (
                <p
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-xl bg-[#FFF0E8] px-4 py-3 text-sm text-[#762B24]"
                >
                  {submitted && <CheckCircle2 aria-hidden="true" size={18} />}
                  {status}
                </p>
              )}
            </form>

            <aside className="h-fit rounded-[22px] border border-[#F2DDD0] bg-white p-6 shadow-[0_8px_24px_rgba(87,48,35,0.08)]">
              <h2 className="font-serif text-xl font-bold text-[#762B24]">
                Order Summary
              </h2>
              <ul className="mt-4 divide-y divide-[#F3E5DD] text-sm">
                {items.map((item) => (
                  <li key={item.id} className="flex justify-between gap-3 py-3">
                    <span className="text-[#352B27]">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold text-[#762B24]">
                      {formatRasaPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FBF0E6] px-4 py-3 font-serif text-lg font-bold text-[#762B24]">
                <span>Total</span>
                <span>{formatRasaPrice(subtotal)}</span>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
