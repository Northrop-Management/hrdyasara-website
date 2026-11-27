"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  EyeOff,
  HeartHandshake,
  Info,
  LockKeyhole,
  Mail,
  UserRound,
  UserRoundPlus,
} from "lucide-react";

function PasswordInput({
  id,
  label,
  visible,
  onToggle,
  autoComplete,
  minLength,
}: {
  id: string;
  label: string;
  visible: boolean;
  onToggle: () => void;
  autoComplete: string;
  minLength?: number;
}) {
  return (
    <label
      htmlFor={id}
      className="flex h-[50px] items-center gap-3 rounded-xl border border-[#D8D2CF] bg-white px-4 transition-colors focus-within:border-[#C6413A] focus-within:ring-2 focus-within:ring-[#C6413A]/10"
    >
      <LockKeyhole
        aria-hidden="true"
        size={21}
        className="shrink-0 text-[#B93832]"
      />
      <input
        id={id}
        name={id}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        minLength={minLength}
        required
        placeholder={`${label} *`}
        aria-label={`${label} (required)`}
        className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#282321] outline-none placeholder:text-[#77716F]"
      />
      <button
        type="button"
        onClick={onToggle}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#554D49] hover:bg-[#F9F0ED] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#B93832]"
      >
        {visible ? (
          <EyeOff aria-hidden="true" size={19} />
        ) : (
          <Eye aria-hidden="true" size={19} />
        )}
      </button>
    </label>
  );
}

function FormCard({
  icon,
  title,
  subtitle,
  children,
  className = "",
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-labelledby={`${title.toLowerCase()}-heading`}
      className={`relative isolate overflow-hidden rounded-[24px] border border-[#F2E2DA] bg-white/80 p-5 shadow-[0_12px_30px_rgba(115,63,45,0.10)] sm:p-7 lg:p-9 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-14 -z-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,#F9E8D0_0%,rgba(249,232,208,0)_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 right-3 -z-10 text-[#F2DAD0]/80"
      >
        {icon}
      </div>
      <header className="mb-6 flex items-center gap-4">
        <span className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[17px] bg-[#FBE9E7] text-[#BD403A]">
          {title === "Login" ? (
            <LockKeyhole aria-hidden="true" size={30} strokeWidth={1.7} />
          ) : (
            <UserRoundPlus aria-hidden="true" size={31} strokeWidth={1.7} />
          )}
        </span>
        <span className="min-w-0">
          <h2
            id={`${title.toLowerCase()}-heading`}
            className="font-serif text-[28px] font-bold leading-tight tracking-[-0.03em] text-[#96372D] sm:text-[32px]"
          >
            {title}
          </h2>
          <p className="mt-1 text-[13px] leading-5 text-[#55504D] sm:text-sm">
            {subtitle}
          </p>
        </span>
      </header>
      {children}
    </section>
  );
}

export default function AccountPage() {
  const [loginPasswordVisible, setLoginPasswordVisible] = useState(false);
  const [registerPasswordVisible, setRegisterPasswordVisible] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [registerMessage, setRegisterMessage] = useState("");

  function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginMessage(
      "Sign-in is not connected yet. Your details have not been sent.",
    );
  }

  function submitRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRegisterMessage(
      "Account registration is not connected yet. Your details have not been sent.",
    );
  }

  return (
    <div className="bg-[#FFF8F4]">
      <section
        aria-labelledby="account-page-heading"
        className="relative isolate flex min-h-[205px] items-center justify-center overflow-hidden bg-[linear-gradient(112deg,#9F2632_0%,#BE3F49_52%,#A82A38_100%)] px-5 pb-9 pt-5 text-white sm:min-h-[235px] sm:pb-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_77%_45%,rgba(250,148,142,0.28),transparent_35%),linear-gradient(90deg,rgba(117,19,31,0.08),transparent_55%,rgba(117,19,31,0.14))]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 top-1/2 hidden -translate-y-1/2 text-[#F6A2A4]/40 sm:block lg:right-[8%]"
        >
          <HeartHandshake size={210} strokeWidth={0.75} />
        </div>
        <div className="relative z-10 flex flex-col items-center text-center">
          <UserRound
            aria-hidden="true"
            className="h-11 w-11 sm:h-12 sm:w-12"
            strokeWidth={1.4}
          />
          <h1
            id="account-page-heading"
            className="mt-2 font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.03em]"
          >
            My Account
          </h1>
          <span
            aria-hidden="true"
            className="mt-4 h-1 w-[86px] rounded-full bg-[#F4B456]"
          />
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 105"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[48px] w-full sm:h-[70px]"
        >
          <path
            d="M0 26c145-35 239-11 369 17 166 36 274 42 451 15 189-29 293-55 434-48 79 4 131 15 186 31v64H0Z"
            fill="#F4B456"
          />
          <path
            d="M0 39c147-36 247-13 377 12 164 32 281 40 448 18 179-24 295-52 436-49 74 2 131 13 179 28v57H0Z"
            fill="#FFF8F4"
          />
        </svg>
      </section>

      <section
        aria-label="Login or register"
        className="relative overflow-hidden px-4 pb-12 pt-5 sm:px-7 sm:pb-16 sm:pt-7 lg:px-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 bottom-0 h-48 w-64 rounded-full bg-[#F9EAE2]/60 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-[1230px] gap-5 md:grid-cols-2 md:gap-6 lg:gap-8">
          <FormCard
            title="Login"
            subtitle="Access your HRDYASARA account"
            icon={<HeartHandshake size={100} strokeWidth={0.8} />}
          >
            <form onSubmit={submitLogin} className="space-y-3.5">
              <label
                htmlFor="login-email"
                className="flex h-[50px] items-center gap-3 rounded-xl border border-[#D8D2CF] bg-white px-4 transition-colors focus-within:border-[#C6413A] focus-within:ring-2 focus-within:ring-[#C6413A]/10"
              >
                <Mail
                  aria-hidden="true"
                  size={21}
                  className="shrink-0 text-[#B93832]"
                />
                <input
                  id="login-email"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  placeholder="Username or email address *"
                  aria-label="Username or email address (required)"
                  className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#282321] outline-none placeholder:text-[#77716F]"
                />
              </label>

              <PasswordInput
                id="login-password"
                label="Password"
                autoComplete="current-password"
                visible={loginPasswordVisible}
                onToggle={() =>
                  setLoginPasswordVisible((visible) => !visible)
                }
              />

              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-[13px]">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-[#302B28]">
                  <input
                    type="checkbox"
                    name="remember"
                    className="h-[19px] w-[19px] rounded accent-[#A9362E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93832]"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setLoginMessage(
                      "Password reset is not connected yet. Please contact HrdyaSara for assistance.",
                    )
                  }
                  className="font-semibold text-[#C3452F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93832]"
                >
                  Lost your password?
                </button>
              </div>

              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-12 min-w-[190px] items-center justify-center gap-3 rounded-full bg-[linear-gradient(100deg,#A92D25_0%,#BA3A30_100%)] px-7 text-sm font-bold text-white shadow-[0_6px_14px_rgba(169,45,37,0.16)] transition-all hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A92D25]"
                >
                  Log In
                  <ArrowRight aria-hidden="true" size={19} />
                </button>
              </div>

              {loginMessage && (
                <p
                  role="status"
                  className="text-center text-xs leading-5 text-[#9F3129]"
                >
                  {loginMessage}
                </p>
              )}
            </form>
          </FormCard>

          <FormCard
            title="Register"
            subtitle="Create a new HRDYASARA account"
            icon={<HeartHandshake size={100} strokeWidth={0.8} />}
          >
            <form onSubmit={submitRegistration} className="space-y-3.5">
              <label
                htmlFor="register-email"
                className="flex h-[50px] items-center gap-3 rounded-xl border border-[#D8D2CF] bg-white px-4 transition-colors focus-within:border-[#C6413A] focus-within:ring-2 focus-within:ring-[#C6413A]/10"
              >
                <Mail
                  aria-hidden="true"
                  size={21}
                  className="shrink-0 text-[#B93832]"
                />
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="Email address *"
                  aria-label="Email address (required)"
                  className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#282321] outline-none placeholder:text-[#77716F]"
                />
              </label>

              <PasswordInput
                id="register-password"
                label="Password"
                autoComplete="new-password"
                minLength={8}
                visible={registerPasswordVisible}
                onToggle={() =>
                  setRegisterPasswordVisible((visible) => !visible)
                }
              />

              <p className="flex items-start gap-2.5 px-1 text-[12px] leading-[1.65] text-[#625B57] sm:text-[13px]">
                <Info
                  aria-hidden="true"
                  size={19}
                  className="mt-0.5 shrink-0 text-[#77716F]"
                />
                <span>
                  Your personal data will be used to support your experience
                  throughout this website, to manage access to your account,
                  and for other purposes described in our{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-semibold text-[#A9362E] hover:underline"
                  >
                    privacy policy
                  </Link>
                  .
                </span>
              </p>

              <div className="flex justify-center pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-12 min-w-[190px] items-center justify-center gap-3 rounded-full bg-[linear-gradient(100deg,#D9812C_0%,#E38B35_100%)] px-7 text-sm font-bold text-white shadow-[0_6px_14px_rgba(217,129,44,0.16)] transition-all hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9812C]"
                >
                  Register
                  <ArrowRight aria-hidden="true" size={19} />
                </button>
              </div>

              {registerMessage && (
                <p
                  role="status"
                  className="text-center text-xs leading-5 text-[#9F3129]"
                >
                  {registerMessage}
                </p>
              )}
            </form>
          </FormCard>
        </div>
      </section>
    </div>
  );
}
