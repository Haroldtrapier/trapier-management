import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { MORGAN_SYSTEM_PROMPT, siteGuide } from '@/lib/morgan-prompt';
import { readBoundedJSON } from '@/lib/request-json';

export const runtime = 'nodejs';

const MODEL = process.env.MORGAN_MODEL?.trim() || 'claude-opus-5-5';
const MAX_HISTORY = 12;
const MAX_MESSAGE_CHARS = 2000;
type ChatMessage = { role: 'user' | 'assistant'; content: string };

// Limit paid requests per instance and bound memory usage.
const hits = new Map<string, { count: number; expires: number }>();
function rateLimited(ip: string) {
  const now = Date.now();
  const record = hits.get(ip);
  if (record && record.expires > now) return ++record.count > 20;
  if (hits.size >= 4096) {
    for (const [key, value] of hits) if (value.expires <= now) hits.delete(key);
    if (hits.size >= 4096) return true;
  }
  hits.set(ip, { count: 1, expires: now + 600_000 });
  return false;
}

export async function POST(request: NextRequest) {
  const parsed = await readBoundedJSON(request, 128_000);
  if (!parsed.ok) return NextResponse.json(
    { error: parsed.status === 413 ? 'Message too long.' : 'Please send a valid question.' },
    { status: parsed.status },
  );
  let history: ChatMessage[];
  try {
    const { messages } = parsed.data as { messages?: unknown };
    if (!Array.isArray(messages)) throw new Error();
    history = messages.slice(-MAX_HISTORY).map((m) => {
      if ((m?.role !== 'user' && m?.role !== 'assistant') || typeof m.content !== 'string'
        || !m.content.trim() || m.content.length > MAX_MESSAGE_CHARS) throw new Error();
      return { role: m.role, content: m.content.trim() };
    });
    while (history[0]?.role === 'assistant') history.shift();
    if (history[history.length - 1]?.role !== 'user') throw new Error();
  } catch {
    return NextResponse.json({ error: 'Please send a valid question.' }, { status: 400 });
  }

  const guide = () => NextResponse.json({
    mode: 'guide',
    reply: siteGuide(history[history.length - 1].content),
  });
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) return guide();
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) return guide();

  try {
    const client = new Anthropic({ apiKey, timeout: 10500, maxRetries: 0 });
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 600,
      system: MORGAN_SYSTEM_PROMPT,
      messages: history,
    });
    if (response.stop_reason !== 'end_turn') {
      console.warn('Morgan incomplete response', response.stop_reason === 'max_tokens' ? 'length' : 'other');
      return guide();
    }
    const reply = response.content.map((part) => part.type === 'text' ? part.text : '').join('\n').trim();
    if (!reply || reply.length > MAX_MESSAGE_CHARS) {
      console.warn('Morgan unavailable: unexpected response length');
      return guide();
    }
    return NextResponse.json({ mode: 'ai', reply });
  } catch (error) {
    // Only locally defined categories and HTTP status codes enter logs.
    const status = error instanceof Anthropic.APIError ? error.status : undefined;
    const detail = error instanceof Error ? error.message : '';
    const reason = /credit balance|billing|payment|purchase credits|funds/i.test(detail) ? 'billing'
      : /model.*(not found|not available|unsupported|access|exist|invalid)|invalid model/i.test(detail) ? 'model'
      : status === 401 ? 'authentication'
      : status === 403 ? 'permission'
      : status === 429 ? 'rate-limited'
      : error instanceof Anthropic.APIConnectionError ? 'network'
      : 'provider';
    console.warn('Morgan fallback', reason, status ?? 'no-response');
    return guide();
  }
}
