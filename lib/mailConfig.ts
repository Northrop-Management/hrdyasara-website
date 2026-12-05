export type InquiryType = "contact" | "work" | "volunteer" | "donate";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_BCC_EMAILS = [
  "jayashree@hrdyasara.org",
  "contact@hrdyasara.org",
];

export const SENDER_BY_FORM: Record<InquiryType, string> = {
  contact: "HrdyaSara Foundation <contact@hrdyasara.org>",
  work: "HrdyaSara Foundation Careers <work@hrdyasara.org>",
  volunteer: "HrdyaSara Foundation Volunteering <volunteer@hrdyasara.org>",
  donate: "HrdyaSara Foundation Donations <donate@hrdyasara.org>",
};

function formatSenderAddress(rawValue: string): string | null {
  const cleaned = rawValue.trim().replace(/^["']|["']$/g, "");
  if (!cleaned) return null;
  if (/<[^>]+>/.test(cleaned)) {
    const emailPart = cleaned.match(/<([^>]+)>/)?.[1]?.trim() ?? "";
    return EMAIL_RE.test(emailPart) ? cleaned : null;
  }
  return EMAIL_RE.test(cleaned) ? `HrdyaSara Foundation <${cleaned}>` : null;
}

export function getSenderForForm(type: InquiryType): string {
  const perFormEnv: Record<InquiryType, string | undefined> = {
    contact: process.env.RESEND_FROM_CONTACT,
    work: process.env.RESEND_FROM_WORK,
    volunteer: process.env.RESEND_FROM_VOLUNTEER,
    donate:
      process.env.RESEND_FROM_DONATE?.trim() || process.env.RESEND_FROM_CONTACT,
  };

  const specific = perFormEnv[type];
  if (specific) {
    const formatted = formatSenderAddress(specific);
    if (formatted) return formatted;
  }

  const shared = process.env.RESEND_FROM_EMAIL;
  if (shared) {
    const formatted = formatSenderAddress(shared);
    if (formatted) return formatted;
  }

  return SENDER_BY_FORM[type];
}

export const SUBJECT_BY_FORM: Record<InquiryType, string> = {
  contact: "Thank you for contacting HrdyaSara Foundation",
  work: "Thank you for your interest in working with HrdyaSara Foundation",
  volunteer: "Thank you for volunteering with HrdyaSara Foundation",
  donate: "Your donation request is being processed — HrdyaSara Foundation",
};

export const INTRO_BY_FORM: Record<InquiryType, string> = {
  contact:
    "Thank you for reaching out to HrdyaSara Foundation. We have received your message and our team will respond to you shortly.",
  work:
    "Thank you for your interest in working or collaborating with HrdyaSara Foundation. Our team has received your inquiry and will get back to you soon.",
  volunteer:
    "Thank you for offering your time and compassion to volunteer with HrdyaSara Foundation. Our team has received your details and will connect with you shortly.",
  donate:
    "Thank you for supporting HrdyaSara Foundation. Your request is being processed and will be handled within 24–48 hours. Our team will manually verify your contribution and send your official 80G receipt.",
};

export const CLIENT_CONFIRMATION_BY_FORM: Record<InquiryType, string> = {
  contact:
    "Thank you! We have sent a confirmation email to your inbox and notified our team.",
  work:
    "Thank you! Your inquiry has been received and a confirmation email has been sent to your inbox.",
  volunteer:
    "Thank you for volunteering! A confirmation email has been sent to your inbox.",
  donate:
    "Thank you! Your request is being processed and will be completed within 24–48 hours. Our team will manually send your receipt.",
};

export function getReplyToEmail(): string {
  const configured = process.env.CONTACT_REPLY_TO_EMAIL
    ?.trim()
    .replace(/^["']|["']$/g, "");
  if (configured && EMAIL_RE.test(configured)) {
    return configured;
  }
  return "contact@hrdyasara.org";
}

export function getBccEmails(excludeEmail?: string): string[] {
  const raw = process.env.CONTACT_BCC_EMAILS;
  const cleanedRaw = raw?.trim().replace(/^["']|["']$/g, "");
  const sourceList =
    cleanedRaw !== undefined
      ? cleanedRaw
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : DEFAULT_BCC_EMAILS;

  const excludedLower = excludeEmail?.trim().toLowerCase();
  const unique = new Set<string>();

  for (const addr of sourceList) {
    const normalized = addr.toLowerCase();
    if (!EMAIL_RE.test(normalized)) continue;
    if (excludedLower && normalized === excludedLower) continue;
    unique.add(normalized);
  }

  return Array.from(unique);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
