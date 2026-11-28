import type { ReactNode } from "react";
import Link from "next/link";
import { IconAlertTriangle, IconBulb, IconInfoCircle } from "@tabler/icons-react";
import Markdown, { type Components } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { CodeBlock } from "@/components/docs/code-block";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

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

type TabGroup = { label: string; body: string };
type DocBlock = string | { tabs: TabGroup[] };

/** Parse `:::tabs` / `== Label` blocks into text and tab groups. */
function parseTabBlocks(source: string): DocBlock[] {
  const lines = source.split("\n");
  const blocks: DocBlock[] = [];
  let text: string[] = [];

  const flushText = () => {
    const value = text.join("\n").trim();
    if (value) blocks.push(value);
    text = [];
  };

  for (let i = 0; i < lines.length; ) {
    if (lines[i].trim() !== ":::tabs") {
      text.push(lines[i]);
      i += 1;
      continue;
    }

    flushText();
    i += 1;
    const tabs: TabGroup[] = [];
    let current: TabGroup | null = null;
    let inFence = false;

    for (; i < lines.length; i += 1) {
      const line = lines[i];
      if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
      if (!inFence && line.trim() === ":::") {
        i += 1;
        break;
      }
      if (!inFence) {
        const match = /^==\s+(.+?)\s*$/.exec(line);
        if (match) {
          if (current) tabs.push({ ...current, body: current.body.replace(/\n$/, "") });
          current = { label: match[1], body: "" };
          continue;
        }
      }
      if (current) current.body += `${line}\n`;
    }

    if (current) tabs.push({ ...current, body: current.body.replace(/\n$/, "") });
    if (tabs.length) blocks.push({ tabs });
  }

  flushText();
  return blocks;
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

function MarkdownBody({ children }: { children: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={components}>
      {children}
    </Markdown>
  );
}

function DocTabs({ tabs }: { tabs: TabGroup[] }) {
  return (
    <Tabs defaultValue={tabs[0].label} className="my-6 gap-3">
      <TabsList variant="line" className="w-full justify-start overflow-x-auto border-b">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.label} value={tab.label} className="flex-none px-3">
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.label} value={tab.label} className="mt-0">
          <MarkdownBody>{tab.body}</MarkdownBody>
        </TabsContent>
      ))}
    </Tabs>
  );
}

/** Server-rendered Markdown with Anthill styling, GFM, heading anchors, callouts and tabs. */
export function DocMarkdown({ children }: { children: string }) {
  return (
    <>
      {parseTabBlocks(children).map((block, i) =>
        typeof block === "string" ? (
          <MarkdownBody key={i}>{block}</MarkdownBody>
        ) : (
          <DocTabs key={i} tabs={block.tabs} />
        ),
      )}
    </>
  );
}
