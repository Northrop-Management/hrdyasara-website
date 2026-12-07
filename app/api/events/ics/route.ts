import { NextResponse } from "next/server";
import { dbQuery } from "@/lib/db";
import { siteConfig } from "@/lib/siteConfig";
import { EVENT_CATEGORIES } from "@/types/event";

type EventRow = {
  id: string;
  title: string;
  event_date: string;
  start_time: string | null;
  end_time: string | null;
  location: string | null;
  category: string;
  description: string;
  created_at: Date | string;
};

const IST_OFFSET_MINUTES = 330; // Asia/Kolkata is fixed UTC+05:30 (no DST)

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r\n|\r|\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function foldLine(line: string): string {
  const maxBytes = 75;
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= maxBytes) return line;

  const chunks: string[] = [];
  let current = "";
  let currentBytes = 0;

  for (const ch of line) {
    const chBytes = encoder.encode(ch).length;
    const limit = chunks.length === 0 ? maxBytes : maxBytes - 1;
    if (currentBytes + chBytes > limit) {
      chunks.push(current);
      current = ch;
      currentBytes = chBytes;
    } else {
      current += ch;
      currentBytes += chBytes;
    }
  }
  if (current) chunks.push(current);
  return chunks.join("\r\n ");
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function formatUtcStamp(date: Date): string {
  return (
    `${date.getUTCFullYear()}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}` +
    `T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`
  );
}

function addDaysYmd(ymd: string, days: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return `${dt.getUTCFullYear()}${pad2(dt.getUTCMonth() + 1)}${pad2(dt.getUTCDate())}`;
}

function istToUtcDate(ymd: string, hhmm: string, extraDays = 0): Date {
  const [y, m, d] = ymd.split("-").map(Number);
  const [hStr, minStr] = hhmm.split(":");
  const h = Number(hStr) || 0;
  const min = Number(minStr) || 0;
  const utcMs =
    Date.UTC(y, m - 1, d + extraDays, h, min, 0) -
    IST_OFFSET_MINUTES * 60 * 1000;
  return new Date(utcMs);
}

function buildIcs(rows: EventRow[]): string {
  const nowStamp = formatUtcStamp(new Date());
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//HrdyaSara Foundation//Events Calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:HrdyaSara Foundation Events",
    "X-WR-CALDESC:Events, celebrations, and community gatherings by HrdyaSara Foundation.",
    "X-WR-TIMEZONE:Asia/Kolkata",
    "REFRESH-INTERVAL;VALUE=DURATION:PT1H",
    "X-PUBLISHED-TTL:PT1H",
  ];

  for (const row of rows) {
    const compactDate = row.event_date.replace(/-/g, "");
    const createdDate =
      row.created_at instanceof Date ? row.created_at : new Date(row.created_at);
    const dtStamp = Number.isNaN(createdDate.getTime())
      ? nowStamp
      : formatUtcStamp(createdDate);

    const categoryLabel =
      EVENT_CATEGORIES.find((c) => c.id === row.category)?.label ??
      row.category;

    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${row.id}@hrdyasara.org`);
    lines.push(`DTSTAMP:${dtStamp}`);
    lines.push("SEQUENCE:0");

    if (row.start_time) {
      const startUtc = istToUtcDate(row.event_date, row.start_time);
      let endUtc: Date;

      if (row.end_time) {
        const candidateEnd = istToUtcDate(row.event_date, row.end_time);
        endUtc =
          candidateEnd.getTime() <= startUtc.getTime()
            ? istToUtcDate(row.event_date, row.end_time, 1)
            : candidateEnd;
      } else {
        endUtc = new Date(startUtc.getTime() + 60 * 60 * 1000);
      }

      // Universal UTC timestamps work cleanly across Google Calendar, Apple iCalendar, and Outlook 365
      lines.push(`DTSTART:${formatUtcStamp(startUtc)}`);
      lines.push(`DTEND:${formatUtcStamp(endUtc)}`);
    } else {
      lines.push(`DTSTART;VALUE=DATE:${compactDate}`);
      lines.push(`DTEND;VALUE=DATE:${addDaysYmd(row.event_date, 1)}`);
    }

    lines.push(`SUMMARY:${escapeIcsText(row.title)}`);
    if (row.description?.trim()) {
      lines.push(`DESCRIPTION:${escapeIcsText(row.description.trim())}`);
    }
    if (row.location?.trim()) {
      lines.push(`LOCATION:${escapeIcsText(row.location.trim())}`);
    }
    lines.push(`CATEGORIES:${escapeIcsText(categoryLabel)}`);
    lines.push(`URL:${siteConfig.url}/events`);
    lines.push("STATUS:CONFIRMED");
    lines.push("TRANSP:OPAQUE");
    lines.push("END:VEVENT");
  }

  lines.push("END:VCALENDAR");
  return `${lines.map(foldLine).join("\r\n")}\r\n`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const asDownload = searchParams.get("download") === "1";

  let rows: EventRow[] = [];

  if (process.env.DATABASE_URL?.trim()) {
    try {
      const result = await dbQuery<EventRow>(
        `
        SELECT
          id,
          title,
          TO_CHAR(event_date, 'YYYY-MM-DD') AS event_date,
          start_time,
          end_time,
          location,
          category,
          description,
          created_at
        FROM calendar_events
        ORDER BY event_date ASC, COALESCE(start_time, '23:59') ASC, created_at ASC
        `,
      );
      rows = result.rows;
    } catch (error) {
      console.error("Failed to generate events ICS feed:", error);
    }
  }

  const icsBody = buildIcs(rows);

  return new NextResponse(icsBody, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `${asDownload ? "attachment" : "inline"}; filename="hrdyasara-events.ics"`,
      "Cache-Control": "no-cache, max-age=60",
    },
  });
}
