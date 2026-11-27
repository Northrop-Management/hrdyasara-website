
"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/types/navigation";

type Props = {
  items: NavItem[];
  closeMenu: () => void;
};

export default function NestedDropdown({
  items,
  closeMenu,
}: Props) {
  const pathname = usePathname();

  return (
    <div className="absolute right-full top-0 z-50 mr-1 hidden w-[250px] rounded-xl border border-gray-100 bg-white p-3 shadow-xl group-hover/nested:block group-focus-within/nested:block">
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href ?? "#"}
          onClick={closeMenu}
          aria-current={
            pathname === item.href ? "page" : undefined
          }
          className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-[#f0900b]/10 hover:text-[#f0900b] ${
            pathname === item.href
              ? "text-[#f0900b]"
              : "text-[#252525]"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
