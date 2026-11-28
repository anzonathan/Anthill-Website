# Anthill brand kit

Logo: **Direction 06 — Modular Colony.** Three hex modules on a 112-unit grid.

## Contents

| Path | Contents |
| --- | --- |
| `svg/anthill-logo*.svg` | Horizontal lockups (primary, reversed, mono ink, mono cream) |
| `svg/anthill-logo-stacked*.svg` | Stacked lockups |
| `svg/anthill-mark*.svg` | Mark only (color, reversed, mono ink / cream / orange) |
| `svg/anthill-icon-*.svg` | Square app icons (ink, orange, cream tiles) |
| `svg/anthill-og.svg` | Social card, 1200×630 |
| `svg/favicon.svg` | Favicon, adapts to dark mode |
| `png/` | Transparent PNG exports, 64–1024 px |
| `qr/anthill-qr*.svg/png` | QR codes for https://anthillrobotics.vercel.app (branded, reversed, plain) |
| `anthill-theme.css` | shadcn/ui (Tailwind v4) theme variables |
| `tokens.json` | Design tokens (W3C DTCG format) |

All SVG text is outlined. No font install is needed.

## Colors

| Name | Hex | Use |
| --- | --- | --- |
| Signal Orange | `#FF5A1F` | Primary action, accent module |
| Worker Amber | `#FFB000` | Highlights |
| Colony Ink | `#181A17` | Core surfaces, text |
| Field Cream | `#F4F0E6` | Canvas |
| Sensor Lime | `#C7F36A` | Live / verified states only |
| Alloy Gray | `#A6AAA0` | Secondary data |

## Rules

- Clear space: 12 grid units on every side.
- Minimum size: 16 px on screen, 8 mm in print.
- On orange backgrounds the accent module turns cream.
- Do not rotate, outline, add shadows, or separate the modules.

## Regenerate

```bash
./scripts/build-brand-kit.sh
```
