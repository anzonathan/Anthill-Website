---
title: Installation
description: Requirements and install options for the framework and the website.
category: Introduction
order: 3
---

## Framework requirements

| Requirement | Version |
| --- | --- |
| Python | 3.11+ |
| OS | macOS, Linux, Windows (WSL2) |
| GPU | Optional — speeds up training |

## Run this website locally

The website, brand guide, docs and demo live in one Vite + React + shadcn/ui project.

```bash
cd "Anthill Brand and Design System"
pnpm install
pnpm dev
```

| Route | Page |
| --- | --- |
| `/` | Landing page |
| `/login` | Demo login (shadcn `login-04`) |
| `/demo` | Demo dashboard (shadcn `dashboard-01`) |
| `/docs` | These docs |
| `/brand` | Brand system |

## Build

```bash
pnpm build      # outputs to dist/
pnpm preview
```

> [!IMPORTANT]
> The site uses path-based routes. Static hosts must rewrite unknown paths to `index.html`. A `vercel.json` with that rewrite is included.
