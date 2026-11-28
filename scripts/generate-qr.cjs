// Branded QR codes for the site URL (error correction H, Anthill mark in the centre).
// Usage: node scripts/generate-qr.cjs [outDir] [url]
const QR = require("qrcode"), fs = require("fs"), path = require("path");
const URL_ = process.argv[3] || "https://anthillrobotics.vercel.app";
const OUT = process.argv[2] || path.join(__dirname, "../public/brand/qr");
fs.mkdirSync(OUT, { recursive: true });
const q = QR.create(URL_, { errorCorrectionLevel: "H" });
const n = q.modules.size, d = q.modules.data, quiet = 4, N = n + quiet * 2;
const HEAD = "M56 4L80 18V46L56 60L32 46V18Z", LEFT = "M28 51L52 65V93L28 107L4 93V65Z", RIGHT = "M84 51L108 65V93L84 107L60 93V65Z";
const EYES = "M44 30a4 4 0 1 0 8 0a4 4 0 1 0-8 0ZM60 30a4 4 0 1 0 8 0a4 4 0 1 0-8 0Z";
function build({ bg, fg, accent, eyes }) {
  const logo = Math.round(n * 0.22) | 1, lo = quiet + (n - logo) / 2; // centre knockout, odd module count
  let p = "";
  const finder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (!d[r * n + c] || finder(r, c)) continue;
    const x = c + quiet, y = r + quiet;
    if (x >= lo - 0.5 && x < lo + logo + 0.5 && y >= lo - 0.5 && y < lo + logo + 0.5) continue;
    p += `M${x} ${y}h1v1h-1z`;
  }
  // Finder patterns: brand-style square eyes with orange centres
  let f = "";
  for (const [r, c] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
    const x = c + quiet, y = r + quiet;
    f += `<path fill="${fg}" fill-rule="evenodd" d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="${accent}"/>`;
  }
  const s = (logo - 1.2) / 112, ox = lo + 0.6, oy = lo + 0.6;
  const mark = `<g transform="translate(${ox} ${oy}) scale(${s})"><path fill="${fg}" d="${HEAD}"/><path fill="${accent}" d="${LEFT}"/><path fill="${fg}" d="${RIGHT}"/><path fill="${eyes}" d="${EYES}"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N} ${N}" width="1024" height="1024" shape-rendering="crispEdges" role="img" aria-label="QR code: ${URL_}"><title>${URL_}</title><rect width="${N}" height="${N}" fill="${bg}"/><path fill="${fg}" d="${p}"/>${f}<g shape-rendering="geometricPrecision">${mark}</g></svg>\n`;
}
fs.writeFileSync(path.join(OUT, "anthill-qr.svg"), build({ bg: "#F4F0E6", fg: "#181A17", accent: "#FF5A1F", eyes: "#F4F0E6" }));
fs.writeFileSync(path.join(OUT, "anthill-qr-reversed.svg"), build({ bg: "#181A17", fg: "#F4F0E6", accent: "#FF5A1F", eyes: "#181A17" }));
QR.toString(URL_, { type: "svg", errorCorrectionLevel: "M", margin: 4, color: { dark: "#181A17", light: "#FFFFFF" } }, (e, s) => fs.writeFileSync(path.join(OUT, "anthill-qr-plain.svg"), s));
console.log("version", q.version, "modules", n);
