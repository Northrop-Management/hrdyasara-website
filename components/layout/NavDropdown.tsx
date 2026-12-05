
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/types/navigation";
import NestedDropdown from "./NestedDropdown";

type Props = {
  item: NavItem;
};

export default function NavDropdown({ item }: Props) {
  const [open, setOpen] = useState(false);
  const [openNestedLabel, setOpenNestedLabel] = useState<string | null>(null);
  const pathname = usePathname();

  const isActive = item.children?.some(
    (child) =>
      (child.href &&
        (pathname === child.href ||
          pathname.startsWith(child.href + "/"))) ||
      child.children?.some(
        (nested) =>
          nested.href &&
          (pathname === nested.href ||
            pathname.startsWith(nested.href + "/"))
      )
  );

  const closeMenu = () => {
    setOpen(false);
    setOpenNestedLabel(null);
  };

  return (
    <div
      className="group relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={closeMenu}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => (open ? closeMenu() : setOpen(true))}
        onKeyDown={(event) => {
          if (event.key === "Escape") closeMenu();
        }}
        className={`relative flex h-[84px] items-center gap-1 whitespace-nowrap text-[13px] font-medium transition-colors duration-300 lg:gap-1.5 lg:text-[14px] xl:text-[15px] ${
          isActive
            ? "text-[#f0900b]"
            : "text-[#171717] hover:text-[#f0900b]"
        }`}
      >
        {item.label}

        <ChevronDown
          size={15}
          className={`transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />

        <span
          className={`absolute bottom-[22px] left-0 h-[2px] bg-[#f0900b] transition-all duration-300 ${
            isActive || open
              ? "w-full"
              : "w-0 group-hover:w-full"
          }`}
        />
      </button>

      <div
        className={`absolute left-0 top-full z-50 w-[260px] rounded-xl border border-gray-100 bg-white p-3 shadow-xl ${
          open ? "block" : "hidden"
        }`}
      >
        {item.children?.map((child) => {
          const nestedOpen = openNestedLabel === child.label;

          return (
            <div
              key={child.label}
              className="group/nested relative"
              onMouseEnter={() => {
                if (child.children) setOpenNestedLabel(child.label);
              }}
              onMouseLeave={() => {
                if (child.children) {
                  setOpenNestedLabel((current) =>
                    current === child.label ? null : current,
                  );
                }
              }}
              onFocus={() => {
                if (child.children) setOpenNestedLabel(child.label);
              }}
              onBlur={(event) => {
                if (
                  child.children &&
                  (!(event.relatedTarget instanceof Node) ||
                    !event.currentTarget.contains(event.relatedTarget))
                ) {
                  setOpenNestedLabel((current) =>
                    current === child.label ? null : current,
                  );
                }
              }}
            >
              {!child.href ? (
                <button
                  type="button"
                  aria-expanded={nestedOpen}
                  onClick={() =>
                    setOpenNestedLabel((current) =>
                      current === child.label ? null : child.label,
                    )
                  }
                  className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-[14px] font-medium text-[#252525] transition-colors hover:bg-[#f0900b]/10 hover:text-[#f0900b]"
                >
                  {child.label}
                </button>
              ) : child.openInNewTab ||
              child.href.startsWith("http") ||
              child.href.endsWith(".pdf") ? (
                <a
                  href={child.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-[14px] font-medium transition-colors hover:bg-[#f0900b]/10 hover:text-[#f0900b] ${
                    pathname === child.href
                      ? "text-[#f0900b]"
                      : "text-[#252525]"
                  }`}
                >
                  {child.label}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ) : (
                <Link
                  href={child.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-[14px] font-medium transition-colors hover:bg-[#f0900b]/10 hover:text-[#f0900b] ${
                    pathname === child.href
                      ? "text-[#f0900b]"
                      : "text-[#252525]"
                  }`}
                >
                  {child.label}
                </Link>
              )}

              {child.children && (
                <>
                  <button
                    type="button"
                    aria-label={`Toggle ${child.label} submenu`}
                    aria-expanded={nestedOpen}
                    onClick={() => setOpenNestedLabel(child.label)}
                    className={`absolute right-4 top-1/2 z-10 -translate-y-1/2 cursor-pointer transition-colors group-hover/nested:text-[#f0900b] ${
                      pathname === child.href
                        ? "text-[#f0900b]"
                        : "text-[#252525]"
                    }`}
                  >
                    <ChevronRight size={16} />
                  </button>
                  <NestedDropdown
                    items={child.children}
                    closeMenu={closeMenu}
                    side={child.submenuSide}
                    open={nestedOpen}
                  />
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
