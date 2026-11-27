import Link from "next/link";

import { AnthillMark } from "@/components/brand/anthill-logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-background p-6">
      <div className="max-w-md text-center">
        <AnthillMark className="mx-auto size-14" />
        <p className="eyebrow mt-6 text-primary">404 / signal lost</p>
        <h1 className="mt-2 text-4xl font-bold tracking-[-0.05em]">This trail goes nowhere.</h1>
        <p className="mt-3 text-muted-foreground">The page you asked for isn&apos;t part of the colony.</p>
        <Button asChild className="eyebrow mt-8">
          <Link href="/">Back to base</Link>
        </Button>
      </div>
    </main>
  );
}
