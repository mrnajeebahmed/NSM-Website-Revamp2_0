import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { Pool } from "pg";

export type LeadInput = {
  name: string;
  email: string;
  company: string;
  role: string;
  summary: string;
  service: string;
  budget: string;
  context: string;
};

export type StoredLead = LeadInput & { reference: string; at: string };

const MAX_LEADS = 5000;
const HOURLY_CAP = 60;
const PER_IP = 5;
const WINDOW_MS = 15 * 60 * 1000;

const hits = new Map<string, number[]>();
let pool: Pool | null = null;
let schemaReady: Promise<void> | null = null;

export function clientIp(header: string | null) {
  const first = (header || "").split(",")[0]?.trim() || "unknown";
  return first.slice(0, 64);
}

function localLimit(ip: string, limit: number) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= limit) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

let nextCleanup = 0;

export async function rateLimited(key: string, limit = PER_IP) {
  const db = database();
  const bucket = createHash("sha256").update(key).digest("hex");
  if (!db) return localLimit(bucket, limit);

  try {
    const client = await db.connect();
    let discard = false;
    try {
      await client.query("BEGIN");
      // Take the lock before the counting statement gets its snapshot.
      await client.query("SELECT pg_advisory_xact_lock(hashtextextended($1, 0))", [bucket]);
      const result = await client.query(
        `INSERT INTO request_hits (bucket)
         SELECT $1::text WHERE (
           SELECT count(*) FROM request_hits
           WHERE bucket = $1 AND hit_at > statement_timestamp() - $2 * interval '1 millisecond'
         ) < $3`,
        [bucket, WINDOW_MS, limit],
      );
      if (Date.now() >= nextCleanup) {
        await client.query("DELETE FROM request_hits WHERE hit_at <= statement_timestamp() - $1 * interval '1 millisecond'", [WINDOW_MS]);
        nextCleanup = Date.now() + 60000;
      }
      await client.query("COMMIT");
      return result.rowCount === 0;
    } catch (error) {
      discard = true;
      throw error;
    } finally {
      client.release(discard);
    }
  } catch {
    console.warn("Shared request limits unavailable. Using local limits.");
    return localLimit(bucket, limit);
  }
}

export function clipContext(value: unknown) {
  if (!value || typeof value !== "object") return "";
  const source = value as Record<string, unknown>;
  const parts: string[] = [];
  const assessment = source.assessment;
  if (assessment && typeof assessment === "object") {
    const item = assessment as Record<string, unknown>;
    parts.push(`Readiness L${item.level ?? ""} ${item.levelName ?? ""} gate ${item.gate ?? ""}`.trim());
  }
  const project = source.project;
  if (project && typeof project === "object") {
    const item = project as Record<string, unknown>;
    parts.push(`Project ${item.name ?? ""} ${item.pct ?? ""}%`.trim());
  }
  const roi = source.roi;
  if (roi && typeof roi === "object") {
    const item = roi as Record<string, unknown>;
    parts.push(`ROI ${item.annualSavings ?? ""} via ${item.engagement ?? ""}`.trim());
  }
  const blueprint = source.blueprint;
  if (blueprint && typeof blueprint === "object") {
    const item = blueprint as Record<string, unknown>;
    parts.push(`Blueprint ${item.title ?? ""}`.trim());
  }
  return parts.join(" | ").slice(0, 400);
}

function reference() {
  return `NSM-${createHash("sha256").update(`${Date.now()}-${Math.random()}`).digest("hex").slice(0, 6).toUpperCase()}`;
}

function database() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!pool) pool = new Pool({ connectionString: url, max: 3 });
  return pool;
}

async function ensureSchema(db: Pool) {
  if (!schemaReady) {
    schemaReady = db
      .query(`CREATE TABLE IF NOT EXISTS leads (
        id bigserial PRIMARY KEY,
        reference text UNIQUE NOT NULL,
        name text NOT NULL,
        email text NOT NULL,
        company text NOT NULL,
        role text NOT NULL DEFAULT '',
        summary text NOT NULL,
        service text NOT NULL DEFAULT '',
        budget text NOT NULL DEFAULT '',
        context text NOT NULL DEFAULT '',
        created_at timestamptz NOT NULL DEFAULT now()
      )`)
      .then(() => undefined);
  }
  await schemaReady;
}

async function notify(lead: StoredLead) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.LEAD_FROM_EMAIL;
  if (!key || !from) return false;
  const to = process.env.LEAD_TO_EMAIL || "hello@nsmtechnologies.com";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: lead.email,
      subject: `Strategy call ${lead.reference}`,
      text: [
        `Reference: ${lead.reference}`,
        `Name: ${lead.name}`,
        `Email: ${lead.email}`,
        `Company: ${lead.company}`,
        `Role: ${lead.role}`,
        `Service: ${lead.service}`,
        `Budget: ${lead.budget}`,
        "",
        lead.summary,
        "",
        lead.context,
      ].join("\n"),
    }),
  });
  if (!response.ok) console.error("lead email rejected", response.status);
  return response.ok;
}

async function savePostgres(db: Pool, lead: StoredLead) {
  await ensureSchema(db);
  const recent = await db.query(`SELECT count(*)::int AS n FROM leads WHERE created_at > now() - interval '1 hour'`);
  if (Number(recent.rows[0]?.n || 0) >= HOURLY_CAP) {
    const error = new Error("busy");
    error.name = "Busy";
    throw error;
  }
  const total = await db.query(`SELECT count(*)::int AS n FROM leads`);
  if (Number(total.rows[0]?.n || 0) >= MAX_LEADS) {
    await db.query(`DELETE FROM leads WHERE id IN (SELECT id FROM leads ORDER BY created_at ASC LIMIT 1)`);
  }
  await db.query(
    `INSERT INTO leads (reference, name, email, company, role, summary, service, budget, context)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
    [lead.reference, lead.name, lead.email, lead.company, lead.role, lead.summary, lead.service, lead.budget, lead.context],
  );
}

function saveFile(lead: StoredLead) {
  const dir = path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "leads.json");
  const previous = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : [];
  const list = Array.isArray(previous) ? previous.slice(-MAX_LEADS + 1) : [];
  const hourAgo = Date.now() - 60 * 60 * 1000;
  const recent = list.filter((item) => item && typeof item.at === "string" && Date.parse(item.at) > hourAgo).length;
  if (recent >= HOURLY_CAP) {
    const error = new Error("busy");
    error.name = "Busy";
    throw error;
  }
  list.push(lead);
  writeFileSync(file, JSON.stringify(list.slice(-MAX_LEADS), null, 2));
}

export async function saveLead(input: LeadInput) {
  const lead: StoredLead = { ...input, reference: reference(), at: new Date().toISOString() };
  let stored: "database" | "file" | "none" = "none";
  const db = database();
  if (db) {
    try {
      await savePostgres(db, lead);
      stored = "database";
    } catch (error) {
      console.error("lead database write failed", error instanceof Error ? error.message : "error");
    }
  }
  if (stored !== "database") {
    try {
      saveFile(lead);
      stored = "file";
    } catch (error) {
      console.error("lead file write failed", error instanceof Error ? error.message : "error");
    }
  }
  const emailed = await notify(lead).catch((error) => {
    console.error("lead email failed", error instanceof Error ? error.message : "error");
    return false;
  });
  if (!emailed && stored === "none") {
    const error = new Error("unstored");
    error.name = "Unstored";
    throw error;
  }
  return { reference: lead.reference, emailed, stored };
}
