
"use client";

import Link from "next/link";
// import { UserRound, ShoppingCart } from "lucide-react";
// import { useRasaCart } from "@/components/initiatives/rasa/cart/RasaCartContext";

export default function HeaderActions() {
  // const { itemCount } = useRasaCart();

  return (
    <div className="flex shrink-0 items-center gap-2 xl:gap-4">
      {/* My Account temporarily hidden
      <Link
        href="/account"
        aria-label="My Account"
        className="flex h-10 w-10 items-center justify-center rounded-full text-[#171717] transition-all duration-300 hover:bg-[#f0900b]/10 hover:text-[#f0900b]"
      >
        <UserRound size={24} strokeWidth={1.8} />
      </Link>
      */}

      {/* Cart temporarily hidden
      <Link
        href="/cart"
        aria-label={`Shopping Cart${itemCount ? `, ${itemCount} items` : ""}`}
        className="flex h-10 w-10 items-center justify-center rounded-full text-[#171717] transition-all duration-300 hover:bg-[#f0900b]/10 hover:text-[#f0900b]"
      >
        <span className="relative">
          <ShoppingCart size={24} strokeWidth={1.8} />
          {itemCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#C93F45] px-1 text-[10px] font-bold leading-none text-white"
            >
              {itemCount > 99 ? "99+" : itemCount}
            </span>
          )}
        </span>
      </Link>
      */}

      <Link
        href="/donate"
        className="ml-2 hidden h-[42px] min-w-[128px] items-center justify-center rounded-[30px] bg-[#f0900b] px-5 text-[13px] font-semibold text-white transition-all duration-300 hover:brightness-95 hover:shadow-[0_6px_18px_rgba(240,144,11,0.25)] lg:flex xl:ml-3 xl:h-[48px] xl:min-w-[160px] xl:px-7 xl:text-[14px]"
      >
        Donate Today
      </Link>
    </div>
  );
}
