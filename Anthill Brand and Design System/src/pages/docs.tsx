import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  IconAlertTriangle,
  IconArrowLeft,
  IconArrowRight,
  IconBulb,
  IconCheck,
  IconCopy,
  IconInfoCircle,
  IconMenu2,
  IconPencil,
  IconSearch,
} from "@tabler/icons-react";
import Markdown, { type Components } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { SiteFooter, SiteHeader } from "@/components/site/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { docs, docsByCategory, getDoc, type Doc } from "@/lib/docs";
import { Link, navigate, useDocumentTitle } from "@/lib/router";
import { cn } from "@/lib/utils";

const EDIT_BASE =
  "https://github.com/anzonathan/Anthill-Website/edit/main/Anthill%20Brand%20and%20Design%20System/src/content/docs/";

/* ---------- Sidebar ---------- */

function DocsNav({ current, onNavigate }: { current?: string; onNavigate?: () => void }) {
  const [q, setQ] = useState("");
  const groups = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return docsByCategory;
    return docsByCategory
      .map((g) => ({
        ...g,
        items: g.items.filter((d) =>
          [d.title, d.description, d.body].some((t) => t?.toLowerCase().includes(term)),
        ),
      }))
      .filter((g) => g.items.length);
  }, [q]);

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
      {groups.map((g) => (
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
      {!groups.length && <p className="text-sm text-muted-foreground">No pages match “{q}”.</p>}
    </nav>
  );
}

/* ---------- Table of contents with scroll-spy ---------- */

function Toc({ doc }: { doc: Doc }) {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const els = doc.headings.map((h) => document.getElementById(h.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [doc]);

  if (!doc.headings.length) return null;
  return (
    <div className="space-y-3">
      <h4 className="eyebrow text-muted-foreground">On this page</h4>
      <ul className="space-y-1.5 text-sm">
        {doc.headings.map((h) => (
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

/* ---------- Markdown renderers ---------- */

function CodeBlock({ children, lang }: { children: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="group dark relative my-6 border border-brand-ink bg-background text-foreground">
      <div className="flex items-center justify-between border-b px-4 py-2">
        <span className="eyebrow text-[10px] text-muted-foreground">{lang ?? "text"}</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(children).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            });
          }}
          className="eyebrow inline-flex items-center gap-1 text-[10px] text-muted-foreground hover:text-primary"
          aria-label="Copy code"
        >
          {copied ? <IconCheck className="size-3.5 text-brand-lime" /> : <IconCopy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        <code>{children}</code>
      </pre>
    </div>
  );
}

const ADMONITIONS = {
  NOTE: { icon: IconInfoCircle, cls: "border-foreground/40 bg-muted", label: "Note" },
  TIP: { icon: IconBulb, cls: "border-brand-lime bg-brand-lime/15", label: "Tip" },
  IMPORTANT: { icon: IconInfoCircle, cls: "border-primary bg-primary/8", label: "Important" },
  WARNING: { icon: IconAlertTriangle, cls: "border-brand-amber bg-brand-amber/15", label: "Warning" },
  CAUTION: { icon: IconAlertTriangle, cls: "border-destructive bg-destructive/10", label: "Caution" },
} as const;

function textOf(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) return textOf((node as { props: { children?: ReactNode } }).props.children);
  return "";
}

const components: Components = {
  h2: ({ children, id }) => (
    <h2 id={id} className="group mt-12 mb-4 scroll-mt-24 border-b pb-2 text-2xl font-bold tracking-tight">
      <a href={`#${id}`} className="no-underline">
        {children}
        <span className="ml-2 text-primary opacity-0 group-hover:opacity-100">#</span>
      </a>
    </h2>
  ),
  h3: ({ children, id }) => (
    <h3 id={id} className="group mt-8 mb-3 scroll-mt-24 text-lg font-semibold tracking-tight">
      <a href={`#${id}`}>
        {children}
        <span className="ml-2 text-primary opacity-0 group-hover:opacity-100">#</span>
      </a>
    </h3>
  ),
  h4: ({ children, id }) => <h4 id={id} className="mt-6 mb-2 scroll-mt-24 font-semibold">{children}</h4>,
  p: ({ children }) => <p className="my-4 leading-7">{children}</p>,
  a: ({ href = "", children }) => {
    const internal = href.startsWith("/");
    return internal ? (
      <Link href={href} className="font-medium text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">
        {children}
      </Link>
    ) : (
      <a href={href} target={href.startsWith("#") ? undefined : "_blank"} rel="noreferrer" className="font-medium underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">
        {children}
      </a>
    );
  },
  ul: ({ children }) => <ul className="my-4 ml-6 list-disc space-y-2 marker:text-primary">{children}</ul>,
  ol: ({ children }) => <ol className="my-4 ml-6 list-decimal space-y-2 marker:font-mono marker:text-sm marker:text-muted-foreground">{children}</ol>,
  li: ({ children }) => <li className="leading-7 [&>ul]:my-2">{children}</li>,
  hr: () => <hr className="my-10" />,
  img: ({ src, alt }) => <img src={src} alt={alt ?? ""} className="my-6 border" loading="lazy" />,
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto border">
      <table className="w-full text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-muted">{children}</thead>,
  th: ({ children }) => <th className="eyebrow border-b px-4 py-2 text-left">{children}</th>,
  td: ({ children }) => <td className="border-b px-4 py-2 align-top">{children}</td>,
  pre: ({ children }) => {
    const child = Array.isArray(children) ? children[0] : children;
    const props = (child as { props?: { className?: string; children?: ReactNode } })?.props ?? {};
    const lang = /language-(\w+)/.exec(props.className ?? "")?.[1];
    return <CodeBlock lang={lang}>{textOf(props.children).replace(/\n$/, "")}</CodeBlock>;
  },
  code: ({ children, className }) => (
    <code className={cn("bg-muted px-1.5 py-0.5 font-mono text-[0.85em]", className)}>{children}</code>
  ),
  blockquote: ({ children }) => {
    // GitHub-style alerts: > [!NOTE], > [!TIP], > [!WARNING] …
    const raw = textOf(children).trim();
    const m = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/.exec(raw);
    if (!m) return <blockquote className="my-6 border-l-4 border-primary pl-4 text-muted-foreground italic">{children}</blockquote>;
    const kind = ADMONITIONS[m[1] as keyof typeof ADMONITIONS];
    const strip = (node: ReactNode): ReactNode => {
      if (typeof node === "string") return node.replace(/^\s*\[!\w+\]\s*/, "");
      if (Array.isArray(node)) return node.map((n, i) => (i === 0 ? strip(n) : n));
      return node;
    };
    const kids = Array.isArray(children) ? children.filter((c) => c !== "\n") : [children];
    const first = kids[0] as { props?: { children?: ReactNode } } | undefined;
    const cleaned = first?.props
      ? [<p key="0" className="leading-7">{strip(first.props.children)}</p>, ...kids.slice(1)]
      : kids;
    return (
      <div role="note" className={cn("my-6 border p-4 [&_p]:my-1", kind.cls)}>
        <div className="eyebrow mb-1 flex items-center gap-2">
          <kind.icon className="size-4" /> {kind.label}
        </div>
        {cleaned}
      </div>
    );
  },
};

/* ---------- Page ---------- */

export default function DocsPage({ slug }: { slug: string }) {
  const doc = getDoc(slug || docs[0]?.slug);
  const [navOpen, setNavOpen] = useState(false);
  useDocumentTitle(doc ? `${doc.title} — Anthill Docs` : "Not found — Anthill Docs");

  useEffect(() => {
    if (!slug && docs[0]) navigate(`/docs/${docs[0].slug}`, { replace: true });
  }, [slug]);

  useEffect(() => {
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  }, [doc]);

  const i = doc ? docs.indexOf(doc) : -1;
  const prev = i > 0 ? docs[i - 1] : undefined;
  const next = i >= 0 && i < docs.length - 1 ? docs[i + 1] : undefined;

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <SiteHeader />
      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-10 px-4 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-8 xl:grid-cols-[240px_minmax(0,1fr)_200px]">
        <aside className="hidden lg:block">
          <div className="sticky top-16 max-h-[calc(100svh-4rem)] overflow-y-auto py-8 pr-2">
            <DocsNav current={doc?.slug} />
          </div>
        </aside>

        <main className="min-w-0 py-8 lg:py-10">
          <div className="mb-6 flex items-center gap-2 lg:hidden">
            <Sheet open={navOpen} onOpenChange={setNavOpen}>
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
                  <DocsNav current={doc?.slug} onNavigate={() => setNavOpen(false)} />
                </div>
              </SheetContent>
            </Sheet>
            {doc && <span className="eyebrow truncate text-muted-foreground">{doc.category} / {doc.title}</span>}
          </div>

          {doc ? (
            <article className="max-w-3xl">
              <p className="eyebrow text-primary">{doc.category}</p>
              <h1 className="mt-2 text-4xl leading-none font-bold tracking-[-0.05em] md:text-5xl">{doc.title}</h1>
              {doc.description && <p className="mt-4 text-lg text-muted-foreground">{doc.description}</p>}
              <div className="mt-8">
                <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={components}>
                  {doc.body}
                </Markdown>
              </div>

              <div className="mt-12 flex items-center justify-between border-t pt-6">
                <a
                  href={EDIT_BASE + doc.file}
                  target="_blank"
                  rel="noreferrer"
                  className="eyebrow inline-flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <IconPencil className="size-4" /> Edit this page
                </a>
              </div>
              <nav aria-label="Pagination" className="mt-6 grid gap-4 sm:grid-cols-2">
                {prev ? (
                  <Link href={`/docs/${prev.slug}`} className="group border p-4 transition-shadow hover:shadow-brand">
                    <span className="eyebrow flex items-center gap-1 text-muted-foreground"><IconArrowLeft className="size-3.5" /> Previous</span>
                    <span className="mt-1 block font-semibold group-hover:text-primary">{prev.title}</span>
                  </Link>
                ) : <span />}
                {next && (
                  <Link href={`/docs/${next.slug}`} className="group border p-4 text-right transition-shadow hover:shadow-brand">
                    <span className="eyebrow flex items-center justify-end gap-1 text-muted-foreground">Next <IconArrowRight className="size-3.5" /></span>
                    <span className="mt-1 block font-semibold group-hover:text-primary">{next.title}</span>
                  </Link>
                )}
              </nav>
            </article>
          ) : (
            <div className="max-w-xl py-20">
              <p className="eyebrow text-primary">404</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight">Page not found</h1>
              <p className="mt-4 text-muted-foreground">No doc lives at <code className="bg-muted px-1.5">/docs/{slug}</code>.</p>
              <Button asChild className="eyebrow mt-6"><Link href="/docs">Back to docs</Link></Button>
            </div>
          )}
        </main>

        <aside className="hidden xl:block">
          <div className="sticky top-16 py-10">{doc && <Toc doc={doc} />}</div>
        </aside>
      </div>
      <SiteFooter />
    </div>
  );
}
