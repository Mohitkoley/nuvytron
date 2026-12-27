import "server-only";
import { Pool } from "pg";
import type { Lead } from "./leads";

const HOURLY_LIMIT = 5;

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super("DATABASE_URL is not set");
  }
}

const globalForPool = globalThis as unknown as { leadsPool?: Pool };

export function getPool() {
  if (!process.env.DATABASE_URL) throw new DatabaseNotConfiguredError();
  if (!globalForPool.leadsPool) {
    // Serverless instances each hold their own pool, so keep it small.
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 8_000,
    });
    // Without a listener, an idle connection dropped by Neon would crash the process.
    pool.on("error", (err) => console.error("Idle database connection failed", err.message));
    globalForPool.leadsPool = pool;
  }
  return globalForPool.leadsPool;
}

export async function saveLead(lead: Lead): Promise<"saved" | "rate_limited"> {
  const pool = getPool();
  const recent = await pool.query<{ n: number }>(
    "select count(*)::int as n from leads where email = $1 and created_at > now() - interval '1 hour'",
    [lead.email],
  );
  if (recent.rows[0].n >= HOURLY_LIMIT) return "rate_limited";

  await pool.query(
    `insert into leads (kind, name, email, phone, interest, website, message)
     values ($1, $2, $3, $4, $5, $6, $7)`,
    [
      lead.kind,
      lead.name,
      lead.email,
      lead.kind === "contact" ? (lead.phone ?? null) : null,
      lead.kind === "contact" ? (lead.interest ?? null) : null,
      lead.kind === "audit" ? (lead.website ?? null) : null,
      lead.kind === "contact" ? lead.message : null,
    ],
  );
  return "saved";
}
