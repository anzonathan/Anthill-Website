# Anthill Website

Marketing site, docs, brand system and demo control plane for **Anthill**, an open-source framework for heterogeneous robot swarms.

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · shadcn/ui · pnpm

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build (docs are prerendered)
pnpm typecheck
```

## Routes

| Route | Source |
| --- | --- |
| `/` | `src/views/landing.tsx` |
| `/login` | `src/views/login.tsx` + `src/components/login-form.tsx` (shadcn `login-04`) |
| `/demo` | `src/views/demo-dashboard.tsx` (shadcn `dashboard-01`, demo session) |
| `/docs/[slug]` | `src/app/docs/[slug]/page.tsx`, Markdown in `content/docs/` |
| `/brand` | `src/views/brand-guide.tsx` |

Demo login: `demo@anthill.dev` / `colony-demo`.

## Brand

- Logo: Direction 06 "Modular Colony". React component in `src/components/brand/anthill-logo.tsx`.
- shadcn theme: `src/styles/anthill-theme.css`.
- Exported assets (SVG, PNG, icons, OG card, tokens, zip kit): `public/brand/`.
- Rebuild assets: `pnpm brand:build` (needs `rsvg-convert`: `brew install librsvg`).

## Docs

Add a `.md` file to `content/docs/` with frontmatter (`title`, `description`, `category`, `order`). See `/docs/contributing`.

## Layout

```text
content/docs/     Markdown docs
public/brand/     Exported brand kit
scripts/          Brand asset generators
src/app/          Next.js routes, layout, globals.css
src/components/   ui/ (shadcn), brand/, docs/, site/, dashboard blocks
src/views/        Page bodies used by routes
src/lib/          utils, docs loader, demo session
```

`Anthill Brand and Design System/` is the original Figma Make export, kept for reference only.
