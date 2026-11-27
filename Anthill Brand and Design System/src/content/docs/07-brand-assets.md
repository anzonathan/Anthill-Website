---
title: Brand assets
description: Logo files, app icons, social cards and the rules for using them.
category: Brand + UI
order: 2
---

The Anthill mark is **Direction 06 — Modular Colony**: three hex modules (a sensing head, an orange action module and a support module) combining into one dependable unit.

## Download

- [Full brand kit (.zip)](/brand/anthill-brand-kit.zip)
- [shadcn theme (.css)](/brand/anthill-theme.css)
- [Design tokens (.json)](/brand/tokens.json)

All files live in `public/brand/`:

```text
public/brand/
├── svg/          # outlined vectors — no font needed
├── png/          # transparent rasters, 64 → 1024 px
├── anthill-theme.css
├── tokens.json
└── anthill-brand-kit.zip
```

## Which file?

| Need | File |
| --- | --- |
| Website header, light background | `svg/anthill-logo.svg` |
| Dark background | `svg/anthill-logo-reversed.svg` |
| Square spaces, posters | `svg/anthill-logo-stacked.svg` |
| Avatars, favicons, small sizes | `svg/anthill-mark.svg` |
| One-colour print, engraving, decals | `svg/anthill-mark-mono-ink.svg` |
| App / PWA icons | `png/anthill-icon-ink-512.png` |
| Link previews (Open Graph) | `png/anthill-og.png` |

## Rules

- **Clear space:** keep 12 grid units (≈ ⅒ of the mark's width) clear on every side.
- **Minimum size:** 16 px on screen, 8 mm in print.
- **Colour:** body is Colony Ink or Field Cream. The accent module is Signal Orange — except on orange backgrounds, where it turns cream.
- **Don't** rotate, outline, add shadows, recolour the eyes orange, or separate the modules.

> [!TIP]
> Regenerate every file from source with `./scripts/build-brand-kit.sh` (needs `rsvg-convert`).
