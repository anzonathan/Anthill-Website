"use client";

import { useMemo, useState } from "react";

import { SiteHeader } from "@/components/site/site-header";
import { Button } from "@/components/ui/button";
import { ACCEPTANCE, OUTCOMES, RATINGS, type FeedbackRecord } from "@/lib/feedback";

type Export = { exportedAt: string; count: number; responses: FeedbackRecord[] };

const input =
  "h-9 w-full max-w-xs rounded-md border bg-background px-3 text-sm shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring";

function count<T extends string>(rows: FeedbackRecord[], pick: (r: FeedbackRecord) => string, keys: readonly T[]) {
  return keys.map((k) => ({ k, n: rows.filter((r) => pick(r) === k).length }));
}

export default function FeedbackResults() {
  const [key, setKey] = useState("");
  const [data, setData] = useState<Export | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load(e?: React.FormEvent) {
    e?.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/feedback", { headers: { "x-admin-key": key }, cache: "no-store" });
      if (res.status === 401) throw new Error("Wrong admin key.");
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setData((await res.json()) as Export);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load feedback.");
    } finally {
      setLoading(false);
    }
  }

  function download() {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `anthill-feedback-${data.exportedAt.slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const rows = data?.responses ?? [];
  const averages = useMemo(
    () =>
      RATINGS.map((r) => ({
        ...r,
        avg: rows.length ? rows.reduce((s, x) => s + x.ratings[r.key], 0) / rows.length : 0,
      })),
    [rows],
  );

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="eyebrow text-primary">Admin · user trial</p>
        <h1 className="mt-2 text-3xl font-bold tracking-[-0.04em]">Feedback responses</h1>

        <form onSubmit={load} className="mt-6 flex flex-wrap items-center gap-3">
          <input
            type="password"
            placeholder="Admin key"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className={input}
            autoComplete="current-password"
          />
          <Button type="submit" disabled={!key || loading}>
            {loading ? "Loading…" : data ? "Refresh" : "Load responses"}
          </Button>
          {data ? (
            <Button type="button" variant="outline" onClick={download}>
              Export JSON
            </Button>
          ) : null}
        </form>
        {error ? <p className="mt-3 text-sm text-destructive">{error}</p> : null}

        {data ? (
          <div className="mt-8 space-y-8">
            <section className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Responses</p>
                <p className="text-3xl font-bold">{data.count}</p>
              </div>
              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Task 1 / Task 2 completed</p>
                <p className="text-3xl font-bold">
                  {rows.filter((r) => r.task1 === "Completed").length} / {rows.filter((r) => r.task2 === "Completed").length}
                </p>
              </div>
              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Acceptance</p>
                <p className="text-sm">
                  {count(rows, (r) => r.acceptance, ACCEPTANCE)
                    .map((c) => `${c.k}: ${c.n}`)
                    .join(" · ")}
                </p>
              </div>
            </section>

            <section className="rounded-xl border p-4">
              <h2 className="font-semibold">Average ratings (1–5)</h2>
              <ul className="mt-3 space-y-2">
                {averages.map((a) => (
                  <li key={a.key} className="grid grid-cols-[1fr_auto] items-center gap-3 text-sm">
                    <span>{a.label}</span>
                    <span className="font-mono tabular-nums">{rows.length ? a.avg.toFixed(2) : "—"}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">
                Outcomes legend: {OUTCOMES.join(", ")}.
              </p>
            </section>

            <section className="overflow-x-auto rounded-xl border">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-3">Submitted (UTC)</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Setup</th>
                    <th className="p-3">Task 1</th>
                    <th className="p-3">Min</th>
                    <th className="p-3">Task 2</th>
                    <th className="p-3">Overall</th>
                    <th className="p-3">Acceptance</th>
                    <th className="p-3">Problems</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-t align-top">
                      <td className="p-3 font-mono text-xs">{r.submittedAt.replace("T", " ").slice(0, 16)}</td>
                      <td className="p-3">{r.role}</td>
                      <td className="p-3">{r.setup}</td>
                      <td className="p-3">{r.task1}</td>
                      <td className="p-3">{r.task1Minutes ?? "—"}</td>
                      <td className="p-3">{r.task2}</td>
                      <td className="p-3">{r.ratings.overall}</td>
                      <td className="p-3">{r.acceptance}</td>
                      <td className="max-w-xs p-3 text-muted-foreground">{r.problems || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        ) : null}
      </main>
    </div>
  );
}
