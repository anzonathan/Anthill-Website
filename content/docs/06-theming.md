---
title: Using the theme
description: Bring the Anthill shadcn/ui theme, fonts and logo into any React app.
category: Brand + UI
order: 1
---

The Anthill theme is a standard **shadcn/ui (Tailwind CSS v4)** theme. Any shadcn component picks up the brand automatically.

## 1. Copy the theme

Copy `src/styles/anthill-theme.css` into your app (also downloadable from the [brand page](/brand#assets)) and import it after Tailwind:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "./anthill-theme.css";
```

Then copy the `@theme inline { … }` block and the `eyebrow` / `bg-grid` utilities from `src/app/globals.css`.

Fonts load with `next/font` in `src/app/layout.tsx` (`Space_Grotesk` → `--font-space-grotesk`, `IBM_Plex_Mono` → `--font-plex-mono`). Outside Next, load them from Google Fonts and point those two variables at the family names.

## 2. Copy the components

| Path | What it is |
| --- | --- |
| `src/components/ui/*` | Stock shadcn components (unchanged) |
| `src/components/brand/anthill-logo.tsx` | `<AnthillMark />` and `<AnthillLogo />` |
| `src/components/brand/swarm-graphic.tsx` | The swarm motif |
| `src/components/login-form.tsx` | Branded `login-04` |
| `src/components/app-sidebar.tsx` and friends | Branded `dashboard-01` |

Keep `components.json` aliases the same (`@/components`, `@/lib/utils`) and the files drop straight in.

## Tokens

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--background` | Field Cream `#F4F0E6` | Colony Ink `#181A17` | Canvas |
| `--primary` | Signal Orange `#FF5A1F` | Signal Orange | Primary action |
| `--warning` | Worker Amber `#FFB000` | Worker Amber | Highlights, demo badges |
| `--success` | Sensor Lime `#C7F36A` | Sensor Lime | Live / verified **only** |
| `--muted-foreground` | `#5C6057` | Alloy Gray `#A6AAA0` | Secondary text |
| `--sidebar` | Colony Ink | `#121411` | App sidebar (always dark) |
| `--radius` | `0rem` | `0rem` | Hard edges everywhere |

Extra utilities: `shadow-brand` (6px orange offset), `shadow-brand-ink`, `eyebrow` (mono uppercase label), `bg-grid` (28px field grid).

## Logo component

```tsx
import { AnthillLogo, AnthillMark } from "@/components/brand/anthill-logo";

<AnthillLogo />                                 // mark + wordmark, inherits text colour
<AnthillMark className="size-10" />             // mark only
<AnthillMark variant="mono" />                  // single colour, eyes knocked out
<AnthillMark className="[--logo-eyes:var(--sidebar)]" /> // match the surface behind it
```

The mark reads three CSS variables: `--logo-body` (default `currentColor`), `--logo-accent` (default orange) and `--logo-eyes` (default `--background`).

## Dark mode

Add the `dark` class to any element to flip that subtree to Colony Ink. The site uses `next-themes` with `attribute="class"` (see `src/components/providers.tsx`).
