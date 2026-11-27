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

The website, brand guide, docs and demo are one **Next.js (App Router) + shadcn/ui** app at the repo root. Use **pnpm**.

```bash
pnpm install
pnpm dev        # http://localhost:3000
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
pnpm build      # landing, brand and every docs page are prerendered
pnpm start
```

> [!NOTE]
> Deploys to Vercel with zero config. Set `NEXT_PUBLIC_SITE_URL` so social cards resolve to absolute URLs.
