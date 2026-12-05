
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/types/navigation";

type Props = {
  items: NavItem[];
  closeMenu: () => void;
  open: boolean;
  side?: "left" | "right";
};

export default function NestedDropdown({
  items,
  closeMenu,
  open,
  side = "left",
}: Props) {
  const pathname = usePathname();

  return (
    <div
      style={{
        left: side === "right" ? "calc(100% + 12px)" : undefined,
        right: side === "left" ? "100%" : undefined,
        top: "50%",
        transform: "translateY(-50%)",
      }}
      className={`absolute ${
        side === "right" ? "ml-1" : "mr-1"
      } z-50 w-[250px] rounded-xl border border-gray-100 bg-white p-3 shadow-xl ${
        open ? "block" : "hidden"
      } group-hover/nested:block group-focus-within/nested:block`}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          width: 16,
          left: side === "left" ? "100%" : undefined,
          right: side === "right" ? "100%" : undefined,
        }}
      />
      {items.map((item) => {
        const href = item.href ?? "#";
        const openInNewTab =
          item.openInNewTab ||
          href.startsWith("http") ||
          href.endsWith(".pdf");
        const className = `block rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-[#f0900b]/10 hover:text-[#f0900b] ${
          pathname === item.href ? "text-[#f0900b]" : "text-[#252525]"
        }`;

        if (openInNewTab) {
          return (
            <a
              key={item.label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className={className}
            >
              {item.label}
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          );
        }

        return (
          <Link
            key={item.label}
            href={href}
            onClick={closeMenu}
            aria-current={pathname === item.href ? "page" : undefined}
            className={className}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
