import { NextResponse } from "next/server";
import { dbQuery } from "@/lib/db";
import { getAdminSession } from "@/lib/adminAuth";
import {
  EVENT_CATEGORIES,
  type CalendarEvent,
  type EventCategory,
} from "@/types/event";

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

const VALID_CATEGORIES = new Set<string>(EVENT_CATEGORIES.map((c) => c.id));
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function mapRow(row: EventRow): CalendarEvent {
  const category = VALID_CATEGORIES.has(row.category)
    ? (row.category as EventCategory)
    : "other";
  return {
    id: row.id,
    title: row.title,
    date: row.event_date,
    startTime: row.start_time,
    endTime: row.end_time,
    location: row.location,
    category,
    description: row.description,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
  };
}

export async function GET() {
  if (!process.env.DATABASE_URL?.trim()) {
    return NextResponse.json(
      { ok: true, events: [], configured: false },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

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

    return NextResponse.json(
      { ok: true, events: result.rows.map(mapRow), configured: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to fetch events:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to load events right now.", events: [] },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized. Please sign in as admin." },
      { status: 401 },
    );
  }

  if (!process.env.DATABASE_URL?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Database is not configured (DATABASE_URL)." },
      { status: 503 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const title =
    typeof body.title === "string" ? body.title.trim().slice(0, 160) : "";
  const date = typeof body.date === "string" ? body.date.trim() : "";
  const startTime =
    typeof body.startTime === "string" && body.startTime.trim()
      ? body.startTime.trim()
      : null;
  const endTime =
    typeof body.endTime === "string" && body.endTime.trim()
      ? body.endTime.trim()
      : null;
  const location =
    typeof body.location === "string" && body.location.trim()
      ? body.location.trim().slice(0, 200)
      : null;
  const category =
    typeof body.category === "string" && VALID_CATEGORIES.has(body.category)
      ? body.category
      : "other";
  const description =
    typeof body.description === "string"
      ? body.description.trim().slice(0, 2000)
      : "";

  if (!title) {
    return NextResponse.json(
      { ok: false, error: "Event title is required." },
      { status: 400 },
    );
  }
  if (!DATE_RE.test(date)) {
    return NextResponse.json(
      { ok: false, error: "Event date must be in YYYY-MM-DD format." },
      { status: 400 },
    );
  }
  if (startTime && !TIME_RE.test(startTime)) {
    return NextResponse.json(
      { ok: false, error: "Start time must be in HH:MM (24h) format." },
      { status: 400 },
    );
  }
  if (endTime && !TIME_RE.test(endTime)) {
    return NextResponse.json(
      { ok: false, error: "End time must be in HH:MM (24h) format." },
      { status: 400 },
    );
  }

  try {
    const result = await dbQuery<EventRow>(
      `
      INSERT INTO calendar_events (
        title, event_date, start_time, end_time, location, category, description, created_by
      )
      VALUES ($1, $2::date, $3, $4, $5, $6, $7, $8::uuid)
      RETURNING
        id,
        title,
        TO_CHAR(event_date, 'YYYY-MM-DD') AS event_date,
        start_time,
        end_time,
        location,
        category,
        description,
        created_at
      `,
      [title, date, startTime, endTime, location, category, description, session.sub],
    );

    return NextResponse.json(
      { ok: true, event: mapRow(result.rows[0]) },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to create event:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to create event right now." },
      { status: 500 },
    );
  }
}
