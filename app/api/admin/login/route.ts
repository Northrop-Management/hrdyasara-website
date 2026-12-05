import { NextResponse } from "next/server";
import { dbQuery } from "@/lib/db";
import {
  ADMIN_COOKIE_NAME,
  getAdminCookieOptions,
  signSessionToken,
  verifyPassword,
} from "@/lib/adminAuth";

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 5;
const failedAttempts = new Map<string, number[]>();

function isLoginRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (failedAttempts.get(ip) ?? []).filter(
    (ts) => now - ts < LOGIN_WINDOW_MS,
  );
  failedAttempts.set(ip, recent);
  return recent.length >= LOGIN_MAX_ATTEMPTS;
}

function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const recent = (failedAttempts.get(ip) ?? []).filter(
    (ts) => now - ts < LOGIN_WINDOW_MS,
  );
  recent.push(now);
  failedAttempts.set(ip, recent);
}

function clearAttempts(ip: string): void {
  failedAttempts.delete(ip);
}

type AdminUserRow = {
  id: string;
  email: string;
  password_hash: string;
  name: string;
  role: string;
  is_active: boolean;
};

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for") ?? "unknown";
  const ip = forwarded.split(",")[0]?.trim() || "unknown";

  if (isLoginRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many failed sign-in attempts. Please wait 15 minutes.",
      },
      { status: 429 },
    );
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password || email.length > 200 || password.length > 200) {
    return NextResponse.json(
      { ok: false, error: "Please enter both email and password." },
      { status: 400 },
    );
  }

  if (!process.env.DATABASE_URL?.trim() || !process.env.ADMIN_SESSION_SECRET?.trim()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Admin authentication is not configured yet (DATABASE_URL / ADMIN_SESSION_SECRET).",
      },
      { status: 503 },
    );
  }

  try {
    const result = await dbQuery<AdminUserRow>(
      `
      SELECT id, email, password_hash, name, role, is_active
      FROM admin_users
      WHERE LOWER(email) = $1
      LIMIT 1
      `,
      [email],
    );

    const user = result.rows[0];
    if (!user || !user.is_active || !verifyPassword(password, user.password_hash)) {
      recordFailedAttempt(ip);
      return NextResponse.json(
        { ok: false, error: "Invalid email or password." },
        { status: 401 },
      );
    }

    clearAttempts(ip);
    const token = signSessionToken({
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    const response = NextResponse.json({
      ok: true,
      admin: {
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
    response.cookies.set(ADMIN_COOKIE_NAME, token, getAdminCookieOptions());
    return response;
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to sign in right now. Please check database connectivity." },
      { status: 500 },
    );
  }
}
