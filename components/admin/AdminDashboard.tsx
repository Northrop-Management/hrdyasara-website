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
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  LockKeyhole,
  LogOut,
  Mail,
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
  const [showPassword, setShowPassword] = useState(false);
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
      <div className="flex min-h-screen items-center justify-center bg-[#FAF7F4]">
        <div className="flex items-center gap-3 text-sm text-[#6E625C]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#A70F24]" />
          Loading workspace…
        </div>
      </div>
    );
  }

  /* ── UNAUTHENTICATED: REFINED ADMIN SIGN-IN WORKSPACE ── */
  if (!admin) {
    return (
      <div className="grid min-h-screen bg-[#FAF7F4] lg:grid-cols-[420px_1fr]">
        {/* Brand Rail */}
        <aside className="hidden flex-col justify-between bg-[#1F1F23] p-10 text-white lg:flex">
          <div>
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-white px-3.5 py-2"
            >
              <Image
                src="/shared/logo/hrdyasara-foundation-heart-logo.webp"
                alt="HrdyaSara Foundation"
                width={150}
                height={44}
                loading="eager"
                className="h-7 w-auto object-contain"
              />
            </Link>

            <div className="mt-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F0900B]">
                Internal Console
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-snug text-white">
                HrdyaSara Foundation Administration
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/65">
                Centralized workspace for publishing foundation events and
                managing schedules across the live website.
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-5 text-xs text-white/45">
            HrdyaSara Foundation · New Delhi
          </div>
        </aside>

        {/* Sign-In Panel */}
        <div className="flex flex-col justify-between px-6 py-8 sm:px-12">
          <div className="flex items-center justify-between">
            <Link href="/" className="lg:hidden">
              <Image
                src="/shared/logo/hrdyasara-foundation-heart-logo.webp"
                alt="HrdyaSara Foundation"
                width={145}
                height={42}
                loading="eager"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <Link
              href="/"
              className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#6A5E58] transition hover:text-[#A70F24]"
            >
              <ArrowLeft aria-hidden="true" size={14} />
              Return to website
            </Link>
          </div>

          <div className="mx-auto w-full max-w-[380px] py-12">
            <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#1F1C1B]">
              Sign in
            </h1>
            <p className="mt-1.5 text-sm text-[#6E625C]">
              Enter your administrator credentials to continue.
            </p>

            <form onSubmit={handleLogin} className="mt-7 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1.5 block text-xs font-semibold text-[#3A322E]"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B8F89]"
                  />
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="username"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="admin@hrdyasarafoundation.org"
                    className="h-11 w-full rounded-lg border border-[#DDD3CC] bg-white pl-9 pr-3 text-sm text-[#1F1C1B] outline-none transition placeholder:text-[#A39892] focus:border-[#A70F24] focus:ring-2 focus:ring-[#A70F24]/12"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-xs font-semibold text-[#3A322E]"
                >
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B8F89]"
                  />
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-11 w-full rounded-lg border border-[#DDD3CC] bg-white pl-9 pr-10 text-sm text-[#1F1C1B] outline-none transition placeholder:text-[#A39892] focus:border-[#A70F24] focus:ring-2 focus:ring-[#A70F24]/12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#7B6E68] transition hover:bg-[#F5ECE6] hover:text-[#1F1C1B]"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {loginError && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#F3C5CA] bg-[#FFF2F3] px-3.5 py-2.5 text-xs font-medium text-[#A70F24]"
                >
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#A70F24] px-4 text-sm font-semibold text-white shadow-xs transition hover:bg-[#8E0C1E] disabled:opacity-60"
              >
                {loggingIn ? "Signing in…" : "Sign in"}
              </button>
            </form>
          </div>

          <div className="text-center text-xs text-[#9A8E88] lg:text-left">
            Protected administration area · Authorized staff only
          </div>
        </div>
      </div>
    );
  }

  /* ── AUTHENTICATED: PROFESSIONAL ADMIN CONSOLE WITH SIDEBAR & SLIDE-OVER ── */
  const initials = getInitials(admin.name, admin.email);

  return (
    <div className="flex min-h-screen bg-[#FAF7F4] text-[#1F1C1B]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[1px] lg:hidden"
        />
      )}

      {/* Collapsible Left Admin Sidebar */}
      <aside
        aria-label="Admin sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-[256px] shrink-0 flex-col bg-[#1F1F23] text-white transition-[width,transform] duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } ${sidebarCollapsed ? "lg:w-[76px]" : "lg:w-[256px]"}`}
      >
        {/* Brand Header */}
        <div
          className={`flex h-16 items-center border-b border-white/10 ${sidebarCollapsed
              ? "justify-between px-5 lg:justify-center lg:px-3"
              : "justify-between px-5"
            }`}
        >
          <Link
            href="/admin"
            title="HrdyaSara Foundation Admin"
            className={`inline-flex items-center rounded-lg bg-white transition ${sidebarCollapsed
                ? "px-2.5 py-1.5 lg:h-10 lg:w-10 lg:justify-center lg:p-0"
                : "px-2.5 py-1.5"
              }`}
          >
            <Image
              src="/shared/logo/hrdyasara-foundation-heart-logo.webp"
              alt="HrdyaSara Foundation"
              width={126}
              height={38}
              loading="eager"
              className={`h-6 w-auto object-contain ${sidebarCollapsed ? "lg:hidden" : ""
                }`}
            />
            {sidebarCollapsed && (
              <span
                aria-hidden="true"
                className="hidden font-serif text-base font-bold tracking-tight lg:inline-flex"
              >
                <span className="text-[#A70F24]">H</span>
                <span className="text-[#F0900B]">S</span>
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Admin navigation"
          className="flex-1 space-y-6 overflow-y-auto px-3 py-5"
        >
          <div>
            <p
              className={`px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40 ${sidebarCollapsed ? "lg:hidden" : ""
                }`}
            >
              Manage
            </p>
            <div className={sidebarCollapsed ? "mt-2 space-y-1 lg:mt-0" : "mt-2 space-y-1"}>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                title={`Calendar Events (${counts.all})`}
                aria-label={`Calendar Events (${counts.all})`}
                className={`relative flex w-full items-center gap-3 rounded-lg bg-white/10 px-3 py-2.5 text-sm font-medium text-white transition ${sidebarCollapsed ? "lg:justify-center lg:px-0" : ""
                  }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-1.5 left-0 w-[3px] rounded-r-full bg-[#F0900B]"
                />
                <CalendarDays
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-[#F0900B]"
                />
                <span className={sidebarCollapsed ? "truncate lg:hidden" : "truncate"}>
                  Calendar Events
                </span>
                <span
                  className={`ml-auto rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white/80 ${sidebarCollapsed ? "lg:hidden" : ""
                    }`}
                >
                  {counts.all}
                </span>
              </button>
            </div>
          </div>

          <div
            className={
              sidebarCollapsed ? "lg:border-t lg:border-white/10 lg:pt-4" : ""
            }
          >
            <p
              className={`px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40 ${sidebarCollapsed ? "lg:hidden" : ""
                }`}
            >
              Public Site
            </p>
            <div className={sidebarCollapsed ? "mt-2 space-y-1 lg:mt-0" : "mt-2 space-y-1"}>
              <Link
                href="/events"
                target="_blank"
                rel="noopener noreferrer"
                title="Live Calendar"
                aria-label="Live Calendar"
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm text-white/70 transition hover:bg-white/8 hover:text-white ${sidebarCollapsed ? "lg:justify-center lg:px-0 lg:py-2.5" : ""
                  }`}
              >
                <span className="inline-flex items-center gap-3">
                  <CalendarDays size={16} aria-hidden="true" className="shrink-0" />
                  <span className={sidebarCollapsed ? "lg:hidden" : ""}>
                    Live Calendar
                  </span>
                </span>
                <ExternalLink
                  size={13}
                  aria-hidden="true"
                  className={`opacity-60 ${sidebarCollapsed ? "lg:hidden" : ""}`}
                />
              </Link>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                title="Main Website"
                aria-label="Main Website"
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm text-white/70 transition hover:bg-white/8 hover:text-white ${sidebarCollapsed ? "lg:justify-center lg:px-0 lg:py-2.5" : ""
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
                  className={`opacity-60 ${sidebarCollapsed ? "lg:hidden" : ""}`}
                />
              </Link>
            </div>
          </div>
        </nav>

        {/* Signed-in Admin Footer */}
        <div
          className={`border-t border-white/10 ${sidebarCollapsed ? "p-4 lg:flex lg:flex-col lg:items-center lg:px-3" : "p-4"
            }`}
        >
          <div
            title={`${admin.name} (${admin.email})`}
            className={`flex items-center gap-3 ${sidebarCollapsed ? "lg:justify-center" : ""
              }`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#A70F24] text-xs font-bold text-white">
              {initials}
            </span>
            <div className={`min-w-0 flex-1 ${sidebarCollapsed ? "lg:hidden" : ""}`}>
              <p className="truncate text-xs font-semibold text-white">
                {admin.name}
              </p>
              <p className="truncate text-[11px] text-white/55">{admin.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out"
            className={`mt-3 flex items-center justify-center gap-2 rounded-lg border border-white/12 bg-white/5 px-3 py-2 text-xs font-medium text-white/80 transition hover:bg-white/12 hover:text-white ${sidebarCollapsed ? "w-full lg:h-9 lg:w-9 lg:p-0" : "w-full"
              }`}
          >
            <LogOut size={14} aria-hidden="true" className="shrink-0" />
            <span className={sidebarCollapsed ? "lg:hidden" : ""}>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Workspace Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Workspace Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#EAE0D8] bg-white px-4 sm:px-7">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DAD2] text-[#3A322E] transition hover:bg-[#FAF7F4] lg:hidden"
            >
              <Menu size={18} />
            </button>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!sidebarCollapsed}
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#E5DAD2] text-[#3A322E] transition hover:border-[#D5C6BC] hover:bg-[#FAF7F4] hover:text-[#A70F24] lg:flex"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen size={18} />
              ) : (
                <PanelLeftClose size={18} />
              )}
            </button>
            <div>
              <h1 className="font-serif text-xl font-semibold leading-tight text-[#1F1C1B] sm:text-2xl">
                Calendar Events
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={openCreateDrawer}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#A70F24] px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-[#8E0C1E] sm:text-sm"
          >
            <Plus size={16} aria-hidden="true" />
            New Event
          </button>
        </header>

        {/* Main Workspace Canvas */}
        <div className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-6 sm:px-7 lg:py-8">
          {/* Status Notifications */}
          {toast && (
            <div
              role="status"
              className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3 text-xs font-medium text-[#166534]"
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
              className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-[#F3C5CA] bg-[#FFF2F3] px-4 py-3 text-xs font-medium text-[#A70F24]"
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
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Filter events by time"
              className="inline-flex w-fit rounded-lg border border-[#E6DCD4] bg-white p-1"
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
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${timeFilter === tab.id
                      ? "bg-[#242428] text-white"
                      : "text-[#6A5E58] hover:text-[#1F1C1B]"
                    }`}
                >
                  {tab.label}
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] ${timeFilter === tab.id
                        ? "bg-white/15 text-[#F0900B]"
                        : "bg-[#F4EDE8] text-[#7D706A]"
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
                className="h-10 rounded-lg border border-[#E6DCD4] bg-white px-3 text-xs font-medium text-[#3A322E] outline-none focus:border-[#A70F24]"
              >
                <option value="all">All categories</option>
                {EVENT_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>

              <label className="flex h-10 items-center gap-2 rounded-lg border border-[#E6DCD4] bg-white px-3 text-xs focus-within:border-[#A70F24]">
                <Search size={14} aria-hidden="true" className="text-[#9B8F89]" />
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
          <div className="mt-5 overflow-hidden rounded-xl border border-[#EAE0D8] bg-white shadow-[0_2px_10px_rgba(31,28,27,0.03)]">
            {loadingEvents ? (
              <div className="py-16 text-center text-sm text-[#7A6E68]">
                Loading events…
              </div>
            ) : filteredEvents.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FAF3EE] text-[#A70F24]">
                  <CalendarDays size={22} aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-sm font-bold text-[#1F1C1B]">
                  {searchQuery || categoryFilter !== "all" || timeFilter !== "all"
                    ? "No matching events"
                    : "No events scheduled yet"}
                </h2>
                <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-[#7A6E68]">
                  {searchQuery || categoryFilter !== "all" || timeFilter !== "all"
                    ? "Adjust your filters or search query to see other events."
                    : "Create your first event to publish it immediately on the HrdyaSara public calendar."}
                </p>
                {!searchQuery && categoryFilter === "all" && timeFilter === "all" && (
                  <button
                    type="button"
                    onClick={openCreateDrawer}
                    className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#A70F24] px-4 text-xs font-semibold text-white transition hover:bg-[#8E0C1E]"
                  >
                    <Plus size={15} aria-hidden="true" />
                    New Event
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="hidden grid-cols-[120px_minmax(0,1.4fr)_minmax(0,1fr)_130px_110px] items-center gap-4 border-b border-[#EFE6DF] bg-[#FCF9F6] px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#857871] md:grid">
                  <span>Date</span>
                  <span>Event</span>
                  <span>Time &amp; Venue</span>
                  <span>Category</span>
                  <span className="text-right">Actions</span>
                </div>

                <ul className="divide-y divide-[#F1E8E2]">
                  {filteredEvents.map((item) => {
                    const d = formatTableDate(item.date);
                    const categoryLabel =
                      EVENT_CATEGORIES.find((c) => c.id === item.category)
                        ?.label ?? item.category;
                    const isPast = Boolean(todayStr && item.date < todayStr);

                    return (
                      <li
                        key={item.id}
                        className="grid grid-cols-1 items-center gap-3 px-5 py-4 transition hover:bg-[#FDFBF9] md:grid-cols-[120px_minmax(0,1.4fr)_minmax(0,1fr)_130px_110px] md:gap-4"
                      >
                        {/* Date */}
                        <div className="flex items-center gap-2 md:block">
                          <span className="text-sm font-bold text-[#1F1C1B]">
                            {d.primary}
                          </span>
                          <span className="text-xs text-[#8A7E77] md:block">
                            {d.year}
                          </span>
                        </div>

                        {/* Event Title + Description */}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-semibold text-[#1F1C1B]">
                              {item.title}
                            </p>
                            {isPast && (
                              <span className="rounded bg-[#F2ECE8] px-1.5 py-0.5 text-[10px] font-medium text-[#7D706A]">
                                Past
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="mt-0.5 line-clamp-1 text-xs text-[#756962]">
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
                                className="shrink-0 text-[#A3958E]"
                              />
                              <span>
                                {item.startTime}
                                {item.endTime ? ` – ${item.endTime}` : ""}
                              </span>
                            </p>
                          ) : (
                            <p className="text-[#A3958E]">All day</p>
                          )}
                          {item.location && (
                            <p className="flex items-center gap-1.5">
                              <MapPin
                                size={13}
                                aria-hidden="true"
                                className="shrink-0 text-[#A3958E]"
                              />
                              <span className="truncate">{item.location}</span>
                            </p>
                          )}
                        </div>

                        {/* Category */}
                        <div>
                          <span className="inline-flex items-center rounded-md border border-[#F0D9CE] bg-[#FFF5EF] px-2.5 py-1 text-[11px] font-semibold text-[#9C2B27]">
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
                                className="rounded-md bg-[#A70F24] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#8E0C1E]"
                              >
                                Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-md border border-[#E0D6CE] bg-white px-2 py-1 text-[11px] font-medium text-[#5E534D] hover:bg-[#FAF7F4]"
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
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-[#5E534D] transition hover:border-[#E5DAD2] hover:bg-white hover:text-[#1F1C1B]"
                              >
                                <Pencil size={15} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(item.id)}
                                aria-label={`Delete ${item.title}`}
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-[#8B6F6A] transition hover:border-[#F3C5CA] hover:bg-[#FFF2F3] hover:text-[#A70F24]"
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
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDrawerOpen(false);
          }}
        >
          <form
            onSubmit={handleSaveEvent}
            className="flex h-full w-full max-w-[460px] flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EFE6DF] px-6 py-4">
              <div>
                <h2
                  id="event-drawer-title"
                  className="font-serif text-xl font-semibold text-[#1F1C1B]"
                >
                  {editingId ? "Edit Event" : "New Calendar Event"}
                </h2>
                <p className="text-xs text-[#7A6E68]">
                  Changes go live immediately on /events.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close panel"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6A5E58] transition hover:bg-[#FAF7F4] hover:text-[#1F1C1B]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <div>
                <label
                  htmlFor="event-title"
                  className="mb-1.5 block text-xs font-semibold text-[#3A322E]"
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
                  className="h-10 w-full rounded-lg border border-[#DDD3CC] bg-white px-3 text-sm text-[#1F1C1B] outline-none placeholder:text-[#A39892] focus:border-[#A70F24] focus:ring-2 focus:ring-[#A70F24]/12"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="event-date"
                    className="mb-1.5 block text-xs font-semibold text-[#3A322E]"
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
                    className="h-10 w-full rounded-lg border border-[#DDD3CC] bg-white px-3 text-sm text-[#1F1C1B] outline-none focus:border-[#A70F24] focus:ring-2 focus:ring-[#A70F24]/12"
                  />
                </div>

                <div>
                  <label
                    htmlFor="event-category"
                    className="mb-1.5 block text-xs font-semibold text-[#3A322E]"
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
                    className="h-10 w-full rounded-lg border border-[#DDD3CC] bg-white px-3 text-sm text-[#1F1C1B] outline-none focus:border-[#A70F24] focus:ring-2 focus:ring-[#A70F24]/12"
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
                    className="mb-1.5 block text-xs font-semibold text-[#3A322E]"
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
                    className="h-10 w-full rounded-lg border border-[#DDD3CC] bg-white px-3 text-sm text-[#1F1C1B] outline-none focus:border-[#A70F24] focus:ring-2 focus:ring-[#A70F24]/12"
                  />
                </div>

                <div>
                  <label
                    htmlFor="event-end"
                    className="mb-1.5 block text-xs font-semibold text-[#3A322E]"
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
                    className="h-10 w-full rounded-lg border border-[#DDD3CC] bg-white px-3 text-sm text-[#1F1C1B] outline-none focus:border-[#A70F24] focus:ring-2 focus:ring-[#A70F24]/12"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="event-location"
                  className="mb-1.5 block text-xs font-semibold text-[#3A322E]"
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
                  className="h-10 w-full rounded-lg border border-[#DDD3CC] bg-white px-3 text-sm text-[#1F1C1B] outline-none placeholder:text-[#A39892] focus:border-[#A70F24] focus:ring-2 focus:ring-[#A70F24]/12"
                />
              </div>

              <div>
                <label
                  htmlFor="event-description"
                  className="mb-1.5 block text-xs font-semibold text-[#3A322E]"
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
                  className="w-full resize-y rounded-lg border border-[#DDD3CC] bg-white p-3 text-sm text-[#1F1C1B] outline-none placeholder:text-[#A39892] focus:border-[#A70F24] focus:ring-2 focus:ring-[#A70F24]/12"
                />
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#F3C5CA] bg-[#FFF2F3] px-3.5 py-2.5 text-xs font-medium text-[#A70F24]"
                >
                  {errorMessage}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-[#EFE6DF] bg-[#FCF9F6] px-6 py-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-[#DDD3CC] bg-white px-4 text-xs font-semibold text-[#4F4540] transition hover:bg-[#FAF7F4]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-[#A70F24] px-5 text-xs font-semibold text-white transition hover:bg-[#8E0C1E] disabled:opacity-60"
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
