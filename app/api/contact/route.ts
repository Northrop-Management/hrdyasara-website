import { NextResponse } from "next/server";
import {
  CLIENT_CONFIRMATION_BY_FORM,
  SENDER_BY_FORM,
  SUBJECT_BY_FORM,
  getBccEmails,
  getReplyToEmail,
  getSenderForForm,
  type InquiryType,
} from "@/lib/mailConfig";
import { buildPersonalizedEmail } from "@/lib/emailTemplate";

export const maxDuration = 30;

type ContactPayload = {
  type?: InquiryType;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  message?: string;
  interests?: string[];
  website?: string; // honeypot
};

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS,
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function cleanText(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function cleanSingleLine(value: unknown, maxLength = 200): string {
  return cleanText(value, maxLength).replace(/[\r\n]+/g, " ");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "unknown";
  const ip = forwardedFor.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many requests. Please try again in a few minutes.",
      },
      { status: 429 },
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  // Honeypot check: silently accept to avoid tipping off bots
  if (cleanText(body.website, 100)) {
    return NextResponse.json({
      ok: true,
      delivered: true,
      message: "Thank you for reaching out.",
    });
  }

  const type: InquiryType =
    body.type && body.type in SENDER_BY_FORM ? body.type : "contact";
  const firstName = cleanSingleLine(body.firstName, 100);
  const lastName = cleanSingleLine(body.lastName, 100);
  const email = cleanSingleLine(body.email, 200);
  const phone = cleanSingleLine(body.phone, 40);
  const message = cleanText(body.message, 3000);
  const interests = Array.isArray(body.interests)
    ? body.interests
        .map((item) => cleanSingleLine(item, 100))
        .filter(Boolean)
        .slice(0, 20)
    : [];

  if (!firstName || !lastName || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please provide a valid first name, last name, and email address.",
      },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY
    ?.trim()
    .replace(/^["']|["']$/g, "");
  if (!resendApiKey || resendApiKey.includes("xxxx")) {
    return NextResponse.json(
      {
        ok: false,
        error:
          process.env.NODE_ENV !== "production"
            ? "RESEND_API_KEY is missing or still a placeholder in .env.local. Add a valid key and restart the dev server."
            : "Email delivery is not configured on this server yet. Please email contact@hrdyasara.org directly.",
      },
      { status: 503 },
    );
  }

  const from = getSenderForForm(type);
  const replyTo = getReplyToEmail();
  const bcc = getBccEmails(email);
  const subject = SUBJECT_BY_FORM[type];
  const isResendSandboxSender = /@resend\.dev\b/i.test(from);

  const {
    html: htmlBody,
    text: textBody,
    attachments,
  } = buildPersonalizedEmail({
    type,
    firstName,
    lastName,
    email,
    phone,
    interests,
    message,
  });

  const resendPayload: Record<string, unknown> = {
    from,
    to: [email],
    reply_to: replyTo,
    subject,
    text: textBody,
    html: htmlBody,
  };
  if (attachments.length > 0) {
    resendPayload.attachments = attachments;
  }
  if (bcc.length > 0 && !isResendSandboxSender) {
    resendPayload.bcc = bcc;
  }

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(resendPayload),
      signal: AbortSignal.timeout(15_000),
    });

    if (!resendRes.ok) {
      const errorText = await resendRes.text().catch(() => "");
      let resendMessage = "";
      let resendName = "";
      try {
        const parsed = JSON.parse(errorText) as {
          message?: string;
          name?: string;
        };
        resendMessage = parsed.message ?? "";
        resendName = parsed.name ?? "";
      } catch {
        resendMessage = errorText;
      }

      console.error("Resend delivery failed:", {
        status: resendRes.status,
        name: resendName,
        message: resendMessage,
        from,
        bccCount: bcc.length,
      });

      const isDev = process.env.NODE_ENV !== "production";
      let devHint = `Resend rejected this email (${resendRes.status}): ${resendMessage || "Unknown provider error"}`;
      if (/domain is not verified/i.test(resendMessage)) {
        devHint =
          `Sender domain in "${from}" is not verified in Resend yet. Verify hrdyasara.org at resend.com/domains or set RESEND_FROM_EMAIL in .env.local to a verified sender.`;
      } else if (/testing emails to your own email address/i.test(resendMessage)) {
        devHint =
          "Resend sandbox mode only sends to your own Resend account email without BCC. Verify your domain at resend.com/domains to email visitors and BCC the team.";
      } else if (resendRes.status === 401) {
        devHint =
          "RESEND_API_KEY was rejected (401). Check your API key in .env.local and restart the dev server.";
      }

      return NextResponse.json(
        {
          ok: false,
          error: isDev
            ? devHint
            : "Unable to deliver your message right now. Please email contact@hrdyasara.org directly.",
        },
        { status: resendRes.status === 429 ? 429 : 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      delivered: true,
      message: CLIENT_CONFIRMATION_BY_FORM[type],
    });
  } catch (error) {
    console.error("Resend request error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          process.env.NODE_ENV !== "production"
            ? "Could not reach api.resend.com from this server. Check your internet connection or firewall."
            : "Unable to deliver your message right now. Please email contact@hrdyasara.org directly.",
      },
      { status: 502 },
    );
  }
}
