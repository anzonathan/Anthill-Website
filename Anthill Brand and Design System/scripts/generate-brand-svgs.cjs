// Generates every Anthill logo SVG (Direction 06 — Modular Colony) with outlined Space Grotesk text.
const fs = require("fs"), path = require("path"), opentype = require("opentype.js");
const OUT = process.argv[2] || path.join(__dirname, "../public/brand/svg"); fs.mkdirSync(OUT, { recursive: true });
const F = (w) => opentype.loadSync(require.resolve(`@fontsource/space-grotesk/files/space-grotesk-latin-${w}-normal.woff`));
const bold = F(700), med = F(500);
const C = { ink: "#181A17", cream: "#F4F0E6", orange: "#FF5A1F", amber: "#FFB000", lime: "#C7F36A" };

// Logo 06 — Modular Colony. 112×112 grid, three pointy-top hex modules, r = 28.
const hex = (cx, cy) => `M${cx} ${cy - 28}L${cx + 24} ${cy - 14}V${cy + 14}L${cx} ${cy + 28}L${cx - 24} ${cy + 14}V${cy - 14}Z`;
const eye = (cx, cy, r = 4) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const HEAD = hex(56, 32), LEFT = hex(28, 79), RIGHT = hex(84, 79), EYES = eye(48, 30) + eye(64, 30);

function markGroup({ body, accent, eyes, knockout }) {
  if (knockout) return `<path fill="${body}" fill-rule="evenodd" d="${HEAD}${EYES}"/><path fill="${body}" d="${LEFT}"/><path fill="${body}" d="${RIGHT}"/>`;
  return `<path fill="${body}" d="${HEAD}"/><path fill="${accent}" d="${LEFT}"/><path fill="${body}" d="${RIGHT}"/><path fill="${eyes}" d="${EYES}"/>`;
}
const svg = (w, h, inner, vb = `0 0 ${w} ${h}`, title = "Anthill") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title>${inner}</svg>\n`;

const variants = {
  "anthill-mark": { body: C.ink, accent: C.orange, eyes: C.cream },
  "anthill-mark-reversed": { body: C.cream, accent: C.orange, eyes: C.ink },
  "anthill-mark-mono-ink": { body: C.ink, knockout: true },
  "anthill-mark-mono-cream": { body: C.cream, knockout: true },
  "anthill-mark-mono-orange": { body: C.orange, knockout: true },
};
const write = (name, s) => fs.writeFileSync(path.join(OUT, name), s);
for (const [n, v] of Object.entries(variants)) write(`${n}.svg`, svg(112, 112, markGroup(v), "0 0 112 112"));

// App icons (square tiles, safe-zone padding)
const tile = (bg, v, pad = 22) => { const s = 512, inner = s - pad * 2 * 4.6; const k = inner / 112, o = (s - 112 * k) / 2;
  return svg(s, s, `<rect width="${s}" height="${s}" fill="${bg}"/><g transform="translate(${o} ${o + 2}) scale(${k})">${markGroup(v)}</g>`); };
write("anthill-icon-ink.svg", tile(C.ink, variants["anthill-mark-reversed"]));
write("anthill-icon-orange.svg", tile(C.orange, { body: C.ink, accent: C.cream, eyes: C.orange }));
write("anthill-icon-cream.svg", tile(C.cream, variants["anthill-mark"]));

// Outlined text
function textPath(font, str, size, x, y, tracking = -0.06) {
  let d = "", cx = x; const glyphs = font.stringToGlyphs(str);
  glyphs.forEach((g, i) => { d += g.getPath(cx, y, size).toPathData(2);
    cx += (g.advanceWidth / font.unitsPerEm) * size + tracking * size;
    if (glyphs[i + 1]) cx += (font.getKerningValue(g, glyphs[i + 1]) / font.unitsPerEm) * size; });
  return { d, width: cx - x - tracking * size };
}
// Horizontal lockup: mark 112 tall, wordmark cap height ≈ 56
function lockup(name, markV, textColor) {
  const size = 80, t = textPath(bold, "ANTHILL", size, 0, 0); const capH = 0.7 * size;
  const gap = 26, W = Math.ceil(112 + gap + t.width + 4), H = 112;
  const ty = 56 + capH / 2;
  const t2 = textPath(bold, "ANTHILL", size, 112 + gap, ty);
  write(`${name}.svg`, svg(W, H, `${markGroup(markV)}<path fill="${textColor}" d="${t2.d}"/>`));
}
lockup("anthill-logo", variants["anthill-mark"], C.ink);
lockup("anthill-logo-reversed", variants["anthill-mark-reversed"], C.cream);
lockup("anthill-logo-mono-ink", variants["anthill-mark-mono-ink"], C.ink);
lockup("anthill-logo-mono-cream", variants["anthill-mark-mono-cream"], C.cream);
// Stacked lockup
function stacked(name, markV, textColor) {
  const size = 64, probe = textPath(bold, "ANTHILL", size, 0, 0); const W = Math.ceil(Math.max(probe.width, 112) + 8);
  const t = textPath(bold, "ANTHILL", size, (W - probe.width) / 2, 112 + 28 + 0.7 * size);
  write(`${name}.svg`, svg(W, Math.ceil(112 + 28 + 0.7 * size + 4), `<g transform="translate(${(W - 112) / 2} 0)">${markGroup(markV)}</g><path fill="${textColor}" d="${t.d}"/>`));
}
stacked("anthill-logo-stacked", variants["anthill-mark"], C.ink);
stacked("anthill-logo-stacked-reversed", variants["anthill-mark-reversed"], C.cream);

// Favicon (small-size optimised: thicker eyes)
write("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 112"><style>.b{fill:${C.ink}}.e{fill:${C.cream}}@media (prefers-color-scheme:dark){.b{fill:${C.cream}}.e{fill:${C.ink}}}</style><path class="b" d="${HEAD}"/><path fill="${C.orange}" d="${LEFT}"/><path class="b" d="${RIGHT}"/><path class="e" d="${eye(47, 30, 5) + eye(65, 30, 5)}"/></svg>\n`);

// Open Graph / social card 1200×630
{
  const W = 1200, H = 630; let g = `<rect width="${W}" height="${H}" fill="${C.ink}"/>`;
  for (let x = 0; x <= W; x += 28) g += `<path d="M${x} 0V${H}" stroke="${C.cream}" stroke-opacity=".06"/>`;
  for (let y = 0; y <= H; y += 28) g += `<path d="M0 ${y}H${W}" stroke="${C.cream}" stroke-opacity=".06"/>`;
  g += `<g transform="translate(72 72) scale(.72)">${markGroup(variants["anthill-mark-reversed"])}</g>`;
  g += `<path fill="${C.cream}" d="${textPath(bold, "ANTHILL", 40, 172, 126).d}"/>`;
  g += `<path fill="${C.cream}" d="${textPath(bold, "ONE COLONY.", 104, 72, 380, -0.065).d}"/>`;
  const l2a = textPath(bold, "ENDLESS", 104, 72, 488, -0.065);
  g += `<path fill="${C.orange}" d="${l2a.d}"/><path fill="${C.cream}" d="${textPath(bold, "MOTION.", 104, 72 + l2a.width + 30, 488, -0.065).d}"/>`;
  g += `<path fill="#A6AAA0" d="${textPath(med, "OPEN-SOURCE SWARM ROBOTICS FRAMEWORK", 22, 72, 566, 0.02).d}"/>`;
  g += `<rect x="1000" y="536" width="128" height="36" fill="${C.lime}"/><path fill="#29410A" d="${textPath(med, "ONLINE", 18, 1028, 561, 0.04).d}"/>`;
  write("anthill-og.svg", svg(W, H, g));
}
console.log(fs.readdirSync(OUT).join("\n"));
