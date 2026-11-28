import "server-only";

import fs from "node:fs";
import path from "node:path";

import GithubSlugger from "github-slugger";

/**
 * Markdown docs loader — Docusaurus-style.
 * Drop a `.md` file in `content/docs/` (flat folder; read at build time, pages are statically generated).
 *
 * Frontmatter (all optional):
 *   title: Page title (falls back to first `# heading`)
 *   description: Shown under the title and in <meta>
 *   category: Sidebar group label (default "Docs")
 *   order: Sort order inside the sidebar (default 999)
 *   slug: URL slug (default: filename without numeric prefix, e.g. `02-getting-started.md` → `getting-started`)
 */
export type DocHeading = { depth: 2 | 3; text: string; id: string };
export type Doc = {
  slug: string;
  title: string;
  description?: string;
  category: string;
  order: number;
  body: string;
  file: string;
  headings: DocHeading[];
};

function readDocs(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const name of fs.readdirSync(path.join(process.cwd(), "content", "docs"))) {
    if (name.endsWith(".md")) out[name] = fs.readFileSync(path.join(process.cwd(), "content", "docs", name), "utf8");
  }
  return out;
}

const files = readDocs();

/** Category order in the sidebar. Unlisted categories are appended alphabetically. */
const CATEGORY_ORDER = ["Introduction", "Guides", "Reference", "Website", "Brand + UI", "Contributing"];

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!m) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    data[line.slice(0, i).trim()] = line
      .slice(i + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
  }
  return { data, body: raw.slice(m[0].length) };
}

function extractHeadings(body: string): DocHeading[] {
  // `body` has its leading H1 removed, so this mirrors exactly what rehype-slug sees.
  const slugger = new GithubSlugger();
  const out: DocHeading[] = [];
  let inFence = false;
  for (const line of body.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/`([^`]+)`/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
    const id = slugger.slug(text); // keeps slug sequence identical to rehype-slug
    if (m[1].length === 2 || m[1].length === 3) out.push({ depth: m[1].length as 2 | 3, text, id });
  }
  return out;
}

export const docs: Doc[] = Object.entries(files)
  .map(([filePath, raw]) => {
    const { data, body } = parseFrontmatter(raw);
    const file = filePath;
    const base = file.replace(/\.md$/, "").split("/").pop()!;
    const h1 = /^#\s+(.+)$/m.exec(body)?.[1];
    return {
      slug: data.slug ?? base.replace(/^\d+[-_]/, ""),
      title: data.title ?? h1 ?? base,
      description: data.description,
      category: data.category ?? "Docs",
      order: Number(data.order ?? 999),
      // The page renders its own title, so drop a leading H1 from the body.
      body: body.replace(/^\s*#\s+.+\n/, ""),
      file,
      headings: [],
    };
  })
  .map((d) => ({ ...d, headings: extractHeadings(d.body) }))
  .sort((a, b) => {
    const ca = CATEGORY_ORDER.indexOf(a.category), cb = CATEGORY_ORDER.indexOf(b.category);
    const ra = ca === -1 ? 99 : ca, rb = cb === -1 ? 99 : cb;
    return ra - rb || a.category.localeCompare(b.category) || a.order - b.order || a.title.localeCompare(b.title);
  });

export const docsByCategory = docs.reduce<{ category: string; items: Doc[] }[]>((acc, d) => {
  const g = acc.find((x) => x.category === d.category);
  if (g) g.items.push(d);
  else acc.push({ category: d.category, items: [d] });
  return acc;
}, []);

export function getDoc(slug: string) {
  return docs.find((d) => d.slug === slug);
}

/** Lightweight index for client-side sidebar search (no full bodies). */
export type DocNavGroup = { category: string; items: { slug: string; title: string; search: string }[] };

export const docsNav: DocNavGroup[] = docsByCategory.map((g) => ({
  category: g.category,
  items: g.items.map((d) => ({
    slug: d.slug,
    title: d.title,
    search: [d.title, d.description ?? "", ...d.headings.map((h) => h.text)].join(" ").toLowerCase(),
  })),
}));
