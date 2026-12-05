import { Pool, type QueryResult, type QueryResultRow } from "pg";

declare global {
  var __hrdyasaraPgPool: Pool | undefined;
  var __hrdyasaraSchemaReady: Promise<void> | undefined;
}

function shouldUseSsl(connectionString: string): boolean {
  const override = process.env.DATABASE_SSL?.trim().toLowerCase();
  if (override === "true") return true;
  if (override === "false") return false;

  if (/[?&]sslmode=(require|verify-ca|verify-full)/i.test(connectionString)) {
    return true;
  }

  try {
    const parsed = new URL(connectionString);
    const host = parsed.hostname.toLowerCase();
    if (host === "localhost" || host === "127.0.0.1" || host === "::1") {
      return false;
    }
    return true;
  } catch {
    return process.env.NODE_ENV === "production";
  }
}

export function getPool(): Pool {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not configured. Set it to your local PostgreSQL or Neon connection string.",
    );
  }

  if (!globalThis.__hrdyasaraPgPool) {
    const useSsl = shouldUseSsl(connectionString);
    globalThis.__hrdyasaraPgPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
      ssl: useSsl ? { rejectUnauthorized: false } : false,
    });
  }

  return globalThis.__hrdyasaraPgPool;
}

const INIT_SCHEMA_SQL = `
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT 'Admin',
  role TEXT NOT NULL DEFAULT 'admin',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS calendar_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  event_date DATE NOT NULL,
  start_time TEXT,
  end_time TEXT,
  location TEXT,
  category TEXT NOT NULL DEFAULT 'other',
  description TEXT NOT NULL DEFAULT '',
  created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_calendar_events_date
  ON calendar_events (event_date ASC, start_time ASC);
`;

export async function ensureDatabaseSchema(): Promise<void> {
  if (!globalThis.__hrdyasaraSchemaReady) {
    globalThis.__hrdyasaraSchemaReady = getPool()
      .query(INIT_SCHEMA_SQL)
      .then(() => undefined)
      .catch((error) => {
        globalThis.__hrdyasaraSchemaReady = undefined;
        throw error;
      });
  }
  await globalThis.__hrdyasaraSchemaReady;
}

export async function dbQuery<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[],
): Promise<QueryResult<T>> {
  await ensureDatabaseSchema();
  return getPool().query<T>(text, params);
}
