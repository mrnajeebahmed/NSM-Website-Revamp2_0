import { NextResponse } from "next/server";
import { clientIp, clipContext, rateLimited, saveLead } from "@/lib/leads";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(value: unknown, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 8000) {
    return NextResponse.json({ error: "That request is too large." }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(raw || "null");
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const record = body as Record<string, unknown>;
  if (typeof record.website === "string" && record.website.trim()) {
    return NextResponse.json({ reference: "NSM-OK", delivery: "stored" });
  }

  const ip = clientIp(request.headers.get("x-forwarded-for"));
  if (await rateLimited(`lead:${ip}`)) {
    return NextResponse.json({ error: "Please wait a few minutes before sending another request." }, { status: 429 });
  }

  const name = field(record.name, 120);
  const email = field(record.email, 200);
  const company = field(record.company, 160);
  const summary = field(record.summary, 2000);
  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please add your name.";
  if (!emailPattern.test(email)) errors.email = "A valid business email is required.";
  if (!company) errors.company = "Please add your company.";
  if (summary.length < 10) errors.summary = "Please share a short summary of your needs.";
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: Object.values(errors)[0], errors }, { status: 422 });
  }

  try {
    const saved = await saveLead({
      name,
      email,
      company,
      role: field(record.role, 120),
      summary,
      service: field(record.service, 80),
      budget: field(record.budget, 40),
      context: clipContext(record.context),
    });
    return NextResponse.json({ reference: saved.reference, delivery: "stored", emailed: saved.emailed });
  } catch (error) {
    if (error instanceof Error && error.name === "Busy") {
      return NextResponse.json(
        { error: "We're receiving more requests than we can take right now. Email hello@nsmtechnologies.com." },
        { status: 429 },
      );
    }
    return NextResponse.json(
      { error: "We couldn't save your request. Email hello@nsmtechnologies.com." },
      { status: 503 },
    );
  }
}
