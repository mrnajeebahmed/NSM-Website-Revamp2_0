import { NextResponse } from "next/server";
import { advise, type AdvisorContext, type ChatMessage } from "@/lib/advisor";
import { clientIp, rateLimited } from "@/lib/leads";

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 8000) {
    return NextResponse.json({ error: "That request is too large." }, { status: 413 });
  }
  let body: { messages?: ChatMessage[]; context?: AdvisorContext } | null = null;
  try {
    const parsed = JSON.parse(raw || "null") as { messages?: ChatMessage[]; context?: AdvisorContext } | null;
    body = parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const messages = Array.isArray(body?.messages) ? body.messages : [];
  const safe = messages
    .filter((message) => message && (message.role === "user" || message.role === "assistant") && typeof message.content === "string")
    .slice(-12)
    .map((message) => ({ role: message.role, content: message.content.slice(0, 2000) }));
  if (!safe.some((message) => message.role === "user")) {
    return NextResponse.json({ error: "Send a message to start." }, { status: 400 });
  }
  const ip = clientIp(request.headers.get("x-forwarded-for"));
  if (await rateLimited(`chat:${ip}`, 40)) {
    return NextResponse.json(
      { error: "You've sent quite a few messages. Give it a few minutes, or book a strategy call." },
      { status: 429 },
    );
  }
  const context = (body?.context ?? {}) as AdvisorContext;
  const result = advise(safe, context);
  return NextResponse.json(result);
}
