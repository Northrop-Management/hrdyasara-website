"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, Check, ChevronDown, Copy, Download } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const CALENDAR_NAME = "HrdyaSara Foundation Events";

function GoogleCalendarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
      <rect x="3" y="4" width="18" height="17" rx="3" fill="#4285F4" />
      <rect x="6.5" y="8.5" width="11" height="9" rx="1.5" fill="#FFFFFF" />
      <path d="M17.5 17.5H21V21L17.5 17.5Z" fill="#EA4335" />
      <rect x="3" y="4" width="18" height="3.2" rx="1.5" fill="#1967D2" />
      <path
        d="M9.7 14.9h4.6M12 10.6v4.3"
        stroke="#34A853"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AppleCalendarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
      <rect
        x="3"
        y="4"
        width="18"
        height="17"
        rx="3.5"
        fill="#FFFFFF"
        stroke="#E5D5CE"
        strokeWidth="1.2"
      />
      <path
        d="M3 7.5A3.5 3.5 0 0 1 6.5 4h11A3.5 3.5 0 0 1 21 7.5V9H3V7.5Z"
        fill="#D92339"
      />
      <text
        x="12"
        y="17.2"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill="#241D1D"
        fontFamily="system-ui, sans-serif"
      >
        31
      </text>
    </svg>
  );
}

function OutlookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
      <rect x="8" y="4" width="13" height="16" rx="2.5" fill="#28A8EA" />
      <rect x="3" y="6.5" width="11" height="11" rx="2.2" fill="#0364B8" />
      <circle
        cx="8.5"
        cy="12"
        r="2.8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function SubscribeCalendarMenu() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const origin =
    open && typeof window !== "undefined" && window.location.origin
      ? window.location.origin
      : siteConfig.url;
  const httpsFeed = `${origin}/api/events/ics`;
  const webcalFeed = httpsFeed.replace(/^https?:\/\//i, "webcal://");

  const providers = [
    {
      id: "google",
      label: "Google Calendar",
      href: `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcalFeed)}`,
      external: true,
      Icon: GoogleCalendarIcon,
    },
    {
      id: "ical",
      label: "iCalendar",
      href: webcalFeed,
      external: false,
      Icon: AppleCalendarIcon,
    },
    {
      id: "outlook365",
      label: "Outlook 365",
      href: `https://outlook.office.com/calendar/0/addfromweb?url=${encodeURIComponent(httpsFeed)}&name=${encodeURIComponent(CALENDAR_NAME)}`,
      external: true,
      Icon: OutlookIcon,
    },
    {
      id: "outlook-live",
      label: "Outlook Live",
      href: `https://outlook.live.com/calendar/0/addfromweb?url=${encodeURIComponent(httpsFeed)}&name=${encodeURIComponent(CALENDAR_NAME)}`,
      external: true,
      Icon: OutlookIcon,
    },
  ] as const;

  async function handleCopyFeed() {
    try {
      await navigator.clipboard.writeText(httpsFeed);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition sm:px-5 ${
          open
            ? "border-[#C91F36] bg-[#C91F36] text-white shadow-[0_8px_20px_rgba(201,31,54,0.22)]"
            : "border-[#E5424E] bg-white text-[#CC2035] hover:bg-[#FFF0F0]"
        }`}
      >
        <Bell size={17} aria-hidden="true" />
        <span>Subscribe to Calendar</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Subscribe to calendar options"
          className="absolute left-0 z-40 mt-2 w-[216px] rounded-2xl border border-[#F0DDD3] bg-white p-1.5 shadow-[0_14px_34px_rgba(125,16,26,0.12)] sm:left-auto sm:right-0"
        >
          {providers.map(({ id, label, href, external, Icon }) => (
            <a
              key={id}
              role="menuitem"
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#241D1D] transition hover:bg-[#FFF4F2] hover:text-[#B7182D]"
            >
              <Icon />
              <span>{label}</span>
            </a>
          ))}

          <a
            role="menuitem"
            href="/api/events/ics?download=1"
            download="hrdyasara-events.ics"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#241D1D] transition hover:bg-[#FFF4F2] hover:text-[#B7182D]"
          >
            <Download
              size={15}
              aria-hidden="true"
              className="shrink-0 text-[#C91F36]"
            />
            <span>Export .ics file</span>
          </a>

          <button
            type="button"
            role="menuitem"
            onClick={() => void handleCopyFeed()}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium text-[#241D1D] transition hover:bg-[#FFF4F2] hover:text-[#B7182D]"
          >
            {copied ? (
              <Check
                size={15}
                aria-hidden="true"
                className="shrink-0 text-[#15803D]"
              />
            ) : (
              <Copy
                size={15}
                aria-hidden="true"
                className="shrink-0 text-[#C91F36]"
              />
            )}
            <span>{copied ? "Copied!" : "Copy iCal URL"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
