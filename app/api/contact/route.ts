import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import { buildEmail } from "@/lib/email";

export const runtime = "nodejs";

// Simple in-memory limiter: fine for a small site. Use a shared store (e.g. Upstash) if you need strict limits.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ code: "rate_limited" }, { status: 429 });

  const raw = await req.text();
  if (raw.length > 12_000) return NextResponse.json({ code: "too_large" }, { status: 413 });

  let json: unknown;
  try { json = JSON.parse(raw); } catch { return NextResponse.json({ code: "bad_json" }, { status: 400 }); }

  const parsed = enquirySchema.safeParse(json);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) { const k = String(i.path[0] ?? "form"); if (!fieldErrors[k]) fieldErrors[k] = i.message; }
    return NextResponse.json({ code: "invalid", fieldErrors }, { status: 400 });
  }
  const data = parsed.data;

  // Spam checks: honeypot filled, or form submitted impossibly fast. Pretend success so bots learn nothing.
  const tooFast = typeof data.startedAt === "number" && Date.now() - data.startedAt < 2000;
  if (data.website || tooFast) return NextResponse.json({ ok: true });

  if (data.kind === "contact" && data.preferred === "Email" && !data.email) {
    return NextResponse.json({ code: "invalid", fieldErrors: { email: "Please enter your email address so we can reply by email." } }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) return NextResponse.json({ code: "not_configured" }, { status: 503 });

  const { subject, html, text } = buildEmail(data);
  const apiUrl = process.env.RESEND_API_URL ?? "https://api.resend.com/emails"; // override only for local testing
  let res: Response;
  try {
    res = await fetch(apiUrl, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], ...(data.email ? { reply_to: data.email } : {}), subject, html, text }),
    });
  } catch {
    return NextResponse.json({ code: "send_failed" }, { status: 502 });
  }
  if (!res.ok) return NextResponse.json({ code: "send_failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
