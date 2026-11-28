"use client";

import { IconArrowRight, IconBrandGithub } from "@tabler/icons-react";

import { AnthillLogo } from "@/components/brand/anthill-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#platform", label: "Platform" },
  { href: "/docs", label: "Docs" },
  { href: "/brand", label: "Brand" },
];

export function SiteHeader({ className }: { className?: string }) {
  const path = usePathname();
  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75",
        className,
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Anthill home">
          <AnthillLogo markClassName="size-7" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "eyebrow text-muted-foreground transition-colors hover:text-primary",
                path.startsWith(l.href) && l.href !== "/#platform" && "text-foreground",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" size="icon" asChild className="hidden sm:inline-flex">
            <a href="https://github.com/anzonathan/Ant-Hill" target="_blank" rel="noreferrer" aria-label="Anthill on GitHub">
              <IconBrandGithub />
            </a>
          </Button>
          <ThemeToggle />
          <Button asChild className="eyebrow h-9 px-4">
            <Link href="/login">
              Try the demo <IconArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="dark bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <AnthillLogo markClassName="size-7" />
          <p className="max-w-xs text-sm text-muted-foreground">
            Open infrastructure for collective intelligence.
          </p>
        </div>
        {[
          { title: "Product", items: [["Live demo", "/login"], ["Platform", "/#platform"], ["Brand system", "/brand"]] },
          { title: "Docs", items: [["Getting started", "/docs/getting-started"], ["Installation", "/docs/installation"], ["Core concepts", "/docs/core-concepts"], ["CLI reference", "/docs/cli"]] },
          { title: "Community", items: [["GitHub", "https://github.com/anzonathan/Ant-Hill"], ["Issues", "https://github.com/anzonathan/Ant-Hill/issues"], ["Contributing", "/docs/contributing-code"], ["Website source", "https://github.com/anzonathan/Anthill-Website"]] },
        ].map((col) => (
          <div key={col.title} className="space-y-3">
            <h3 className="eyebrow text-muted-foreground">{col.title}</h3>
            <ul className="space-y-2 text-sm">
              {col.items.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="hover:text-primary">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 py-5 eyebrow text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <span>Open source · Apache-2.0</span>
          <span>Anthill © {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
