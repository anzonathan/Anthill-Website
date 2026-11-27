import GithubSlugger from "github-slugger";

/**
 * Markdown docs loader — Docusaurus-style.
 * Drop a `.md` file in `src/content/docs/` (subfolders become nothing special; use `category`).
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

const files = import.meta.glob("../content/docs/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

/** Category order in the sidebar. Unlisted categories are appended alphabetically. */
const CATEGORY_ORDER = ["Introduction", "Guides", "Brand + UI", "Contributing"];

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
  .map(([path, raw]) => {
    const { data, body } = parseFrontmatter(raw);
    const file = path.replace("../content/docs/", "");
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
