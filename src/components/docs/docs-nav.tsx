"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { IconMenu2, IconSearch } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { DocHeading, DocNavGroup } from "@/lib/docs";
import { cn } from "@/lib/utils";

export function DocsNav({
  groups,
  current,
  onNavigate,
}: {
  groups: DocNavGroup[];
  current?: string;
  onNavigate?: () => void;
}) {
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return groups;
    return groups
      .map((g) => ({ ...g, items: g.items.filter((d) => d.search.includes(term)) }))
      .filter((g) => g.items.length);
  }, [q, groups]);

  return (
    <nav aria-label="Docs" className="space-y-6">
      <div className="relative">
        <IconSearch className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search docs"
          aria-label="Search docs"
          className="h-9 bg-background pl-8"
        />
      </div>
      {shown.map((g) => (
        <div key={g.category}>
          <h4 className="eyebrow mb-2 text-muted-foreground">{g.category}</h4>
          <ul className="border-l">
            {g.items.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/docs/${d.slug}`}
                  onClick={onNavigate}
                  aria-current={current === d.slug ? "page" : undefined}
                  className={cn(
                    "-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground",
                    current === d.slug && "border-primary font-medium text-foreground",
                  )}
                >
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {!shown.length && <p className="text-sm text-muted-foreground">No pages match “{q}”.</p>}
    </nav>
  );
}

export function MobileDocsNav({
  groups,
  current,
  crumb,
}: {
  groups: DocNavGroup[];
  current?: string;
  crumb?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-6 flex items-center gap-2 lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="sm" className="eyebrow">
            <IconMenu2 /> Menu
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Documentation</SheetTitle>
          </SheetHeader>
          <div className="px-4 pb-6">
            <DocsNav groups={groups} current={current} onNavigate={() => setOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
      {crumb && <span className="eyebrow truncate text-muted-foreground">{crumb}</span>}
    </div>
  );
}

/** "On this page" with scroll-spy. */
export function DocsToc({ headings }: { headings: DocHeading[] }) {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [headings]);

  if (!headings.length) return null;
  return (
    <div className="space-y-3">
      <h4 className="eyebrow text-muted-foreground">On this page</h4>
      <ul className="space-y-1.5 text-sm">
        {headings.map((h) => (
          <li key={h.id} className={h.depth === 3 ? "pl-3" : ""}>
            <a
              href={`#${h.id}`}
              className={cn(
                "block text-muted-foreground transition-colors hover:text-foreground",
                active === h.id && "font-medium text-primary",
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
