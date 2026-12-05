"use client";

import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import {
  Bell,
  CalendarDays,
  CalendarRange,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  List,
  MapPin,
  Search,
} from "lucide-react";
import { EVENT_CATEGORIES, type CalendarEvent } from "@/types/event";

type EventView = "list" | "month" | "day";

const viewOptions: {
  id: EventView;
  label: string;
  Icon: typeof List;
}[] = [
  { id: "list", label: "List", Icon: List },
  { id: "month", label: "Month", Icon: CalendarRange },
  { id: "day", label: "Day", Icon: CalendarDays },
];

function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey: string): Date | null {
  const [y, m, d] = dateKey.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

function subscribeToToday(onStoreChange: () => void) {
  const interval = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(interval);
}

function getTodayKeySnapshot(): string {
  return toDateKey(new Date());
}

function getServerTodayKeySnapshot(): string {
  return "";
}

function formatReadableDate(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  if (!y || !m || !d) return dateKey;
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

function EventCard({ item }: { item: CalendarEvent }) {
  const categoryLabel =
    EVENT_CATEGORIES.find((c) => c.id === item.category)?.label ?? item.category;

  return (
    <article className="rounded-[18px] border border-[#F5E0D9] bg-white p-5 shadow-[0_6px_18px_rgba(125,57,38,0.06)]">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#FBE4E5] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#C72538]">
          {categoryLabel}
        </span>
        <span className="text-xs font-semibold text-[#675E5D]">
          {formatReadableDate(item.date)}
        </span>
      </div>
      <h3 className="mt-2 text-[19px] font-bold leading-snug text-[#211A1B]">
        {item.title}
      </h3>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#675E5D]">
        {item.startTime && (
          <span className="inline-flex items-center gap-1">
            <Clock size={14} aria-hidden="true" className="text-[#D02339]" />
            {item.startTime}
            {item.endTime ? ` – ${item.endTime}` : ""}
          </span>
        )}
        {item.location && (
          <span className="inline-flex items-center gap-1">
            <MapPin size={14} aria-hidden="true" className="text-[#D02339]" />
            {item.location}
          </span>
        )}
      </div>
      {item.description && (
        <p className="mt-2.5 text-sm leading-6 text-[#4D4544]">
          {item.description}
        </p>
      )}
    </article>
  );
}

function CalendarIllustration({
  compact = false,
}: {
  compact?: boolean;
}) {
  const backCard = compact
    ? "right-0 top-3 h-[62px] w-[54px] rotate-[7deg]"
    : "right-0 top-5 h-[132px] w-[112px] rotate-[7deg] sm:top-8 sm:h-[190px] sm:w-[160px]";
  const frontCard = compact
    ? "left-1 top-2 h-[64px] w-[54px] -rotate-[5deg]"
    : "left-1 top-4 h-[126px] w-[108px] -rotate-[5deg] sm:left-4 sm:top-6 sm:h-[185px] sm:w-[155px]";
  const gridSpacing = compact
    ? "gap-1 p-2 pt-5"
    : "gap-1.5 p-3 pt-7 sm:gap-2 sm:p-4 sm:pt-8";

  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto ${
        compact
          ? "h-[78px] w-[68px]"
          : "h-[155px] w-[120px] sm:h-[235px] sm:w-[220px]"
      }`}
    >
      <div
        className={`absolute rounded-xl bg-[#A91F34] shadow-[0_14px_24px_rgba(87,13,28,0.28)] ${backCard}`}
      />

      <div
        className={`absolute rounded-xl border border-[#F7D8CF] bg-[#FFF9F5] shadow-[0_12px_22px_rgba(87,13,28,0.20)] ${frontCard}`}
      >
        <div className="absolute inset-x-0 top-0 h-3 rounded-t-xl bg-[#FCE9E2] sm:h-5" />

        <span className="absolute -top-2 left-[28%] h-4 w-2.5 rounded-full border-[2px] border-white sm:-top-4 sm:h-8 sm:w-4 sm:border-[3px]" />
        <span className="absolute -top-2 right-[28%] h-4 w-2.5 rounded-full border-[2px] border-white sm:-top-4 sm:h-8 sm:w-4 sm:border-[3px]" />

        <div className={`grid grid-cols-4 ${gridSpacing}`}>
          {Array.from({ length: 12 }, (_, index) => (
            <span
              key={index}
              className={`flex aspect-square items-center justify-center rounded-[3px] ${
                index === 6
                  ? "bg-[#D23C4D] text-white"
                  : "bg-[#F9DFD6]"
              }`}
            >
              {index === 6 && (
                <Heart
                  size={compact ? 9 : 12}
                  fill="currentColor"
                />
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function EventsPage() {
  const [view, setView] = useState<EventView>("list");
  const [searchValue, setSearchValue] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [activeDate, setActiveDate] = useState<Date | null>(null);
  const todayKey = useSyncExternalStore(
    subscribeToToday,
    getTodayKeySnapshot,
    getServerTodayKeySnapshot,
  );
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);

  useEffect(() => {
    let active = true;
    async function fetchEvents() {
      try {
        const response = await fetch("/api/events", { cache: "no-store" });
        const data = (await response.json()) as {
          ok?: boolean;
          events?: CalendarEvent[];
        };
        if (active && data.ok && Array.isArray(data.events)) {
          setEvents(data.events);
        }
      } catch {
        // graceful empty state
      } finally {
        if (active) setLoadingEvents(false);
      }
    }
    void fetchEvents();
    return () => {
      active = false;
    };
  }, []);

  const filteredEvents = useMemo(() => {
    const query = submittedSearch.trim().toLowerCase();
    if (!query) return events;
    return events.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.location ?? "").toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query),
    );
  }, [events, submittedSearch]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const item of filteredEvents) {
      const existing = map.get(item.date) ?? [];
      existing.push(item);
      map.set(item.date, existing);
    }
    return map;
  }, [filteredEvents]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedSearch(searchValue.trim());
  };

  const moveDate = (amount: number) => {
    setActiveDate((currentDate) => {
      const nextDate = currentDate ? new Date(currentDate) : new Date();
      if (view === "day") {
        nextDate.setDate(nextDate.getDate() + amount);
      } else {
        nextDate.setMonth(nextDate.getMonth() + amount);
      }
      return nextDate;
    });
  };

  const selectView = (nextView: EventView) => {
    setView(nextView);
    setActiveDate((currentDate) => currentDate ?? new Date());
  };

  const resolvedDate = useMemo(
    () => activeDate ?? parseDateKey(todayKey),
    [activeDate, todayKey],
  );
  const selectedDateKey = resolvedDate ? toDateKey(resolvedDate) : "";
  const dayEvents = selectedDateKey
    ? (eventsByDate.get(selectedDateKey) ?? [])
    : [];

  const heading =
    view === "list"
      ? "Upcoming Events"
      : !resolvedDate
        ? "Calendar"
        : view === "month"
          ? new Intl.DateTimeFormat("en-US", {
              month: "long",
              year: "numeric",
            }).format(resolvedDate)
          : new Intl.DateTimeFormat("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            }).format(resolvedDate);

  return (
    <div className="bg-[#FFFCF9]">
      <section
        aria-labelledby="events-heading"
        className="relative overflow-hidden bg-gradient-to-br from-[#C91F36] via-[#D5293F] to-[#A91F34] text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-44 h-[420px] w-[420px] rounded-full border-[70px] border-white/[0.035]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-64 h-[560px] w-[900px] -rotate-12 rounded-full bg-[#B71E33]/50"
        />

        <div className="relative mx-auto grid min-h-[250px] max-w-[1280px] grid-cols-[minmax(0,1fr)_120px] items-center gap-2 px-5 pb-12 pt-9 sm:min-h-[300px] sm:grid-cols-[minmax(0,1fr)_260px] sm:gap-8 sm:px-8 sm:pb-16 sm:pt-12 lg:px-12">
          <div className="relative z-10">
            <p className="mb-2 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/90 sm:mb-3 sm:text-[13px]">
              <span className="h-px w-8 bg-white/80 sm:w-12" />
              Our Activities
              <span className="h-px w-8 bg-white/80 sm:w-12" />
            </p>
            <h1
              id="events-heading"
              className="font-serif text-[clamp(1.85rem,7vw,4.5rem)] leading-[1.02] tracking-tight"
            >
              Events
            </h1>
            <p className="mt-3 max-w-[560px] text-[13px] leading-5 text-white/90 sm:mt-4 sm:text-[17px] sm:leading-7">
              Explore our upcoming events, programs, and celebrations that
              bring our community together.
            </p>
          </div>

          <div className="relative z-10">
            <div className="absolute -right-1 top-1 h-9 w-9 rounded-full border border-white/20 sm:-right-5 sm:top-0 sm:h-20 sm:w-20" />
            <CalendarIllustration />
          </div>
        </div>

        <svg
          aria-hidden="true"
          className="absolute bottom-[-1px] left-0 h-[48px] w-full sm:h-[72px]"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40C170 78 205 105 410 72S700 24 865 55s245 35 365 4 160-30 210-22v63H0z"
            fill="#FFFCF9"
          />
        </svg>
      </section>

      <section
        aria-label="Events calendar"
        className="relative mx-auto max-w-[1280px] px-5 pb-10 pt-2 sm:px-8 sm:pb-14 lg:px-12"
      >
        <div className="rounded-[22px] border border-[#F5E0D9] bg-white/90 p-3 shadow-[0_12px_35px_rgba(125,57,38,0.10)] sm:rounded-[26px] sm:p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <form
              onSubmit={handleSearch}
              className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row"
            >
              <label className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-full border border-[#F7DDE0] bg-[#FFF7F7] px-4 text-[#D23C4D] shadow-inner sm:px-5">
                <Search size={19} aria-hidden="true" />
                <input
                  type="search"
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Search for events..."
                  aria-label="Search for events"
                  className="min-w-0 flex-1 bg-transparent text-[14px] text-[#29252A] outline-none placeholder:text-[#8D8586]"
                />
              </label>

              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D92339] to-[#B7182D] px-6 text-[14px] font-semibold text-white shadow-[0_6px_15px_rgba(191,31,53,0.22)] transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <CalendarDays size={18} />
                Find Events
              </button>
            </form>

            <div
              aria-hidden="true"
              className="hidden h-8 w-px bg-[#D9C6C1] md:block"
            />

            <div
              role="group"
              aria-label="Calendar view"
              className="grid grid-cols-3 rounded-full bg-[#FFF9F7] p-1 sm:flex"
            >
              {viewOptions.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={view === id}
                  onClick={() => selectView(id)}
                  className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-3 text-[13px] font-semibold transition sm:px-4 ${
                    view === id
                      ? "bg-[#FBE4E5] text-[#D02339]"
                      : "text-[#413A3A] hover:bg-[#FDF0ED]"
                  }`}
                >
                  <Icon size={17} />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-label="Previous period"
              onClick={() => moveDate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#4C4242] shadow-sm transition hover:bg-[#FCECE8]"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next period"
              onClick={() => moveDate(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#4C4242] shadow-sm transition hover:bg-[#FCECE8]"
            >
              <ChevronRight size={20} />
            </button>
            <button
              type="button"
              onClick={() => setActiveDate(new Date())}
              className="ml-1 rounded-full bg-[#FFF0EA] px-5 py-2.5 text-[13px] font-semibold text-[#C72538] transition hover:bg-[#FBE2DB]"
            >
              Today
            </button>

            <h2 className="ml-2 flex items-center gap-2 font-serif text-[22px] font-bold text-[#211A1B] sm:ml-3 sm:text-[27px]">
              {heading}
              <ChevronDown
                size={19}
                className="text-[#D02339]"
                aria-hidden="true"
              />
            </h2>
          </div>

          <a
            href="mailto:contact@hrdyasara.org?subject=Subscribe%20to%20HrdyaSara%20Events"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#E5424E] px-4 py-2 text-[13px] font-semibold text-[#CC2035] transition hover:bg-[#FFF0F0] sm:px-5"
          >
            <Bell size={18} />
            Subscribe to Calendar
          </a>
        </div>

        {view === "month" && resolvedDate ? (
          <div className="mt-6 overflow-hidden rounded-[22px] border border-[#F5E0D9] bg-white p-4 shadow-[0_10px_28px_rgba(125,57,38,0.08)] sm:mt-7 sm:p-6">
            {(() => {
              const current = resolvedDate;
              const year = current.getFullYear();
              const month = current.getMonth();
              const firstDayOfMonth = new Date(year, month, 1);
              const startWeekday = firstDayOfMonth.getDay();
              const daysInMonth = new Date(year, month + 1, 0).getDate();
              const prevMonthDays = new Date(year, month, 0).getDate();
              const totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7;

              const cells = Array.from({ length: totalCells }, (_, index) => {
                const dayOffset = index - startWeekday + 1;
                if (dayOffset <= 0) {
                  return {
                    date: new Date(year, month - 1, prevMonthDays + dayOffset),
                    inCurrentMonth: false,
                  };
                }
                if (dayOffset > daysInMonth) {
                  return {
                    date: new Date(year, month + 1, dayOffset - daysInMonth),
                    inCurrentMonth: false,
                  };
                }
                return {
                  date: new Date(year, month, dayOffset),
                  inCurrentMonth: true,
                };
              });

              return (
                <>
                  <div className="grid grid-cols-7 gap-1 border-b border-[#F3E2DC] pb-2 text-center text-[11px] font-bold uppercase tracking-wider text-[#9A5054] sm:gap-2 sm:text-xs">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                      (dayName) => (
                        <div key={dayName} className="py-1">
                          {dayName}
                        </div>
                      ),
                    )}
                  </div>
                  <div className="mt-2 grid grid-cols-7 gap-1 sm:gap-2">
                    {cells.map(({ date, inCurrentMonth }) => {
                      const key = toDateKey(date);
                      const cellEvents = eventsByDate.get(key) ?? [];
                      const isToday = key === todayKey;
                      const isSelected = activeDate && key === selectedDateKey;

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            setActiveDate(date);
                            setView("day");
                          }}
                          className={`flex min-h-[68px] flex-col items-start justify-between rounded-xl border p-1.5 text-left transition sm:min-h-[92px] sm:p-2.5 ${
                            isSelected
                              ? "border-[#D02339] bg-[#FFF0F0]"
                              : cellEvents.length > 0
                                ? "border-[#F1B6B9] bg-[#FFF5F4] hover:border-[#D02339]"
                                : inCurrentMonth
                                  ? "border-[#F5E7E2] bg-[#FFFCFA] hover:border-[#E5989B] hover:bg-[#FFF5F2]"
                                  : "border-transparent bg-[#FAF7F5] text-[#B6ACA9]"
                          }`}
                        >
                          <span
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold sm:h-7 sm:w-7 sm:text-sm ${
                              isToday
                                ? "bg-[#D23C4D] text-white"
                                : inCurrentMonth
                                  ? "text-[#292124]"
                                  : "text-[#B6ACA9]"
                            }`}
                          >
                            {date.getDate()}
                          </span>

                          {cellEvents.length > 0 ? (
                            <span className="mt-1 w-full truncate rounded-md bg-[#D23C4D] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                              {cellEvents.length === 1
                                ? cellEvents[0].title
                                : `${cellEvents.length} events`}
                            </span>
                          ) : (
                            inCurrentMonth && (
                              <span className="hidden text-[10px] text-[#8D7F7B] sm:block">
                                View day
                              </span>
                            )
                          )}
                        </button>
                      );
                    })}
                  </div>
                </>
              );
            })()}
          </div>
        ) : view === "day" && resolvedDate ? (
          <div className="mt-6 rounded-[22px] border border-[#F5E0D9] bg-white p-5 shadow-[0_10px_28px_rgba(125,57,38,0.08)] sm:mt-7 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F3E2DC] pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#D02339]">
                  Daily Event View
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#211A1B] sm:text-2xl">
                  {new Intl.DateTimeFormat("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  }).format(resolvedDate)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setView("month")}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#F2D5CC] bg-[#FFF8F5] px-4 text-xs font-semibold text-[#A91F34] transition hover:bg-[#FBE4E5]"
              >
                <CalendarRange size={15} />
                Back to Month View
              </button>
            </div>

            {dayEvents.length > 0 ? (
              <div className="mt-5 space-y-4">
                {dayEvents.map((item) => (
                  <EventCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="mt-5 flex min-h-[170px] flex-col items-center justify-center rounded-2xl bg-[#FFF8F6] px-5 py-8 text-center">
                <CalendarIllustration compact />
                <p className="mt-3 text-base font-bold text-[#292124]">
                  {submittedSearch
                    ? `No events matching “${submittedSearch}” on this day.`
                    : "No events scheduled for this day."}
                </p>
                <p className="mt-1 max-w-md text-xs leading-5 text-[#675E5D] sm:text-sm">
                  Use the arrows above to browse other dates or subscribe to our
                  calendar for upcoming community gatherings.
                </p>
              </div>
            )}
          </div>
        ) : loadingEvents ? (
          <div className="mt-6 rounded-[20px] bg-gradient-to-br from-[#FFF4EE] to-[#FFF8F6] px-5 py-12 text-center text-sm text-[#675E5D]">
            Loading events…
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {filteredEvents.map((item) => (
              <EventCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex min-h-[200px] flex-col items-center justify-center rounded-[20px] bg-gradient-to-br from-[#FFF4EE] to-[#FFF8F6] px-5 py-8 text-center sm:mt-7 sm:min-h-[200px] sm:rounded-[22px]"
          >
            <CalendarIllustration compact />
            <h3 className="mt-3 text-[18px] font-bold text-[#292124] sm:mt-4 sm:text-[20px]">
              {submittedSearch
                ? `No events found for “${submittedSearch}”.`
                : "There are no upcoming events."}
            </h3>
            <p className="mt-1 max-w-[580px] text-[13px] leading-5 text-[#675E5D] sm:text-[15px] sm:leading-6">
              {submittedSearch
                ? "Try another search or check back soon for new events and community activities."
                : "Check back soon for new events, programs, and community activities."}
            </p>
          </div>
        )}

        <nav
          aria-label="Event pagination"
          className="mt-5 flex items-center justify-between border-t border-[#E8DAD5] pt-4 text-[13px] sm:mt-6 sm:pt-5 sm:text-[15px]"
        >
          <button
            type="button"
            onClick={() => moveDate(-1)}
            className="inline-flex items-center gap-2 text-[#928A89] transition hover:text-[#5F5555]"
          >
            <ChevronLeft size={18} />
            Previous Events
          </button>
          <button
            type="button"
            onClick={() => moveDate(1)}
            className="inline-flex items-center gap-2 font-semibold text-[#D02339] transition hover:text-[#A91F34]"
          >
            Next Events
            <ChevronRight size={18} />
          </button>
        </nav>
      </section>
    </div>
  );
}
