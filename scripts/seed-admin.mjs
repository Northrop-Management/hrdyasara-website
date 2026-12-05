import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { Pool } from "pg";

function loadDotEnv(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadDotEnv(path.join(process.cwd(), ".env.local"));
loadDotEnv(path.join(process.cwd(), ".env"));

function shouldUseSsl(connectionString) {
  const override = process.env.DATABASE_SSL?.trim().toLowerCase();
  if (override === "true") return true;
  if (override === "false") return false;
  if (/[?&]sslmode=(require|verify-ca|verify-full)/i.test(connectionString)) {
    return true;
  }
  try {
    const host = new URL(connectionString).hostname.toLowerCase();
    return host !== "localhost" && host !== "127.0.0.1" && host !== "::1";
  } catch {
    return false;
  }
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

async function main() {
  const connectionString = process.env.DATABASE_URL?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "HrdyaSara Admin";

  if (!connectionString) {
    throw new Error("Missing DATABASE_URL in environment or .env.local");
  }
  if (!email || !password || password.length < 8) {
    throw new Error(
      "Set ADMIN_EMAIL and ADMIN_PASSWORD (min 8 chars) in .env.local or environment.",
    );
  }

  const pool = new Pool({
    connectionString,
    ssl: shouldUseSsl(connectionString) ? { rejectUnauthorized: false } : false,
  });

  try {
    const schemaSql = fs.readFileSync(
      path.join(process.cwd(), "db", "schema.sql"),
      "utf8",
    );
    await pool.query(schemaSql);

    const passwordHash = hashPassword(password);
    await pool.query(
      `
      INSERT INTO admin_users (email, password_hash, name, role, is_active)
      VALUES ($1, $2, $3, 'admin', TRUE)
      ON CONFLICT (email)
      DO UPDATE SET
        password_hash = EXCLUDED.password_hash,
        name = EXCLUDED.name,
        is_active = TRUE,
        updated_at = NOW();
      `,
      [email, passwordHash, name],
    );

    console.log(`Seeded admin user successfully: ${email}`);
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Failed to seed admin user:", err.message);
  process.exit(1);
});
