import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { MORGAN_SYSTEM_PROMPT } from "@/lib/morgan-prompt";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";

const MODEL = process.env.MORGAN_MODEL || "claude-opus-5-5";
const MAX_HISTORY = 20;
const MAX_MESSAGE_CHARS = 2000;

// Best-effort per-instance rate limit: 20 messages / 10 minutes / IP.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 20;
}

type ChatMessage = { role: "user" | "assistant"; content: string };

const FALLBACK = `I'm having trouble right now. Please reach the team directly at ${SITE.email} or use the contact form at /contact.`;

export async function POST(request: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ reply: FALLBACK, error: "not_configured" }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ reply: "You're sending messages quickly. Please wait a few minutes and try again." }, { status: 429 });
  }

  let history: ChatMessage[];
  try {
    const body = await request.json();
    history = (Array.isArray(body.messages) ? body.messages : [])
      .filter((m: ChatMessage) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .map((m: ChatMessage) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_CHARS) }))
      .slice(-MAX_HISTORY);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // The API requires the conversation to start with a user turn (the widget's greeting is an assistant turn).
  while (history.length && history[0].role === "assistant") history.shift();
  if (!history.length || history[history.length - 1].role !== "user") {
    return NextResponse.json({ error: "Last message must be from the user" }, { status: 400 });
  }

  try {
    const client = new Anthropic();
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 4096,
      system: MORGAN_SYSTEM_PROMPT,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      messages: history,
    });

    if (response.stop_reason === "refusal") {
      return NextResponse.json({ reply: `I can't help with that one. For anything about our services, email ${SITE.email}.` });
    }

    const reply = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();

    return NextResponse.json({ reply: reply || FALLBACK });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      console.error("Morgan rate limited:", error.message);
    } else if (error instanceof Anthropic.APIError) {
      console.error(`Morgan API error ${error.status}:`, error.message);
    } else {
      console.error("Morgan error:", error);
    }
    return NextResponse.json({ reply: FALLBACK }, { status: 502 });
  }
}
