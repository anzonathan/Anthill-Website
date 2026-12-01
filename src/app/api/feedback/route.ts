import { randomUUID, timingSafeEqual } from "node:crypto";

import { get, list, put } from "@vercel/blob";
import { NextResponse, type NextRequest } from "next/server";

import { feedbackSchema, type FeedbackRecord } from "@/lib/feedback";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PREFIX = "feedback/";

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
  let cursor: string | undefined;
  do {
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
