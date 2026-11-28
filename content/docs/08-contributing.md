---
title: Writing docs
description: Add or edit a page of these website docs using plain Markdown.
category: Contributing
order: 2
---

Docs are Markdown files in `content/docs/`. Save a file and it appears in the sidebar — no config needed. Pages are prerendered at build time.

## Add a page

Create `content/docs/19-my-page.md`:

```markdown
---
title: My page
description: One sentence shown under the title.
category: Guides
order: 3
---

Intro paragraph.

## A section

Content…
```

| Frontmatter | Default | Effect |
| --- | --- | --- |
| `title` | First `# heading` | Page and sidebar title |
| `description` | — | Lead paragraph |
| `category` | `Docs` | Sidebar group |
| `order` | `999` | Position inside its group |
| `slug` | Filename minus number prefix | URL: `/docs/<slug>` |

Category order is set in `CATEGORY_ORDER` in `src/lib/docs.ts`.

## Supported Markdown

- GitHub Flavored Markdown: tables, task lists, ~~strikethrough~~, autolinks.
- Fenced code blocks with a copy button.
- `##` and `###` headings feed the **On this page** table of contents.
- Links starting with `/` navigate inside the site.
- Callouts:

```markdown
> [!NOTE]
> Plain information.

> [!TIP]
> A helpful shortcut.

> [!WARNING]
> Something to be careful about.
```

> [!TIP]
> Each page has an **Edit this page** link that opens the file on GitHub.
