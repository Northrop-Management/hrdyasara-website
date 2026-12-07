"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type KeyboardEvent, type MouseEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

type AdminSignInProps = {
  email: string;
  password: string;
  error: string;
  loading: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

const ease = [0.22, 1, 0.36, 1] as const;

function BotanicalLeaf({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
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
  );
}

function SunMotif({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
    >
      <circle cx="32" cy="32" r="10" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
        <path d="M32 5v7M32 52v7M5 32h7M52 32h7M13 13l5 5M46 46l5 5M51 13l-5 5M18 46l-5 5" />
      </g>
    </svg>
  );
}

export default function AdminSignIn({
  email,
  password,
  error,
  loading,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: AdminSignInProps) {
  const reduceMotion = useReducedMotion();
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<"email" | "password" | null>(
    null,
  );
  const [capsLockOn, setCapsLockOn] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 });

  const orbX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const orbY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const leafX = useTransform(smoothX, [-1, 1], [14, -14]);
  const leafY = useTransform(smoothY, [-1, 1], [10, -10]);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  }

  function handlePasswordKeyEvent(event: KeyboardEvent<HTMLInputElement>) {
    if (typeof event.getModifierState === "function") {
      setCapsLockOn(event.getModifierState("CapsLock"));
    }
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative isolate flex min-h-screen flex-col justify-between overflow-x-clip overflow-y-auto bg-[radial-gradient(ellipse_at_top_left,#FFF1E3_0%,#FFF9F5_48%,#FCECE8_100%)] px-4 py-6 sm:px-8 sm:py-10"
    >
      {/* Ambient soft gradient orbs */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: orbX, y: orbY }}
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.75, 1, 0.75] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#F0900B]/[0.14] blur-[95px] sm:h-[420px] sm:w-[420px]"
      />
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: leafX, y: leafY }}
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.09, 1], opacity: [0.7, 0.95, 0.7] }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.2,
        }}
        className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-80 rounded-full bg-[#D23C4D]/[0.13] blur-[100px] sm:h-[440px] sm:w-[440px]"
      />

      {/* Decorative architectural rings matching homepage / about */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full border-[26px] border-[#F0900B]/[0.09] sm:h-80 sm:w-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-28 h-72 w-72 rounded-full border-[28px] border-[#D23C4D]/[0.08] sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-[22%] hidden h-3.5 w-3.5 rounded-full bg-[#E8A24E]/55 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[20%] right-[14%] hidden h-3 w-3 rounded-full bg-[#D23C4D]/35 lg:block"
      />

      {/* Floating botanical leaves & sun motif */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: leafX, y: leafY }}
        animate={
          reduceMotion ? undefined : { rotate: [-6, 6, -6], y: [0, -7, 0] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[8%] top-[10%] hidden text-[#E8A24E]/60 md:block"
      >
        <SunMotif className="h-12 w-12" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: orbX, y: orbY }}
        animate={
          reduceMotion ? undefined : { rotate: [-8, 7, -8], y: [0, -6, 0] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-[12%] left-[7%] hidden text-[#D6A64F]/55 md:block"
      >
        <BotanicalLeaf className="h-14 w-14 -rotate-12" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: leafX, y: leafY }}
        animate={
          reduceMotion ? undefined : { rotate: [7, -6, 7], y: [0, 5, 0] }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.8,
        }}
        className="pointer-events-none absolute left-[9%] top-[14%] hidden text-[#D23C4D]/30 lg:block"
      >
        <BotanicalLeaf className="h-10 w-10 rotate-45 -scale-x-100" />
      </motion.div>

      {/* Top Navigation Strip */}
      <header className="relative z-10 mx-auto flex w-full max-w-[980px] items-center justify-between">
        <Link
          href="/"
          aria-label="HrdyaSara Foundation homepage"
          className="inline-flex items-center rounded-2xl border border-[#F2DDD0] bg-white/95 px-4 py-3 shadow-[0_4px_14px_rgba(201,31,54,0.07)] backdrop-blur-sm transition hover:border-[#E6B8A2]"
        >
          <Image
            src="/shared/logo/hrdyasara-logo-compact.webp"
            alt="HrdyaSara Foundation"
            width={1086}
            height={126}
            loading="eager"
            className="h-auto w-[175px] object-contain sm:w-[215px]"
          />
        </Link>

        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-[#EDD7C9] bg-white/85 px-4 py-2 text-xs font-semibold text-[#6A5A52] shadow-[0_4px_12px_rgba(89,35,27,0.05)] backdrop-blur-sm transition hover:border-[#D23C4D]/40 hover:text-[#A70F24]"
        >
          <ArrowLeft
            aria-hidden="true"
            size={14}
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
          />
          Return to website
        </Link>
      </header>

      {/* Centered Interactive Split Card */}
      <main className="relative z-10 mx-auto my-8 flex w-full max-w-[980px] flex-1 items-center justify-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease }}
          className="grid w-full overflow-hidden rounded-[28px] border border-[#F2DDD0] bg-white/95 shadow-[0_24px_64px_rgba(115,38,34,0.12)] backdrop-blur-md lg:grid-cols-[1.02fr_0.98fr]"
        >
          {/* Left Warm HrdyaSara Brand Panel */}
          <aside className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#D22B42] via-[#C12036] to-[#A3162A] p-7 text-white sm:p-10 lg:p-11">
            {/* Layered shades & subtle circles inside card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F7B27A]/20 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-60 w-60 rounded-full bg-[#680915]/45 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 bottom-10 h-44 w-44 rounded-full border-[18px] border-white/[0.08]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 top-8 h-20 w-20 rounded-full border border-white/15"
            />

            {/* Floating leaves inside crimson panel */}
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion ? undefined : { rotate: [-5, 5, -5], y: [0, -5, 0] }
              }
              transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute right-6 top-7 text-[#FFD49E]/55"
            >
              <BotanicalLeaf className="h-14 w-14 rotate-12" />
            </motion.div>
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion ? undefined : { rotate: [5, -6, 5], y: [0, 4, 0] }
              }
              transition={{
                duration: 8.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              className="pointer-events-none absolute bottom-14 right-12 hidden text-white/25 sm:block"
            >
              <BotanicalLeaf className="h-16 w-16 -rotate-45 -scale-x-100" />
            </motion.div>

            <div className="relative z-10">
              <div className="inline-flex items-center rounded-2xl bg-white px-4 py-3 shadow-sm">
                <Image
                  src="/shared/logo/hrdyasara-logo-compact.webp"
                  alt="HrdyaSara Foundation"
                  width={1086}
                  height={126}
                  loading="eager"
                  className="h-auto w-[185px] object-contain sm:w-[210px]"
                />
              </div>

              <h2 className="mt-8 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:mt-10">
                HrdyaSara
                <span className="block italic text-[#FFE0B5]">Admin Portal</span>
              </h2>

              <div className="mt-4 h-[3px] w-14 rounded-full bg-[#F7B27A]" />

              <p className="mt-4 max-w-[330px] text-sm leading-6 text-[#FFF1E6]/90">
                Manage foundation events, dates, and community schedules for the
                HrdyaSara Foundation website.
              </p>
            </div>

            <div className="relative z-10 mt-8 border-t border-white/15 pt-4 text-xs font-medium text-[#FFE6D4]/80 lg:mt-14">
              HrdyaSara Foundation · New Delhi
            </div>
          </aside>

          {/* Right Interactive Sign-In Form Panel */}
          <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-11">
            <div className="mx-auto w-full max-w-[360px]">
              <h1 className="font-serif text-[2rem] font-bold leading-tight tracking-[-0.02em] text-[#252020]">
                Sign in
              </h1>
              <div className="mt-2.5 h-[3px] w-12 rounded-full bg-gradient-to-r from-[#C71931] to-[#F07826]" />
              <p className="mt-3 text-sm text-[#6B5F59]">
                Enter your email and password to continue.
              </p>

              <form onSubmit={onSubmit} className="mt-7 space-y-5">
                {/* Email Field */}
                <div>
                  <label
                    htmlFor="admin-email"
                    className={`mb-1.5 block text-xs font-semibold transition-colors ${
                      focusedField === "email"
                        ? "text-[#A70F24]"
                        : "text-[#3B312C]"
                    }`}
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                        focusedField === "email"
                          ? "text-[#C71931]"
                          : "text-[#9B8D86]"
                      }`}
                    />
                    <input
                      id="admin-email"
                      type="email"
                      autoComplete="username"
                      required
                      value={email}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => onEmailChange(e.target.value)}
                      className="h-12 w-full rounded-xl border border-[#E5D7CE] bg-[#FFFDFA] pl-10 pr-3.5 text-sm text-[#1F1C1B] outline-none transition-all duration-200 hover:border-[#D7BFB0] focus:border-[#C71931] focus:bg-white focus:ring-4 focus:ring-[#D23C4D]/12"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="admin-password"
                      className={`block text-xs font-semibold transition-colors ${
                        focusedField === "password"
                          ? "text-[#A70F24]"
                          : "text-[#3B312C]"
                      }`}
                    >
                      Password
                    </label>
                    {capsLockOn && (
                      <span className="text-[11px] font-semibold text-[#C95C26]">
                        Caps Lock is on
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <LockKeyhole
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                        focusedField === "password"
                          ? "text-[#C71931]"
                          : "text-[#9B8D86]"
                      }`}
                    />
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      value={password}
                      onFocus={() => setFocusedField("password")}
                      onBlur={() => {
                        setFocusedField(null);
                        setCapsLockOn(false);
                      }}
                      onKeyUp={handlePasswordKeyEvent}
                      onKeyDown={handlePasswordKeyEvent}
                      onChange={(e) => onPasswordChange(e.target.value)}
                      className="h-12 w-full rounded-xl border border-[#E5D7CE] bg-[#FFFDFA] pl-10 pr-11 text-sm text-[#1F1C1B] outline-none transition-all duration-200 hover:border-[#D7BFB0] focus:border-[#C71931] focus:bg-white focus:ring-4 focus:ring-[#D23C4D]/12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#7B6E68] transition hover:bg-[#FFF0E5] hover:text-[#A70F24] focus-visible:outline-2 focus-visible:outline-[#C71931]"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <motion.p
                    key={error}
                    role="alert"
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, x: [0, -5, 5, -3, 3, 0] }
                    }
                    transition={{ duration: 0.35 }}
                    className="rounded-xl border border-[#F3C5CA] bg-[#FFF2F3] px-3.5 py-2.5 text-xs font-medium text-[#A70F24]"
                  >
                    {error}
                  </motion.p>
                )}

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={reduceMotion || loading ? undefined : { y: -1 }}
                  whileTap={reduceMotion || loading ? undefined : { scale: 0.99 }}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D92339] to-[#B7182D] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(201,31,54,0.26)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C91F36] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {loading ? (
                    <>
                      <Loader2
                        aria-hidden="true"
                        size={16}
                        className="animate-spin"
                      />
                      Signing in…
                    </>
                  ) : (
                    <>
                      Sign in
                      <ArrowRight
                        aria-hidden="true"
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Minimal grounded footer */}
      <footer className="relative z-10 mx-auto w-full max-w-[980px] text-center text-xs text-[#8E7F77]">
        © 2026 HrdyaSara Foundation
      </footer>
    </div>
  );
}
