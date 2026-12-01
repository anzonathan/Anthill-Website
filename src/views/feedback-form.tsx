"use client";

import Link from "next/link";
import { useState } from "react";

import { SiteFooter, SiteHeader } from "@/components/site/site-header";
import { Button } from "@/components/ui/button";
import { ACCEPTANCE, OUTCOMES, RATINGS, ROLES, SETUPS, type RatingKey } from "@/lib/feedback";

const textArea =
  "min-h-24 w-full rounded-md border bg-background px-3 py-2 text-sm shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring";
const input =
  "h-9 w-full rounded-md border bg-background px-3 text-sm shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring";

function Choice({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label
          key={o}
          className="flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary/10"
        >
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} required />
          {o}
        </label>
      ))}
    </div>
  );
}

function Section({ title, children, hint }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-3 rounded-xl border p-5">
      <legend className="px-1 text-base font-semibold">{title}</legend>
      {hint ? <p className="text-sm text-muted-foreground">{hint}</p> : null}
      {children}
    </fieldset>
  );
}

export default function FeedbackForm() {
  const [role, setRole] = useState("");
  const [setup, setSetup] = useState("");
  const [task1, setTask1] = useState("");
  const [task2, setTask2] = useState("");
  const [acceptance, setAcceptance] = useState("");
  const [ratings, setRatings] = useState<Partial<Record<RatingKey, number>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (RATINGS.some((r) => !ratings[r.key])) {
      setError("Please give every rating.");
      setState("error");
      return;
    }
    const minutes = String(f.get("task1Minutes") ?? "").trim();
    const payload = {
      consent: f.get("consent") === "on",
      role,
      setup,
      task1,
      task1Minutes: minutes === "" ? null : Number.parseInt(minutes, 10),
      task2,
      task2Prompt: String(f.get("task2Prompt") ?? ""),
      ratings,
      worked: String(f.get("worked") ?? ""),
      problems: String(f.get("problems") ?? ""),
      suggestions: String(f.get("suggestions") ?? ""),
      acceptance,
      website: String(f.get("website") ?? ""),
    };
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const j = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(j.error ?? `Request failed (${res.status})`);
      }
      setState("done");
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <p className="eyebrow text-primary">User trial · SYE3104</p>
        <h1 className="mt-2 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Anthill user trial feedback</h1>

        {state === "done" ? (
          <div className="mt-8 rounded-xl border border-primary/40 bg-primary/5 p-6">
            <h2 className="text-xl font-semibold">Thank you, your feedback is recorded.</h2>
            <p className="mt-2 text-muted-foreground">It is stored anonymously and used only for this course project.</p>
            <Button asChild className="mt-6">
              <Link href="/">Back to Anthill</Link>
            </Button>
          </div>
        ) : (
          <>
            <p className="mt-3 text-muted-foreground">
              Try two short tasks, then tell us how it went. It takes about 5 minutes after the tasks. Participation is
              voluntary and anonymous: do not enter your name, email or registration number.
            </p>

            <form onSubmit={submit} className="mt-8 space-y-6">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

              <Section title="About you">
                <p className="text-sm font-medium">Your role</p>
                <Choice name="role" options={ROLES} value={role} onChange={setRole} />
                <p className="pt-2 text-sm font-medium">How did you try Anthill?</p>
                <Choice name="setup" options={SETUPS} value={setup} onChange={setSetup} />
              </Section>

              <Section
                title="Task 1: install and launch"
                hint="Follow the quickstart in the docs (Installation) and start the app with `uv run anthill up` until the web app opens with a running simulation."
              >
                <Link href="/docs" className="text-sm text-primary underline underline-offset-4" target="_blank">
                  Open the docs
                </Link>
                <p className="text-sm font-medium">Result</p>
                <Choice name="task1" options={OUTCOMES} value={task1} onChange={setTask1} />
                <label className="block space-y-1 pt-2 text-sm font-medium">
                  <span>Roughly how many minutes did it take? (leave blank if you used the developer&apos;s machine)</span>
                  <input name="task1Minutes" type="number" min={0} max={600} inputMode="numeric" className={input} />
                </label>
              </Section>

              <Section
                title="Task 2: command the robots in plain language"
                hint="In New mission choose the 2D simulator, then type a goal such as “send two ants to the north-east corner”. Watch the planned paths and the LLM decision log."
              >
                <p className="text-sm font-medium">Result</p>
                <Choice name="task2" options={OUTCOMES} value={task2} onChange={setTask2} />
                <label className="block space-y-1 pt-2 text-sm font-medium">
                  <span>What did you type? (optional)</span>
                  <input name="task2Prompt" maxLength={500} className={input} />
                </label>
              </Section>

              <Section title="Ratings" hint="1 = strongly disagree, 5 = strongly agree.">
                <div className="space-y-4">
                  {RATINGS.map((r) => (
                    <div key={r.key} className="space-y-2">
                      <p className="text-sm font-medium">{r.label}</p>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <label
                            key={n}
                            className="grid size-10 cursor-pointer place-items-center rounded-md border text-sm has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground"
                          >
                            <input
                              type="radio"
                              className="sr-only"
                              name={r.key}
                              value={n}
                              checked={ratings[r.key] === n}
                              onChange={() => setRatings((p) => ({ ...p, [r.key]: n }))}
                            />
                            {n}
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Section>

              <Section title="Your comments">
                <label className="block space-y-1 text-sm font-medium">
                  <span>What worked well?</span>
                  <textarea name="worked" maxLength={2000} className={textArea} />
                </label>
                <label className="block space-y-1 text-sm font-medium">
                  <span>What problems or errors did you hit?</span>
                  <textarea name="problems" maxLength={2000} className={textArea} />
                </label>
                <label className="block space-y-1 text-sm font-medium">
                  <span>What should be improved?</span>
                  <textarea name="suggestions" maxLength={2000} className={textArea} />
                </label>
              </Section>

              <Section title="Acceptance" hint="Is the toolkit fit for a student or lecturer to start robot simulation work with?">
                <Choice name="acceptance" options={ACCEPTANCE} value={acceptance} onChange={setAcceptance} />
              </Section>

              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" name="consent" required className="mt-1" />
                <span>
                  I took part voluntarily and agree that my anonymous answers may be used in a SYE3104 course project
                  report at Uganda Christian University.
                </span>
              </label>

              {state === "error" ? <p className="text-sm text-destructive">{error}</p> : null}

              <Button type="submit" disabled={state === "sending"} className="w-full sm:w-auto">
                {state === "sending" ? "Sending…" : "Submit feedback"}
              </Button>
            </form>
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
