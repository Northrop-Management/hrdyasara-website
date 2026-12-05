import { NextResponse } from "next/server";
import { dbQuery } from "@/lib/db";
import { getAdminSession } from "@/lib/adminAuth";
import {
  EVENT_CATEGORIES,
  type CalendarEvent,
  type EventCategory,
} from "@/types/event";

type RouteContext = {
  params: Promise<{ id: string }>;
};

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

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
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

export async function PATCH(request: Request, context: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized. Please sign in as admin." },
      { status: 401 },
    );
  }

  const { id } = await context.params;
  if (!UUID_RE.test(id)) {
    return NextResponse.json(
      { ok: false, error: "Invalid event ID." },
      { status: 400 },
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

  if (!title || !DATE_RE.test(date)) {
    return NextResponse.json(
      { ok: false, error: "Valid title and date (YYYY-MM-DD) are required." },
      { status: 400 },
    );
  }
  if ((startTime && !TIME_RE.test(startTime)) || (endTime && !TIME_RE.test(endTime))) {
    return NextResponse.json(
      { ok: false, error: "Times must be in HH:MM (24h) format." },
      { status: 400 },
    );
  }

  try {
    const result = await dbQuery<EventRow>(
      `
      UPDATE calendar_events
      SET
        title = $1,
        event_date = $2::date,
        start_time = $3,
        end_time = $4,
        location = $5,
        category = $6,
        description = $7,
        updated_at = NOW()
      WHERE id = $8::uuid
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
      [title, date, startTime, endTime, location, category, description, id],
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Event not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({ ok: true, event: mapRow(result.rows[0]) });
  } catch (error) {
    console.error("Failed to update event:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to update event right now." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized. Please sign in as admin." },
      { status: 401 },
    );
  }

  const { id } = await context.params;
  if (!UUID_RE.test(id)) {
    return NextResponse.json(
      { ok: false, error: "Invalid event ID." },
      { status: 400 },
    );
  }

  try {
    const result = await dbQuery(
      `DELETE FROM calendar_events WHERE id = $1::uuid RETURNING id`,
      [id],
    );

    if (result.rowCount === 0) {
      return NextResponse.json(
        { ok: false, error: "Event not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({ ok: true, id });
  } catch (error) {
    console.error("Failed to delete event:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to delete event right now." },
      { status: 500 },
    );
  }
}
