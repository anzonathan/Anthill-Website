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
import Link from "next/link";

const stages = [
  { id: "01", label: "Simulate", detail: "Spawn 1–32 robots in the fast 2D simulator, or up to 8 in MuJoCo 3D physics.", icon: IconHexagons },
  { id: "02", label: "Command", detail: "Talk to the swarm through an LLM, or drive any robot with the keyboard.", icon: IconRoute },
  { id: "03", label: "Replay", detail: "Every session is a mission: rewind to any step, branch, save, replay exactly.", icon: IconEye },
  { id: "04", label: "Deploy", detail: "Run the same colony on Hiwonder MasterPi robots over Wi-Fi.", icon: IconCpu },
];

const features = [
  {
    title: "One codebase, any body",
    text: "Point, kiwi, mecanum and differential drives, LeKiwi, MasterPi, or your own URDF: the same code runs in 2D, in MuJoCo and on real robots.",
    icon: IconHexagons,
  },
  {
    title: "Ant-colony routing, and more",
    text: "A*, RRT*, ant colony optimisation, prioritized and conflict-based search, plus an RL benchmark where obstacles move, open and close.",
    icon: IconRoute,
  },
  {
    title: "An LLM you can trust with robots",
    text: "Plain-language commands become checked tool calls. Unknown robots, unreachable targets and invented results are caught in code, not left to the model.",
    icon: IconBroadcast,
  },
  {
    title: "Built in the open",
    text: "Apache-2.0, documented APIs, and offline tests. Everything runs on a laptop CPU before touching hardware.",
    icon: IconBook2,
  },
];

export default function LandingPage() {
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
              v0.1 alpha · Open-source swarm robotics
            </Badge>
            <h1 className="text-[clamp(3rem,8vw,6.5rem)] leading-[0.88] font-bold tracking-[-0.07em]">
              ONE COLONY.
              <br />
              <span className="text-primary">ENDLESS</span> MOTION.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Anthill is an open-source Python framework for robot swarms you command in plain
              language — in a 2D simulator, in MuJoCo, or on real robots.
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
              <span className="eyebrow">Illustration</span>
            </div>
            <div className="absolute top-4 right-4 bg-success px-3 py-2 font-mono text-[10px] text-success-foreground">
              ● SIMULATION
            </div>
            <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 border bg-background/90">
              {[
                ["Sim robots", "1–32"],
                ["Physical robots", "2"],
                ["Planners", "5"],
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
              YOUR FIRST COLONY IN TEN MINUTES.
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              Install with uv, open the web app, and send your first command in plain language —
              no hardware or GPU needed. Works on macOS, Linux and Windows.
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
              <div><span className="text-muted-foreground">$</span> git clone https://github.com/anzonathan/Ant-Hill.git &amp;&amp; cd Ant-Hill</div>
              <div><span className="text-muted-foreground">$</span> uv sync --dev --extra mujoco</div>
              <div><span className="text-muted-foreground">$</span> pnpm -C web install &amp;&amp; pnpm -C web build</div>
              <div><span className="text-muted-foreground">$</span> ollama pull qwen3:1.7b</div>
              <div><span className="text-muted-foreground">$</span> uv run anthill run --web --llm</div>
              <div className="text-brand-lime">Anthill live view: http://127.0.0.1:8000 (Ctrl+C to stop)</div>
              <div><span className="text-muted-foreground">chat&gt;</span> send ant_1 to the top right corner</div>
              <div className="text-brand-amber">✓ ant_1 heading to (11.62, 7.62) as cmd_1</div>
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
