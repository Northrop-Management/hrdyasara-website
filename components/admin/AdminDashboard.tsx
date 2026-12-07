"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import {
  CalendarCheck2,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  LogOut,
  MapPin,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  EVENT_CATEGORIES,
  type CalendarEvent,
  type EventCategory,
} from "@/types/event";
import AdminSignIn from "./AdminSignIn";

type AdminProfile = {
  email: string;
  name: string;
  role: string;
};

type TimeFilter = "all" | "upcoming" | "past";

const emptyForm = {
  title: "",
  date: "",
  startTime: "",
  endTime: "",
  location: "",
  category: "celebration" as EventCategory,
  description: "",
};

function formatTableDate(dateKey: string): { primary: string; year: string } {
  const [y, m, d] = dateKey.split("-").map(Number);
  if (!y || !m || !d) return { primary: dateKey, year: "" };
  const dateObj = new Date(y, m - 1, d);
  return {
    primary: new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
    }).format(dateObj),
    year: String(y),
  };
}

function subscribeToToday(onStoreChange: () => void) {
  const interval = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(interval);
}

function getTodayStrSnapshot(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function getServerTodayStrSnapshot(): string {
  return "";
}

function getInitials(name: string, email: string): string {
  const source = name.trim() || email.trim();
  const parts = source.split(/[\s@._-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export default function AdminDashboard() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const todayStr = useSyncExternalStore(
    subscribeToToday,
    getTodayStrSnapshot,
    getServerTodayStrSnapshot,
  );

  const loadEvents = useCallback(async () => {
    setLoadingEvents(true);
    try {
      const response = await fetch("/api/events", { cache: "no-store" });
      const data = (await response.json()) as {
        ok?: boolean;
        events?: CalendarEvent[];
        error?: string;
      };
      if (data.ok && Array.isArray(data.events)) {
        setEvents(data.events);
      } else if (data.error) {
        setErrorMessage(data.error);
      }
    } catch {
      setErrorMessage("Could not load events from server.");
    } finally {
      setLoadingEvents(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function checkSession() {
      try {
        const res = await fetch("/api/admin/session", { cache: "no-store" });
        const data = (await res.json()) as {
          authenticated?: boolean;
          admin?: AdminProfile;
        };
        if (active && data.authenticated && data.admin) {
          setAdmin(data.admin);
          void loadEvents();
        }
      } catch {
        // leave unauthenticated
      } finally {
        if (active) setCheckingSession(false);
      }
    }
    void checkSession();
    return () => {
      active = false;
    };
  }, [loadEvents]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const counts = useMemo(() => {
    const upcoming = todayStr
      ? events.filter((e) => e.date >= todayStr).length
      : 0;
    const past = todayStr ? events.filter((e) => e.date < todayStr).length : 0;
    return { all: events.length, upcoming, past };
  }, [events, todayStr]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((item) => {
      if (timeFilter === "upcoming" && todayStr && item.date < todayStr) {
        return false;
      }
      if (timeFilter === "past" && todayStr && item.date >= todayStr) {
        return false;
      }
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.location ?? "").toLowerCase().includes(q) ||
        item.date.includes(q)
      );
    });
  }, [events, timeFilter, categoryFilter, searchQuery, todayStr]);

  function openCreateDrawer() {
    setEditingId(null);
    setFormState({
      ...emptyForm,
      date: todayStr || "",
    });
    setErrorMessage("");
    setDrawerOpen(true);
  }

  function openEditDrawer(item: CalendarEvent) {
    setEditingId(item.id);
    setConfirmDeleteId(null);
    setFormState({
      title: item.title,
      date: item.date,
      startTime: item.startTime ?? "",
      endTime: item.endTime ?? "",
      location: item.location ?? "",
      category: item.category,
      description: item.description,
    });
    setErrorMessage("");
    setDrawerOpen(true);
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loggingIn) return;
    setLoggingIn(true);
    setLoginError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail.trim(),
          password: loginPassword,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        admin?: AdminProfile;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.admin) {
        setLoginError(data.error ?? "Invalid credentials.");
        return;
      }

      setAdmin(data.admin);
      setLoginPassword("");
      void loadEvents();
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAdmin(null);
    setEvents([]);
    setEditingId(null);
    setDrawerOpen(false);
    setConfirmDeleteId(null);
    setFormState(emptyForm);
    setToast("");
    setErrorMessage("");
  }

  async function handleSaveEvent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setErrorMessage("");
    setToast("");

    const endpoint = editingId ? `/api/events/${editingId}` : "/api/events";
    const method = editingId ? "PATCH" : "POST";

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formState.title,
          date: formState.date,
          startTime: formState.startTime || null,
          endTime: formState.endTime || null,
          location: formState.location || null,
          category: formState.category,
          description: formState.description,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        event?: CalendarEvent;
        error?: string;
      };

      if (res.status === 401) {
        setAdmin(null);
        setDrawerOpen(false);
        setLoginError("Session expired. Please sign in again.");
        return;
      }
      if (!res.ok || !data.ok) {
        setErrorMessage(data.error ?? "Could not save event.");
        return;
      }

      setDrawerOpen(false);
      setEditingId(null);
      setFormState(emptyForm);
      setToast(
        editingId
          ? "Event updated successfully."
          : "New event published to calendar.",
      );
      await loadEvents();
    } catch {
      setErrorMessage("Network error while saving event.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setErrorMessage("");
    setToast("");
    try {
      const res = await fetch(`/api/events/${id}`, { method: "DELETE" });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (res.status === 401) {
        setAdmin(null);
        setLoginError("Session expired. Please sign in again.");
        return;
      }
      if (!res.ok || !data.ok) {
        setErrorMessage(data.error ?? "Unable to delete event.");
        return;
      }
      setConfirmDeleteId(null);
      setToast("Event deleted from calendar.");
      await loadEvents();
    } catch {
      setErrorMessage("Network error while deleting event.");
    }
  }

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top_left,#FFF1E3_0%,#FFF9F5_50%,#FCECE8_100%)]">
        <div className="flex items-center gap-3 text-sm font-medium text-[#6E625C]">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#C71931]" />
          Loading…
        </div>
      </div>
    );
  }

  if (!admin) {
    return (
      <AdminSignIn
        email={loginEmail}
        password={loginPassword}
        error={loginError}
        loading={loggingIn}
        onEmailChange={setLoginEmail}
        onPasswordChange={setLoginPassword}
        onSubmit={handleLogin}
      />
    );
  }

  /* ── AUTHENTICATED: HRDYASARA-THEMED ADMIN PORTAL ── */
  const initials = getInitials(admin.name, admin.email);

  return (
    <div className="relative flex min-h-screen bg-[radial-gradient(ellipse_at_top_right,#FFF1E3_0%,#FFF9F5_48%,#FCEFE9_100%)] text-[#1F1C1B]">
      {/* Subtle ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -right-24 -top-24 z-0 h-80 w-80 rounded-full bg-[#F0900B]/[0.09] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-24 right-[18%] z-0 h-72 w-72 rounded-full bg-[#D23C4D]/[0.07] blur-[100px]"
      />

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#2B0C10]/45 backdrop-blur-[1px] lg:hidden"
        />
      )}

      {/* Collapsible Left Admin Sidebar (Clean HrdyaSara Crimson Red) */}
      <aside
        aria-label="Admin sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-[264px] shrink-0 flex-col overflow-hidden bg-gradient-to-b from-[#D22B42] via-[#C12036] to-[#A3162A] text-white shadow-[4px_0_28px_rgba(163,22,42,0.18)] transition-[width,transform] duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } ${sidebarCollapsed ? "lg:w-[80px]" : "lg:w-[264px]"}`}
      >
        {/* Subtle decorative ring & botanical leaf inside sidebar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full border-[18px] border-white/[0.07]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          fill="none"
          className="pointer-events-none absolute bottom-24 right-3 h-16 w-16 -rotate-12 text-[#FFD49E]/[0.14]"
        >
          <path
            d="M10 50C12 28 28 11 54 10C52 35 36 52 10 50Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 52C22 39 33 29 48 18M27 37l-1.5-11.5M34 32l11.5 1.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Brand Header */}
        <div
          className={`relative z-10 flex h-[88px] items-center border-b border-white/15 ${
            sidebarCollapsed
              ? "justify-between px-4 lg:justify-center lg:px-3"
              : "justify-between gap-2 px-4"
          }`}
        >
          <Link
            href="/admin"
            title="HrdyaSara Foundation Admin"
            className={`inline-flex items-center rounded-2xl bg-white shadow-sm transition hover:brightness-95 ${
              sidebarCollapsed
                ? "px-3 py-2 lg:h-11 lg:w-11 lg:justify-center lg:p-0"
                : "w-full justify-center px-3.5 py-3"
            }`}
          >
            <Image
              src="/shared/logo/hrdyasara-logo-compact.webp"
              alt="HrdyaSara Foundation"
              width={1086}
              height={126}
              loading="eager"
              className={`h-auto w-[198px] max-w-full object-contain ${
                sidebarCollapsed ? "lg:hidden" : ""
              }`}
            />
            {sidebarCollapsed && (
              <span
                aria-hidden="true"
                className="hidden font-serif text-base font-bold tracking-tight lg:inline-flex"
              >
                <span className="text-[#C91F36]">H</span>
                <span className="text-[#F0900B]">S</span>
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 hover:bg-white/15 hover:text-white lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Admin navigation"
          className="relative z-10 flex-1 space-y-6 overflow-y-auto px-3 py-5"
        >
          <div>
            <p
              className={`px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFE0B5]/70 ${
                sidebarCollapsed ? "lg:hidden" : ""
              }`}
            >
              Manage
            </p>
            <div
              className={
                sidebarCollapsed ? "mt-2 space-y-1 lg:mt-0" : "mt-2 space-y-1"
              }
            >
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                title={`Calendar Events (${counts.all})`}
                aria-label={`Calendar Events (${counts.all})`}
                className={`relative flex w-full items-center gap-3 rounded-xl bg-white/15 px-3 py-2.5 text-sm font-semibold text-white shadow-xs backdrop-blur-xs transition hover:bg-white/20 ${
                  sidebarCollapsed ? "lg:justify-center lg:px-0" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[#FFD08A]"
                />
                <CalendarDays
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-[#FFD08A]"
                />
                <span
                  className={sidebarCollapsed ? "truncate lg:hidden" : "truncate"}
                >
                  Calendar Events
                </span>
                <span
                  className={`ml-auto rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold text-white ${
                    sidebarCollapsed ? "lg:hidden" : ""
                  }`}
                >
                  {counts.all}
                </span>
              </button>
            </div>
          </div>

          <div
            className={
              sidebarCollapsed ? "lg:border-t lg:border-white/15 lg:pt-4" : ""
            }
          >
            <p
              className={`px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFE0B5]/70 ${
                sidebarCollapsed ? "lg:hidden" : ""
              }`}
            >
              Public Site
            </p>
            <div
              className={
                sidebarCollapsed ? "mt-2 space-y-1 lg:mt-0" : "mt-2 space-y-1"
              }
            >
              <Link
                href="/events"
                target="_blank"
                rel="noopener noreferrer"
                title="Live Calendar"
                aria-label="Live Calendar"
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#FFF1E6]/85 transition hover:bg-white/12 hover:text-white ${
                  sidebarCollapsed ? "lg:justify-center lg:px-0 lg:py-2.5" : ""
                }`}
              >
                <span className="inline-flex items-center gap-3">
                  <CalendarDays
                    size={16}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span className={sidebarCollapsed ? "lg:hidden" : ""}>
                    Live Calendar
                  </span>
                </span>
                <ExternalLink
                  size={13}
                  aria-hidden="true"
                  className={`opacity-70 ${sidebarCollapsed ? "lg:hidden" : ""}`}
                />
              </Link>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                title="Main Website"
                aria-label="Main Website"
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#FFF1E6]/85 transition hover:bg-white/12 hover:text-white ${
                  sidebarCollapsed ? "lg:justify-center lg:px-0 lg:py-2.5" : ""
                }`}
              >
                <span className="inline-flex items-center gap-3">
                  <Globe size={16} aria-hidden="true" className="shrink-0" />
                  <span className={sidebarCollapsed ? "lg:hidden" : ""}>
                    Main Website
                  </span>
                </span>
                <ExternalLink
                  size={13}
                  aria-hidden="true"
                  className={`opacity-70 ${sidebarCollapsed ? "lg:hidden" : ""}`}
                />
              </Link>
            </div>
          </div>
        </nav>

        {/* Signed-in Admin Footer */}
        <div
          className={`relative z-10 border-t border-white/15 bg-black/10 ${
            sidebarCollapsed
              ? "p-4 lg:flex lg:flex-col lg:items-center lg:px-3"
              : "p-4"
          }`}
        >
          <div
            title={`${admin.name} (${admin.email})`}
            className={`flex items-center gap-3 ${
              sidebarCollapsed ? "lg:justify-center" : ""
            }`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/20 text-xs font-bold text-white ring-1 ring-white/25">
              {initials}
            </span>
            <div
              className={`min-w-0 flex-1 ${sidebarCollapsed ? "lg:hidden" : ""}`}
            >
              <p className="truncate text-xs font-semibold text-white">
                {admin.name}
              </p>
              <p className="truncate text-[11px] text-[#FFE6D4]/75">
                {admin.email}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out"
            className={`mt-3 flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20 ${
              sidebarCollapsed ? "w-full lg:h-9 lg:w-9 lg:p-0" : "w-full"
            }`}
          >
            <LogOut size={14} aria-hidden="true" className="shrink-0" />
            <span className={sidebarCollapsed ? "lg:hidden" : ""}>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Workspace Column */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        {/* Top Workspace Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#F2DDD0] bg-white/85 px-4 shadow-[0_2px_12px_rgba(115,38,34,0.04)] backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ECD8CB] bg-white text-[#5A3A34] transition hover:border-[#D23C4D]/40 hover:bg-[#FFF5EE] hover:text-[#A70F24] lg:hidden"
            >
              <Menu size={18} />
            </button>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              aria-label={
                sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
              }
              aria-expanded={!sidebarCollapsed}
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-[#ECD8CB] bg-white text-[#5A3A34] transition hover:border-[#D23C4D]/40 hover:bg-[#FFF5EE] hover:text-[#A70F24] lg:flex"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen size={18} />
              ) : (
                <PanelLeftClose size={18} />
              )}
            </button>
            <div className="flex items-center gap-2.5">
              <h1 className="font-serif text-xl font-bold leading-tight text-[#7D101A] sm:text-2xl">
                Calendar Events
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={openCreateDrawer}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#D92339] to-[#B7182D] px-4 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(201,31,54,0.24)] transition hover:-translate-y-0.5 hover:brightness-105 sm:px-5 sm:text-sm"
          >
            <Plus size={16} aria-hidden="true" />
            New Event
          </button>
        </header>

        {/* Main Workspace Canvas */}
        <div className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-6 sm:px-7 lg:py-8">
          {/* Interactive Summary Cards */}
          <div className="mb-6 grid grid-cols-3 gap-3 sm:gap-4">
            {(
              [
                {
                  id: "all",
                  label: "Total Events",
                  count: counts.all,
                  Icon: CalendarDays,
                  iconBg: "bg-[#FFF0E5] text-[#C74A24]",
                },
                {
                  id: "upcoming",
                  label: "Upcoming",
                  count: counts.upcoming,
                  Icon: CalendarClock,
                  iconBg: "bg-[#FDECEF] text-[#B8152B]",
                },
                {
                  id: "past",
                  label: "Completed",
                  count: counts.past,
                  Icon: CalendarCheck2,
                  iconBg: "bg-[#F5EFEA] text-[#7A5E54]",
                },
              ] as const
            ).map(({ id, label, count, Icon, iconBg }) => {
              const active = timeFilter === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTimeFilter(id)}
                  className={`group flex items-center gap-3 rounded-[20px] border bg-white/95 p-3.5 text-left transition-all duration-200 sm:gap-4 sm:p-4.5 ${
                    active
                      ? "border-[#D23C4D]/55 shadow-[0_10px_24px_rgba(184,21,43,0.1)] ring-2 ring-[#D23C4D]/12"
                      : "border-[#F2DDD0] shadow-[0_4px_14px_rgba(115,38,34,0.04)] hover:-translate-y-0.5 hover:border-[#E6B8A2]"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11 ${iconBg}`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-[#7A6860] sm:text-xs">
                      {label}
                    </p>
                    <p className="mt-0.5 font-serif text-xl font-bold leading-none text-[#252020] sm:text-2xl">
                      {count}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Status Notifications */}
          {toast && (
            <div
              role="status"
              className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3 text-xs font-medium text-[#166534] shadow-xs"
            >
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} aria-hidden="true" />
                {toast}
              </span>
              <button
                type="button"
                onClick={() => setToast("")}
                aria-label="Dismiss notice"
                className="text-[#166534]/70 hover:text-[#166534]"
              >
                <X size={15} />
              </button>
            </div>
          )}
          {errorMessage && !drawerOpen && (
            <div
              role="alert"
              className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-[#F3C5CA] bg-[#FFF2F3] px-4 py-3 text-xs font-medium text-[#A70F24] shadow-xs"
            >
              <span>{errorMessage}</span>
              <button
                type="button"
                onClick={() => setErrorMessage("")}
                aria-label="Dismiss error"
                className="text-[#A70F24]/70 hover:text-[#A70F24]"
              >
                <X size={15} />
              </button>
            </div>
          )}

          {/* Filter & Search Toolbar */}
          <div className="flex flex-col justify-between gap-3 rounded-[20px] border border-[#F2DDD0] bg-white/90 p-3 shadow-[0_6px_20px_rgba(115,38,34,0.05)] backdrop-blur-sm sm:flex-row sm:items-center sm:px-4">
            <div
              role="tablist"
              aria-label="Filter events by time"
              className="inline-flex w-fit rounded-xl border border-[#F2E2D7] bg-[#FFF8F3] p-1"
            >
              {(
                [
                  { id: "all", label: "All", count: counts.all },
                  { id: "upcoming", label: "Upcoming", count: counts.upcoming },
                  { id: "past", label: "Past", count: counts.past },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={timeFilter === tab.id}
                  onClick={() => setTimeFilter(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    timeFilter === tab.id
                      ? "bg-gradient-to-r from-[#D92339] to-[#B7182D] text-white shadow-xs"
                      : "text-[#6A5A52] hover:text-[#B7182D]"
                  }`}
                >
                  {tab.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      timeFilter === tab.id
                        ? "bg-white/20 text-white"
                        : "bg-[#F4E4D8] text-[#7D665C]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
                className="h-10 rounded-xl border border-[#E9D7CB] bg-[#FFFDFA] px-3 text-xs font-medium text-[#3A322E] outline-none transition focus:border-[#C71931] focus:bg-white focus:ring-4 focus:ring-[#D23C4D]/12"
              >
                <option value="all">All categories</option>
                {EVENT_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>

              <label className="flex h-10 items-center gap-2 rounded-xl border border-[#E9D7CB] bg-[#FFFDFA] px-3 text-xs transition focus-within:border-[#C71931] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#D23C4D]/12">
                <Search
                  size={14}
                  aria-hidden="true"
                  className="text-[#9B8D86]"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search events…"
                  aria-label="Search events"
                  className="w-40 bg-transparent text-xs text-[#1F1C1B] outline-none placeholder:text-[#A39892] sm:w-52"
                />
              </label>
            </div>
          </div>

          {/* Structured Events Table */}
          <div className="mt-5 overflow-hidden rounded-[22px] border border-[#F2DDD0] bg-white/95 shadow-[0_10px_30px_rgba(115,38,34,0.06)]">
            {loadingEvents ? (
              <div className="flex items-center justify-center gap-2.5 py-16 text-sm text-[#7A6E68]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#C71931]" />
                Loading events…
              </div>
            ) : filteredEvents.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E5] text-[#B8152B]">
                  <CalendarDays size={24} aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-serif text-lg font-bold text-[#252020]">
                  {searchQuery ||
                  categoryFilter !== "all" ||
                  timeFilter !== "all"
                    ? "No matching events"
                    : "No events scheduled yet"}
                </h2>
                <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-[#7A6E68]">
                  {searchQuery ||
                  categoryFilter !== "all" ||
                  timeFilter !== "all"
                    ? "Try clearing or adjusting your active filters."
                    : "Add your first event to display it on the public calendar."}
                </p>
                {!searchQuery &&
                  categoryFilter === "all" &&
                  timeFilter === "all" && (
                    <button
                      type="button"
                      onClick={openCreateDrawer}
                      className="mt-5 inline-flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D92339] to-[#B7182D] px-5 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(201,31,54,0.22)] transition hover:brightness-105"
                    >
                      <Plus size={15} aria-hidden="true" />
                      New Event
                    </button>
                  )}
              </div>
            ) : (
              <>
                <div className="hidden grid-cols-[124px_minmax(0,1.4fr)_minmax(0,1fr)_136px_112px] items-center gap-4 border-b border-[#F2E2D7] bg-[#FFF8F2] px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#9A5342] md:grid">
                  <span>Date</span>
                  <span>Event</span>
                  <span>Time &amp; Venue</span>
                  <span>Category</span>
                  <span className="text-right">Actions</span>
                </div>

                <ul className="divide-y divide-[#F6EAE1]">
                  {filteredEvents.map((item) => {
                    const d = formatTableDate(item.date);
                    const categoryLabel =
                      EVENT_CATEGORIES.find((c) => c.id === item.category)
                        ?.label ?? item.category;
                    const isPast = Boolean(todayStr && item.date < todayStr);

                    return (
                      <li
                        key={item.id}
                        className="grid grid-cols-1 items-center gap-3 px-5 py-4 transition-colors hover:bg-[#FFFBF7] md:grid-cols-[124px_minmax(0,1.4fr)_minmax(0,1fr)_136px_112px] md:gap-4"
                      >
                        {/* Date Badge */}
                        <div className="flex items-center gap-2 md:block">
                          <div className="inline-flex items-baseline gap-1.5 rounded-xl border border-[#F2DDD0] bg-[#FFF8F2] px-3 py-1.5 md:flex md:w-[92px] md:flex-col md:items-center md:gap-0 md:px-2 md:py-2">
                            <span className="text-xs font-bold text-[#8D111C] sm:text-[13px]">
                              {d.primary}
                            </span>
                            <span className="text-[11px] font-medium text-[#8A756B]">
                              {d.year}
                            </span>
                          </div>
                        </div>

                        {/* Event Title + Description */}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-semibold text-[#252020]">
                              {item.title}
                            </p>
                            {isPast && (
                              <span className="rounded-full bg-[#F4ECE7] px-2 py-0.5 text-[10px] font-semibold text-[#7D6C64]">
                                Past
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="mt-0.5 line-clamp-1 text-xs text-[#6E6059]">
                              {item.description}
                            </p>
                          )}
                        </div>

                        {/* Time & Location */}
                        <div className="space-y-1 text-xs text-[#5E534D]">
                          {item.startTime ? (
                            <p className="flex items-center gap-1.5">
                              <Clock
                                size={13}
                                aria-hidden="true"
                                className="shrink-0 text-[#D77A3B]"
                              />
                              <span>
                                {item.startTime}
                                {item.endTime ? ` – ${item.endTime}` : ""}
                              </span>
                            </p>
                          ) : (
                            <p className="text-[#9B8B83]">All day</p>
                          )}
                          {item.location && (
                            <p className="flex items-center gap-1.5">
                              <MapPin
                                size={13}
                                aria-hidden="true"
                                className="shrink-0 text-[#D77A3B]"
                              />
                              <span className="truncate">{item.location}</span>
                            </p>
                          )}
                        </div>

                        {/* Category */}
                        <div>
                          <span className="inline-flex items-center rounded-full border border-[#F2D5C5] bg-[#FFF4EC] px-3 py-1 text-[11px] font-semibold text-[#9C2B27]">
                            {categoryLabel}
                          </span>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-start gap-1.5 md:justify-end">
                          {confirmDeleteId === item.id ? (
                            <>
                              <button
                                type="button"
                                onClick={() => void handleDelete(item.id)}
                                className="rounded-full bg-[#B8152B] px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-[#931022]"
                              >
                                Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-full border border-[#E5D7CE] bg-white px-2.5 py-1 text-[11px] font-medium text-[#5E534D] transition hover:bg-[#FFF8F3]"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => openEditDrawer(item)}
                                aria-label={`Edit ${item.title}`}
                                className="flex h-8 w-8 items-center justify-center rounded-xl border border-transparent text-[#6A5A52] transition hover:border-[#ECD8CB] hover:bg-[#FFF5EE] hover:text-[#8D111C]"
                              >
                                <Pencil size={15} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(item.id)}
                                aria-label={`Delete ${item.title}`}
                                className="flex h-8 w-8 items-center justify-center rounded-xl border border-transparent text-[#8B6F6A] transition hover:border-[#F3C5CA] hover:bg-[#FFF2F3] hover:text-[#B8152B]"
                              >
                                <Trash2 size={15} />
                              </button>
                            </>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Right Slide-Over Event Editor Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-[#2B0C10]/45 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDrawerOpen(false);
          }}
        >
          <form
            onSubmit={handleSaveEvent}
            className="flex h-full w-full max-w-[460px] flex-col bg-[#FFFDFB] shadow-2xl"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-[#C91F36] via-[#D5293F] to-[#B7182D] px-6 py-4.5 text-white">
              <div>
                <h2
                  id="event-drawer-title"
                  className="font-serif text-xl font-bold text-white"
                >
                  {editingId ? "Edit Event" : "New Calendar Event"}
                </h2>
                <p className="mt-0.5 text-xs text-[#FFF1E6]/85">
                  Updates publish directly to the live calendar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close panel"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <div>
                <label
                  htmlFor="event-title"
                  className="mb-1.5 block text-xs font-semibold text-[#3B312C]"
                >
                  Event title *
                </label>
                <input
                  id="event-title"
                  type="text"
                  required
                  maxLength={160}
                  value={formState.title}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, title: e.target.value }))
                  }
                  placeholder="e.g., HrdyaSara Annual Day Celebration"
                  className="h-11 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 text-sm text-[#1F1C1B] outline-none transition placeholder:text-[#A39892] focus:border-[#C71931] focus:ring-4 focus:ring-[#D23C4D]/12"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="event-date"
                    className="mb-1.5 block text-xs font-semibold text-[#3B312C]"
                  >
                    Date *
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    required
                    value={formState.date}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, date: e.target.value }))
                    }
                    className="h-11 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 text-sm text-[#1F1C1B] outline-none transition focus:border-[#C71931] focus:ring-4 focus:ring-[#D23C4D]/12"
                  />
                </div>

                <div>
                  <label
                    htmlFor="event-category"
                    className="mb-1.5 block text-xs font-semibold text-[#3B312C]"
                  >
                    Category
                  </label>
                  <select
                    id="event-category"
                    value={formState.category}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        category: e.target.value as EventCategory,
                      }))
                    }
                    className="h-11 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 text-sm text-[#1F1C1B] outline-none transition focus:border-[#C71931] focus:ring-4 focus:ring-[#D23C4D]/12"
                  >
                    {EVENT_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="event-start"
                    className="mb-1.5 block text-xs font-semibold text-[#3B312C]"
                  >
                    Start time
                  </label>
                  <input
                    id="event-start"
                    type="time"
                    value={formState.startTime}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, startTime: e.target.value }))
                    }
                    className="h-11 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 text-sm text-[#1F1C1B] outline-none transition focus:border-[#C71931] focus:ring-4 focus:ring-[#D23C4D]/12"
                  />
                </div>

                <div>
                  <label
                    htmlFor="event-end"
                    className="mb-1.5 block text-xs font-semibold text-[#3B312C]"
                  >
                    End time
                  </label>
                  <input
                    id="event-end"
                    type="time"
                    value={formState.endTime}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, endTime: e.target.value }))
                    }
                    className="h-11 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 text-sm text-[#1F1C1B] outline-none transition focus:border-[#C71931] focus:ring-4 focus:ring-[#D23C4D]/12"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="event-location"
                  className="mb-1.5 block text-xs font-semibold text-[#3B312C]"
                >
                  Location / Venue
                </label>
                <input
                  id="event-location"
                  type="text"
                  maxLength={200}
                  value={formState.location}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, location: e.target.value }))
                  }
                  placeholder="e.g., Gautam Nagar, New Delhi"
                  className="h-11 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 text-sm text-[#1F1C1B] outline-none transition placeholder:text-[#A39892] focus:border-[#C71931] focus:ring-4 focus:ring-[#D23C4D]/12"
                />
              </div>

              <div>
                <label
                  htmlFor="event-description"
                  className="mb-1.5 block text-xs font-semibold text-[#3B312C]"
                >
                  Description
                </label>
                <textarea
                  id="event-description"
                  rows={4}
                  maxLength={2000}
                  value={formState.description}
                  onChange={(e) =>
                    setFormState((s) => ({
                      ...s,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Add agenda details, highlights, or visitor instructions…"
                  className="w-full resize-y rounded-xl border border-[#E5D7CE] bg-white p-3.5 text-sm text-[#1F1C1B] outline-none transition placeholder:text-[#A39892] focus:border-[#C71931] focus:ring-4 focus:ring-[#D23C4D]/12"
                />
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#F3C5CA] bg-[#FFF2F3] px-3.5 py-2.5 text-xs font-medium text-[#A70F24]"
                >
                  {errorMessage}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-[#F2E2D7] bg-[#FFF8F3] px-6 py-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-full border border-[#E5D7CE] bg-white px-5 text-xs font-semibold text-[#5A4C45] transition hover:bg-[#FFF5EE]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#D92339] to-[#B7182D] px-6 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(201,31,54,0.24)] transition hover:brightness-105 disabled:opacity-60"
              >
                {saving
                  ? "Saving…"
                  : editingId
                    ? "Save changes"
                    : "Publish event"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
