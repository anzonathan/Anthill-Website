#!/usr/bin/env bash
# Regenerates all brand assets: SVG -> PNG -> favicons -> zip kit.
# Requires: node, rsvg-convert (brew install librsvg), zip.
set -euo pipefail
cd "$(dirname "$0")/.."
B=public/brand
node scripts/generate-brand-svgs.cjs "$B/svg"
mkdir -p "$B/png"
for v in anthill-mark anthill-mark-reversed anthill-mark-mono-ink anthill-mark-mono-cream anthill-mark-mono-orange; do
  for s in 64 256 512 1024; do rsvg-convert -w $s -h $s "$B/svg/$v.svg" -o "$B/png/$v-$s.png"; done
done
for v in anthill-logo anthill-logo-reversed anthill-logo-mono-ink anthill-logo-mono-cream anthill-logo-stacked anthill-logo-stacked-reversed; do
  rsvg-convert -h 256 "$B/svg/$v.svg" -o "$B/png/$v.png"
  rsvg-convert -h 512 "$B/svg/$v.svg" -o "$B/png/$v@2x.png"
done
for v in ink orange cream; do
  for s in 192 512 1024; do rsvg-convert -w $s -h $s "$B/svg/anthill-icon-$v.svg" -o "$B/png/anthill-icon-$v-$s.png"; done
done
rsvg-convert -w 1200 -h 630 "$B/svg/anthill-og.svg" -o "$B/png/anthill-og.png"
# QR codes -> https://anthillrobotics.vercel.app
node scripts/generate-qr.cjs "$B/qr"
for f in anthill-qr anthill-qr-reversed anthill-qr-plain; do rsvg-convert -w 1024 -h 1024 "$B/qr/$f.svg" -o "$B/qr/$f.png"; done
# Site icons
cp "$B/svg/favicon.svg" public/favicon.svg
rsvg-convert -w 32 -h 32 "$B/svg/anthill-mark.svg" -o public/favicon-32.png
rsvg-convert -w 64 -h 64 "$B/svg/anthill-mark.svg" -o public/favicon.png
rsvg-convert -w 180 -h 180 "$B/svg/anthill-icon-ink.svg" -o public/apple-touch-icon.png
cp "$B/png/anthill-icon-ink-192.png" public/icon-192.png
cp "$B/png/anthill-icon-ink-512.png" public/icon-512.png
cp "$B/png/anthill-og.png" public/og.png
# Theme + kit
cp src/styles/anthill-theme.css "$B/anthill-theme.css"
rm -f "$B/anthill-brand-kit.zip"
(cd "$B" && zip -qr anthill-brand-kit.zip svg png qr anthill-theme.css tokens.json README.md)
echo "Brand kit rebuilt in $B"
