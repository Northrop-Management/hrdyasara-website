import fs from "fs";
import path from "path";
import { siteConfig } from "@/lib/siteConfig";
import { escapeHtml, type InquiryType } from "@/lib/mailConfig";

export type ResendInlineAttachment = {
  filename: string;
  content: string;
  content_type: string;
  content_id: string;
};

export type EmailTemplateParams = {
  type: InquiryType;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  interests: string[];
  message: string;
};

type FormVisualTheme = {
  formLabel: string;
  preheader: string;
  headline: (firstName: string) => string;
  intro: string;
  personalNote: (params: EmailTemplateParams) => string;
  nextStepsTitle: string;
  nextSteps: string[];
  ctaLabel: string;
  ctaPath: string;
  bannerFile: string;
  bannerAlt: string;
  accentColor: string;
  highlightBox?: {
    title: string;
    body: string;
  };
};

const FORM_THEMES: Record<InquiryType, FormVisualTheme> = {
  contact: {
    formLabel: "Contact Us",
    preheader:
      "Thank you for reaching out to HrdyaSara Foundation. We have received your message.",
    headline: (firstName) => `Thank you for reaching out, ${firstName}`,
    intro:
      "We are truly grateful you connected with HrdyaSara Foundation. Your message has reached our team, and someone from our family will personally respond to you soon.",
    personalNote: () =>
      "Every conversation brings us closer to creating a kinder, more inclusive world for children and individuals with disabilities.",
    nextStepsTitle: "What Happens Next",
    nextSteps: [
      "Our team is reviewing your message and will reply within 1–2 business days.",
      "Need an urgent response? You can reply directly to this email or call us at +91 98732 04215.",
    ],
    ctaLabel: "Discover Our Story",
    ctaPath: "/about/hrdyasara",
    bannerFile: "contact-banner.jpg",
    bannerAlt: "A joyful mother and child smiling together in warm light",
    accentColor: "#A70F24",
  },
  work: {
    formLabel: "Work With Us",
    preheader:
      "Thank you for offering your skills and collaboration to HrdyaSara Foundation.",
    headline: (firstName) => `Wonderful to hear from you, ${firstName}`,
    intro:
      "Thank you for stepping forward to work and collaborate with HrdyaSara Foundation. Meaningful change happens when passionate people bring their time, skills, and empathy together.",
    personalNote: () =>
      "We look forward to exploring how your strengths and vision can help empower our children, artists, and families.",
    nextStepsTitle: "Our Collaboration Journey",
    nextSteps: [
      "Our leadership team will carefully review your inquiry and background.",
      "We will reach out within 2–3 business days to schedule an introductory conversation.",
    ],
    ctaLabel: "Explore Our Initiatives",
    ctaPath: "/initiatives/pehchaan",
    bannerFile: "work-banner.jpg",
    bannerAlt: "HrdyaSara Foundation team and community members together",
    accentColor: "#B83227",
  },
  volunteer: {
    formLabel: "Volunteer With Us",
    preheader:
      "Welcome to the HrdyaSara volunteer community — thank you for lending a helping hand.",
    headline: (firstName) => `Welcome to our volunteer family, ${firstName}`,
    intro:
      "Thank you for offering your time, creativity, and compassion to volunteer with HrdyaSara Foundation. Volunteers are the heartbeat of our art, music, learning, and community programs.",
    personalNote: ({ interests }) =>
      interests.length > 0
        ? `We noticed your interest in ${interests.slice(0, 3).join(", ")}${interests.length > 3 ? " and more" : ""} — our coordinator will match you with upcoming sessions where you can make an immediate impact.`
        : "Upon completing your volunteer assignment with us, we will proudly share a certificate and letter of appreciation for your dedication.",
    nextStepsTitle: "Your Next Steps as a Volunteer",
    nextSteps: [
      "Our volunteer coordinator will contact you shortly with upcoming schedules and opportunities.",
      "Every completed volunteer assignment includes an official certificate and letter of appreciation.",
    ],
    ctaLabel: "See Our Moments in Action",
    ctaPath: "/resources/gallery",
    bannerFile: "volunteer-banner.jpg",
    bannerAlt:
      "HrdyaSara Foundation volunteers gathered outdoors for a community tree plantation drive",
    accentColor: "#D23C4D",
  },
  donate: {
    formLabel: "Donation Request",
    preheader:
      "Thank you for supporting HrdyaSara Foundation — your contribution is being processed.",
    headline: (firstName) => `Thank you for your generous heart, ${firstName}`,
    intro:
      "Your kindness directly supports inclusive therapy, creative education, nutrition, and dignity-filled opportunities for children and families in our community.",
    personalNote: () =>
      "Your donation request is being processed carefully by our team. Every rupee goes toward meaningful, transparent impact.",
    nextStepsTitle: "Receipt & Verification Timeline",
    nextSteps: [
      "Our accounts team manually verifies each contribution within 24–48 hours.",
      "Once verified, your official 80G tax-exemption receipt will be emailed directly to this inbox.",
    ],
    ctaLabel: "Explore Our Projects",
    ctaPath: "/about/our-projects",
    bannerFile: "donate-banner.jpg",
    bannerAlt:
      "Celebratory certificate presentation on stage at HrdyaSara Foundation",
    accentColor: "#A70F24",
    highlightBox: {
      title: "80G Tax Exemption Eligible",
      body: `All eligible contributions to HrdyaSara Foundation qualify for 80G tax deductions under Unique Registration No. ${siteConfig.registrationNumber}.`,
    },
  },
};

// Module-level base64 cache so assets are read from disk only once per runtime
const base64Cache = new Map<string, string>();

function readAssetBase64(filename: string): string | null {
  const cached = base64Cache.get(filename);
  if (cached) return cached;

  try {
    const filePath = path.join(process.cwd(), "lib", "email-assets", filename);
    const encoded = fs.readFileSync(filePath).toString("base64");
    base64Cache.set(filename, encoded);
    return encoded;
  } catch (error) {
    console.error(`Failed to load email asset "${filename}":`, error);
    return null;
  }
}

export function buildPersonalizedEmail(params: EmailTemplateParams): {
  html: string;
  text: string;
  attachments: ResendInlineAttachment[];
} {
  const theme = FORM_THEMES[params.type];
  const fullName = `${params.firstName} ${params.lastName}`.trim();
  const safeFirstName = escapeHtml(params.firstName);
  const safeFullName = escapeHtml(fullName);
  const safeEmail = escapeHtml(params.email);
  const safePhone = escapeHtml(params.phone || "Not provided");
  const safeHeadline = escapeHtml(theme.headline(params.firstName));
  const safeIntro = escapeHtml(theme.intro);
  const safePersonalNote = escapeHtml(theme.personalNote(params));
  const safePreheader = escapeHtml(theme.preheader);
  const safeMessage = params.message
    ? escapeHtml(params.message).replace(/\n/g, "<br />")
    : "";
  const ctaUrl = `${siteConfig.url}${theme.ctaPath}`;

  const attachments: ResendInlineAttachment[] = [];

  const logoBase64 = readAssetBase64("hrdyasara-logo.png");
  if (logoBase64) {
    attachments.push({
      filename: "hrdyasara-logo.png",
      content: logoBase64,
      content_type: "image/png",
      content_id: "hrdyasara-logo",
    });
  }

  const bannerBase64 = readAssetBase64(theme.bannerFile);
  if (bannerBase64) {
    attachments.push({
      filename: theme.bannerFile,
      content: bannerBase64,
      content_type: "image/jpeg",
      content_id: "email-banner",
    });
  }

  const interestPillsHtml = params.interests.length
    ? params.interests
        .map(
          (interest) =>
            `<span style="display:inline-block;margin:3px 6px 3px 0;padding:5px 12px;border-radius:999px;background:#FFF0E5;border:1px solid #F3CFB6;color:#9A2420;font-size:12px;font-weight:600;">${escapeHtml(interest)}</span>`,
        )
        .join("")
    : "";

  const nextStepsHtml = theme.nextSteps
    .map(
      (step, index) => `
      <tr>
        <td width="28" valign="top" style="padding:4px 0;">
          <span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;border-radius:999px;background:#F0900B;color:#FFFFFF;font-size:11px;font-weight:700;">${index + 1}</span>
        </td>
        <td valign="top" style="padding:4px 0 6px 4px;font-size:13.5px;line-height:1.6;color:#4A423F;">
          ${escapeHtml(step)}
        </td>
      </tr>`,
    )
    .join("");

  const highlightBoxHtml = theme.highlightBox
    ? `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0 0;background:#FFF7EE;border:1px solid #F3D4B4;border-left:4px solid #F0900B;border-radius:10px;">
        <tr>
          <td style="padding:14px 16px;">
            <p style="margin:0 0 4px;font-size:13px;font-weight:700;color:#8D1B22;">${escapeHtml(theme.highlightBox.title)}</p>
            <p style="margin:0;font-size:12.5px;line-height:1.6;color:#574B45;">${escapeHtml(theme.highlightBox.body)}</p>
          </td>
        </tr>
      </table>`
    : "";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeHeadline}</title>
</head>
<body style="margin:0;padding:0;background-color:#F8EFE9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,Helvetica,sans-serif;color:#282321;-webkit-font-smoothing:antialiased;">
  <!-- Hidden Preheader -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    ${safePreheader}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F8EFE9;padding:24px 12px;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#FFFFFF;border:1px solid #EEDBD0;border-radius:18px;overflow:hidden;box-shadow:0 12px 32px rgba(92,42,30,0.08);">
          <!-- Top Brand Accent Bar -->
          <tr>
            <td style="height:5px;background:linear-gradient(90deg,#A70F24 0%,#D23C4D 52%,#F0900B 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Clean Logo Header -->
          <tr>
            <td align="left" style="padding:20px 28px;background-color:#FFFFFF;border-bottom:1px solid #F5E7DE;">
              ${
                logoBase64
                  ? `<a href="${escapeHtml(siteConfig.url)}" target="_blank" style="text-decoration:none;"><img src="cid:hrdyasara-logo" alt="HrdyaSara Foundation" width="164" style="display:block;height:auto;max-width:164px;border:0;outline:none;" /></a>`
                  : `<span style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:#A70F24;">HrdyaSara Foundation</span>`
              }
            </td>
          </tr>

          ${
            bannerBase64
              ? `<!-- Personalized Hero Image -->
          <tr>
            <td style="padding:0;background-color:#261614;">
              <img src="cid:email-banner" alt="${escapeHtml(theme.bannerAlt)}" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0;outline:none;" />
            </td>
          </tr>`
              : ""
          }

          <!-- Main Personalized Content -->
          <tr>
            <td style="padding:30px 28px 24px;background-color:#FFFFFF;">
              <h1 style="margin:0 0 14px;font-family:Georgia,'Times New Roman',serif;font-size:24px;line-height:1.3;font-weight:700;color:#231C1A;">
                ${safeHeadline}
              </h1>

              <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#3E3633;">
                Dear ${safeFirstName},
              </p>

              <p style="margin:0 0 14px;font-size:14.5px;line-height:1.7;color:#4C4340;">
                ${safeIntro}
              </p>

              <p style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#625651;">
                ${safePersonalNote}
              </p>

              <!-- Submission Summary Box -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#FFFBF8;border:1px solid #F1DFD3;border-radius:14px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <p style="margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:1.1px;text-transform:uppercase;color:#A70F24;">
                      Your Submission Details
                    </p>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:13.5px;line-height:1.6;color:#3E3633;">
                      <tr>
                        <td width="110" valign="top" style="padding:4px 8px 4px 0;font-weight:600;color:#6F5E57;">Name</td>
                        <td valign="top" style="padding:4px 0;color:#231C1A;">${safeFullName}</td>
                      </tr>
                      <tr>
                        <td width="110" valign="top" style="padding:4px 8px 4px 0;font-weight:600;color:#6F5E57;">Email</td>
                        <td valign="top" style="padding:4px 0;color:#231C1A;">${safeEmail}</td>
                      </tr>
                      <tr>
                        <td width="110" valign="top" style="padding:4px 8px 4px 0;font-weight:600;color:#6F5E57;">Phone</td>
                        <td valign="top" style="padding:4px 0;color:#231C1A;">${safePhone}</td>
                      </tr>
                      ${
                        interestPillsHtml
                          ? `<tr>
                        <td width="110" valign="top" style="padding:8px 8px 4px 0;font-weight:600;color:#6F5E57;">Interests</td>
                        <td valign="top" style="padding:6px 0 4px;">${interestPillsHtml}</td>
                      </tr>`
                          : ""
                      }
                      ${
                        safeMessage
                          ? `<tr>
                        <td width="110" valign="top" style="padding:8px 8px 4px 0;font-weight:600;color:#6F5E57;">Message</td>
                        <td valign="top" style="padding:8px 0 4px;color:#2E2725;">${safeMessage}</td>
                      </tr>`
                          : ""
                      }
                    </table>
                  </td>
                </tr>
              </table>

              ${highlightBoxHtml}

              <!-- What Happens Next -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 0;">
                <tr>
                  <td>
                    <p style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-size:16px;font-weight:700;color:#231C1A;">
                      ${escapeHtml(theme.nextStepsTitle)}
                    </p>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      ${nextStepsHtml}
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Primary CTA Button -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0 6px;">
                <tr>
                  <td align="left">
                    <a href="${escapeHtml(ctaUrl)}" target="_blank" style="display:inline-block;padding:12px 24px;border-radius:999px;background-color:#D23C4D;color:#FFFFFF;font-size:13.5px;font-weight:700;text-decoration:none;">
                      ${escapeHtml(theme.ctaLabel)} &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Warm Sign-off -->
              <p style="margin:24px 0 2px;font-size:14px;color:#4C4340;">
                With warmth and gratitude,
              </p>
              <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:16px;font-weight:700;color:#A70F24;">
                Team HrdyaSara Foundation
              </p>
              <p style="margin:4px 0 0;font-size:12.5px;font-style:italic;color:#85756D;">
                &ldquo;Understanding beyond what we can see.&rdquo;
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 28px;background-color:#FFF8F4;border-top:1px solid #F1DFD3;text-align:center;font-size:12px;line-height:1.65;color:#6E5F58;">
              <p style="margin:0 0 4px;font-weight:700;color:#3E332E;">
                ${escapeHtml(siteConfig.name)}
              </p>
              <p style="margin:0 0 4px;">
                ${escapeHtml(siteConfig.contact.fullAddress)}
              </p>
              <p style="margin:0 0 6px;">
                <a href="tel:+919873204215" style="color:#A70F24;text-decoration:none;font-weight:600;">${escapeHtml(siteConfig.contact.phone)}</a>
                &nbsp;&bull;&nbsp;
                <a href="mailto:contact@hrdyasara.org" style="color:#A70F24;text-decoration:none;font-weight:600;">contact@hrdyasara.org</a>
                &nbsp;&bull;&nbsp;
                <a href="${escapeHtml(siteConfig.url)}" target="_blank" style="color:#A70F24;text-decoration:none;font-weight:600;">hrdyasara.org</a>
              </p>
              <p style="margin:0;font-size:11px;color:#8B7B74;">
                80G Unique Registration No.: ${escapeHtml(siteConfig.registrationNumber)}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();

  const text = [
    theme.headline(params.firstName),
    "",
    `Dear ${params.firstName},`,
    "",
    theme.intro,
    "",
    theme.personalNote(params),
    "",
    "--- Your Submission Details ---",
    `Form: ${theme.formLabel}`,
    `Name: ${fullName}`,
    `Email: ${params.email}`,
    `Phone: ${params.phone || "Not provided"}`,
    params.interests.length
      ? `Interests: ${params.interests.join(", ")}`
      : "",
    params.message ? `\nMessage:\n${params.message}` : "",
    "",
    `--- ${theme.nextStepsTitle} ---`,
    ...theme.nextSteps.map((s, i) => `${i + 1}. ${s}`),
    "",
    `${theme.ctaLabel}: ${ctaUrl}`,
    "",
    "With warmth and gratitude,",
    "Team HrdyaSara Foundation",
    '"Understanding beyond what we can see."',
    "",
    `${siteConfig.name}`,
    `${siteConfig.contact.fullAddress} | ${siteConfig.contact.phone}`,
    `80G Unique Registration No.: ${siteConfig.registrationNumber}`,
  ]
    .filter(Boolean)
    .join("\n");

  return { html, text, attachments };
}
