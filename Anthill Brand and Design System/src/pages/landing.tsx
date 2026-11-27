import {
  IconArrowRight,
  IconBook2,
  IconBroadcast,
  IconCpu,
  IconEye,
  IconHexagons,
  IconRoute,
  IconTerminal2,
} from "@tabler/icons-react";

import { AnthillMark } from "@/components/brand/anthill-logo";
import { SwarmGraphic } from "@/components/brand/swarm-graphic";
import { SiteFooter, SiteHeader } from "@/components/site/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link, useDocumentTitle } from "@/lib/router";

const stages = [
  { id: "01", label: "Simulate", detail: "Model heterogeneous agents and the worlds they move through.", icon: IconHexagons },
  { id: "02", label: "Train", detail: "Optimise colony behaviours with reproducible experiments.", icon: IconCpu },
  { id: "03", label: "Orchestrate", detail: "Deploy missions across mixed fleets from one control plane.", icon: IconRoute },
  { id: "04", label: "Observe", detail: "Read every signal: telemetry, paths, and decisions in real time.", icon: IconEye },
];

const features = [
  {
    title: "Heterogeneous by default",
    text: "Ground, aerial and fixed units share one task language. Modules combine into one dependable system.",
    icon: IconHexagons,
  },
  {
    title: "Ant-colony routing",
    text: "Pheromone-inspired path planning turns local decisions into coordinated, fault-tolerant movement.",
    icon: IconRoute,
  },
  {
    title: "Live observability",
    text: "Every agent, trail and pulse is inspectable. Lime means verified and connected — nothing else.",
    icon: IconBroadcast,
  },
  {
    title: "Built in the open",
    text: "MIT-licensed core, documented APIs, and examples you can run on a laptop before touching hardware.",
    icon: IconBook2,
  },
];

export default function LandingPage() {
  useDocumentTitle("Anthill — Open swarm robotics");
  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="bg-grid pointer-events-none absolute inset-0 text-foreground" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div className="flex flex-col justify-center">
            <Badge variant="outline" className="eyebrow mb-6 w-fit gap-2 bg-background px-3 py-1">
              <span className="size-2 bg-brand-lime" aria-hidden />
              v1.0 · Open-source swarm robotics
            </Badge>
            <h1 className="text-[clamp(3rem,8vw,6.5rem)] leading-[0.88] font-bold tracking-[-0.07em]">
              ONE COLONY.
              <br />
              <span className="text-primary">ENDLESS</span> MOTION.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Anthill is the open framework for deploying heterogeneous robot swarms — from
              simulation and training to orchestration and observability.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="eyebrow h-12 px-6 shadow-brand-ink transition-transform hover:-translate-y-0.5 dark:shadow-none">
                <Link href="/login">
                  Launch demo mode <IconArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="eyebrow h-12 bg-background px-6">
                <Link href="/docs/getting-started">
                  <IconTerminal2 /> Get started
                </Link>
              </Button>
            </div>
            <p className="eyebrow mt-6 text-muted-foreground">For students, labs + industry</p>
          </div>

          {/* Live colony preview */}
          <div className="dark relative min-h-[420px] overflow-hidden border border-brand-ink bg-background text-foreground shadow-brand">
            <div className="absolute inset-0">
              <SwarmGraphic labels={false} />
            </div>
            <div className="absolute top-4 left-4 flex items-center gap-2 border bg-background/90 px-3 py-2">
              <AnthillMark className="size-5 text-foreground" />
              <span className="eyebrow">Warehouse mesh 04</span>
            </div>
            <div className="absolute top-4 right-4 bg-success px-3 py-2 font-mono text-[10px] text-success-foreground">
              ● 128 AGENTS ONLINE
            </div>
            <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 border bg-background/90">
              {[
                ["Coverage", "94.8%"],
                ["Sync latency", "12ms"],
                ["Tasks", "1,284"],
              ].map(([k, v]) => (
                <div key={k} className="border-r p-3 last:border-r-0">
                  <div className="eyebrow text-[10px] text-muted-foreground">{k}</div>
                  <div className="mt-1 text-xl font-bold tracking-tight tabular-nums">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lifecycle */}
      <section id="platform" className="scroll-mt-16 border-b">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <p className="eyebrow text-primary">01 / Platform</p>
              <h2 className="mt-3 text-4xl leading-[0.95] font-bold tracking-[-0.05em] md:text-5xl">
                FROM FIRST MODEL
                <br />
                TO FIELD MISSION.
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground md:justify-self-end">
              One visual grammar connects every stage. Nodes are agents. Lines are decisions.
              Pulses are live events.
            </p>
          </div>
          <ol className="mt-12 grid border-t border-l sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((s) => (
              <li key={s.id} className="group border-r border-b p-6 transition-colors hover:bg-card">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">{s.id}</span>
                  <s.icon className="size-5 text-primary" />
                </div>
                <h3 className="mt-10 text-xl font-bold tracking-tight uppercase">{s.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="eyebrow text-primary">02 / Why Anthill</p>
          <h2 className="mt-3 max-w-2xl text-4xl leading-[0.95] font-bold tracking-[-0.05em] md:text-5xl">
            COMPLEX, NOT COMPLICATED.
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <Card key={f.title} className="gap-4 transition-shadow hover:shadow-brand">
                <CardHeader>
                  <div className="mb-4 grid size-10 place-items-center bg-primary text-primary-foreground">
                    <f.icon className="size-5" />
                  </div>
                  <CardTitle className="text-xl tracking-tight">{f.title}</CardTitle>
                  <CardDescription className="text-base">{f.text}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quickstart */}
      <section className="border-b">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="eyebrow text-primary">03 / Quickstart</p>
            <h2 className="mt-3 text-4xl leading-[0.95] font-bold tracking-[-0.05em] md:text-5xl">
              YOUR FIRST COLONY IN FIVE MINUTES.
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              Spin up a simulated colony, dispatch a mission and watch it converge — no hardware
              needed.
            </p>
            <Button asChild variant="link" className="eyebrow mt-4 px-0">
              <Link href="/docs/getting-started">
                Read the guide <IconArrowRight />
              </Link>
            </Button>
          </div>
          <Card className="dark gap-0 overflow-hidden border-brand-ink bg-background py-0 text-foreground">
            <div className="flex items-center gap-2 border-b px-4 py-3">
              <span className="size-2.5 bg-brand-orange" />
              <span className="size-2.5 bg-brand-amber" />
              <span className="size-2.5 bg-brand-lime" />
              <span className="eyebrow ml-2 text-muted-foreground">terminal</span>
            </div>
            <CardContent className="overflow-x-auto p-5 font-mono text-sm leading-7">
              <div><span className="text-muted-foreground">$</span> pip install anthill</div>
              <div><span className="text-muted-foreground">$</span> anthill init my-colony --template warehouse</div>
              <div><span className="text-muted-foreground">$</span> anthill sim up --agents 32</div>
              <div className="text-brand-lime">✓ colony online · 32/32 agents · sync 11ms</div>
              <div><span className="text-muted-foreground">$</span> anthill mission run sweep.yaml</div>
              <div className="text-brand-amber">→ converging… path_conf 0.984</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Demo CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="eyebrow">Demo mode · no signup</p>
            <h2 className="mt-2 text-4xl leading-[0.95] font-bold tracking-[-0.05em] md:text-6xl">
              MOVE AS ONE.
            </h2>
          </div>
          <Button asChild size="lg" className="eyebrow h-12 bg-brand-ink px-6 text-brand-cream hover:bg-brand-ink/90">
            <Link href="/login">
              Open the control plane <IconArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
