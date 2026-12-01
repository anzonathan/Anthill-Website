import { randomUUID, timingSafeEqual } from "node:crypto";

import { get, list, put } from "@vercel/blob";
import { NextResponse, type NextRequest } from "next/server";

import { feedbackSchema, type FeedbackRecord } from "@/lib/feedback";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PREFIX = "feedback/";

// Optional Google Sheets backend (Apps Script web app). When set, it replaces Vercel Blob.
const SHEETS_URL = process.env.GOOGLE_SHEETS_URL;
const SHEETS_SECRET = process.env.GOOGLE_SHEETS_SECRET ?? "";

async function sheetsSave(record: FeedbackRecord) {
  const res = await fetch(SHEETS_URL!, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ secret: SHEETS_SECRET, record }),
    redirect: "follow",
  });
  const j = (await res.json().catch(() => ({}))) as { ok?: boolean };
  if (!res.ok || !j.ok) throw new Error("Google Sheets save failed");
}

async function sheetsLoad(): Promise<FeedbackRecord[]> {
  const res = await fetch(`${SHEETS_URL}?secret=${encodeURIComponent(SHEETS_SECRET)}`, {
    cache: "no-store",
    redirect: "follow",
  });
  const j = (await res.json()) as { ok?: boolean; responses?: FeedbackRecord[] };
  if (!j.ok) throw new Error("Google Sheets load failed");
  return j.responses ?? [];
}

function authorised(req: NextRequest): boolean {
  const expected = process.env.FEEDBACK_ADMIN_KEY;
  const given = req.headers.get("x-admin-key");
  if (!expected || !given) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(given);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please complete every required field." }, { status: 422 });
  }
  const { website: _honeypot, ...data } = parsed.data;
  const submittedAt = new Date().toISOString();
  const id = randomUUID();
  const record: FeedbackRecord = { id, submittedAt, ...data };

  if (SHEETS_URL) {
    try {
      await sheetsSave(record);
    } catch {
      return NextResponse.json({ error: "Could not save. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ ok: true, id, submittedAt }, { status: 201 });
  }

  await put(`${PREFIX}${submittedAt.replace(/[:.]/g, "-")}-${id}.json`, JSON.stringify(record, null, 2), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
  });
  return NextResponse.json({ ok: true, id, submittedAt }, { status: 201 });
}

export async function GET(req: NextRequest) {
  if (!authorised(req)) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }
  const records: FeedbackRecord[] = [];
  if (SHEETS_URL) {
    try {
      records.push(...(await sheetsLoad()));
    } catch {
      return NextResponse.json({ error: "Could not read Google Sheet" }, { status: 502 });
    }
  }
  let cursor: string | undefined;
  if (!SHEETS_URL) do {
    const page = await list({ prefix: PREFIX, cursor, limit: 1000 });
    for (const blob of page.blobs) {
      const res = await get(blob.pathname, { access: "private", useCache: false });
      if (!res || !("stream" in res) || !res.stream) continue;
      const text = await new Response(res.stream).text();
      try {
        records.push(JSON.parse(text) as FeedbackRecord);
      } catch {
        // Skip a malformed blob rather than fail the whole export.
      }
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  records.sort((a, b) => a.submittedAt.localeCompare(b.submittedAt));
  return NextResponse.json(
    { exportedAt: new Date().toISOString(), count: records.length, responses: records },
    { headers: { "Cache-Control": "no-store" } },
  );
}
