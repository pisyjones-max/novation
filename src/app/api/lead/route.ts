import { NextResponse } from "next/server";
import { deliverLead } from "@/lib/leads";
import { clientKey, isRateLimited } from "@/lib/leads/rate-limit";
import { parseLead } from "@/lib/leads/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (isRateLimited(clientKey(request))) {
    return NextResponse.json(
      { ok: false, code: "rate_limited", message: "Слишком много заявок. Попробуйте позже или позвоните нам." },
      { status: 429 },
    );
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 10_000) {
    return NextResponse.json({ ok: false, code: "bad_request", message: "Некорректный запрос" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request", message: "Некорректный запрос" }, { status: 400 });
  }

  const parsed = parseLead(body);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, code: "invalid", message: parsed.error }, { status: 400 });
  }
  if (parsed.spam) return NextResponse.json({ ok: true }); // боту отвечаем «успехом», ничего не отправляя

  const result = await deliverLead(parsed.lead);
  if (result === "not_configured") {
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
  }
  if (result === "failed") {
    return NextResponse.json({ ok: false, code: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
