import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const metrics = [
  { label: "Agents online", value: "128 / 128", delta: "+8", up: true, note: "Full colony connected", sub: "6 ground · 2 aerial classes" },
  { label: "Mission coverage", value: "94.8%", delta: "+3.1%", up: true, note: "Warehouse mesh 04", sub: "Target 92% this shift" },
  { label: "Sync latency", value: "12 ms", delta: "-4 ms", up: true, note: "Faster than last week", sub: "p95 across all agents" },
  { label: "Path conflicts", value: "17", delta: "+5", up: false, note: "Congestion in aisle C", sub: "Rerouting recommended" },
]

export function SectionCards() {
  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      {metrics.map((m) => {
        const Trend = m.up ? IconTrendingUp : IconTrendingDown
        return (
          <Card key={m.label} className="@container/card">
            <CardHeader>
              <CardDescription className="eyebrow">{m.label}</CardDescription>
              <CardTitle className="text-2xl font-semibold tracking-tight tabular-nums @[250px]/card:text-3xl">
                {m.value}
              </CardTitle>
              <CardAction>
                <Badge variant="outline" className={m.up ? "" : "border-primary text-primary"}>
                  <Trend />
                  {m.delta}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {m.note} <Trend className="size-4" />
              </div>
              <div className="text-muted-foreground">{m.sub}</div>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}
