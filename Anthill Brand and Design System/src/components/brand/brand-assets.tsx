import { IconDownload, IconFileZip } from "@tabler/icons-react";

import { AnthillMark } from "@/components/brand/anthill-logo";

const base = `${import.meta.env.BASE_URL}brand`;

/** Construction + usage panel for the selected mark (Direction 06). */
export function SelectedMark() {
  return (
    <div className="mb-16 grid border border-[var(--ink)] lg:grid-cols-[1.3fr_1fr]">
      <div className="relative grid min-h-[380px] place-items-center border-b border-[var(--ink)] bg-[var(--cream)] p-10 lg:border-r lg:border-b-0">
        <svg viewBox="-16 -16 144 144" className="absolute inset-0 m-auto h-[86%] w-[86%]" aria-hidden>
          <g fill="none" stroke="var(--ink)" strokeOpacity=".18" strokeWidth=".4">
            {Array.from({ length: 15 }, (_, i) => (
              <g key={i}>
                <path d={`M${i * 8} -16V128`} />
                <path d={`M-16 ${i * 8}H128`} />
              </g>
            ))}
          </g>
          <g fill="none" stroke="var(--orange)" strokeWidth=".6" strokeDasharray="2 2">
            <rect x="-12" y="-12" width="136" height="136" />
            <circle cx="56" cy="32" r="28" />
            <circle cx="28" cy="79" r="28" />
            <circle cx="84" cy="79" r="28" />
          </g>
        </svg>
        <AnthillMark className="relative size-52 text-[var(--ink)] [--logo-eyes:var(--cream)]" />
        <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase">
          Grid 112u · hex r 28u · gap 8u · clear space 12u
        </span>
      </div>
      <div className="grid grid-rows-3">
        <div className="flex items-center gap-6 border-b border-[var(--ink)] bg-[var(--ink)] p-6 text-[var(--cream)]">
          <AnthillMark className="size-16 [--logo-eyes:var(--ink)]" />
          <div>
            <p className="font-mono text-[10px] uppercase opacity-70">On Colony Ink</p>
            <p className="text-lg font-bold tracking-tight">Reversed</p>
          </div>
        </div>
        <div className="flex items-center gap-6 border-b border-[var(--ink)] bg-[var(--orange)] p-6 text-[var(--ink)]">
          <AnthillMark className="size-16 [--logo-accent:var(--cream)] [--logo-eyes:var(--orange)]" />
          <div>
            <p className="font-mono text-[10px] uppercase opacity-70">On Signal Orange</p>
            <p className="text-lg font-bold tracking-tight">Accent swap — module turns cream</p>
          </div>
        </div>
        <div className="flex items-center gap-6 bg-[var(--cream)] p-6 text-[var(--ink)]">
          <div className="flex items-end gap-3">
            <AnthillMark className="size-4 [--logo-eyes:var(--cream)]" />
            <AnthillMark className="size-6 [--logo-eyes:var(--cream)]" />
            <AnthillMark variant="mono" className="size-10" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase opacity-70">Minimum size</p>
            <p className="text-lg font-bold tracking-tight">16px digital · 8mm print</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const assets = [
  { name: "Primary logo", file: "anthill-logo", bg: "var(--cream)", png: "anthill-logo@2x.png" },
  { name: "Reversed logo", file: "anthill-logo-reversed", bg: "var(--ink)", png: "anthill-logo-reversed@2x.png" },
  { name: "Stacked logo", file: "anthill-logo-stacked", bg: "var(--cream)", png: "anthill-logo-stacked@2x.png" },
  { name: "Mark", file: "anthill-mark", bg: "var(--cream)", png: "anthill-mark-1024.png" },
  { name: "Mark — reversed", file: "anthill-mark-reversed", bg: "var(--ink)", png: "anthill-mark-reversed-1024.png" },
  { name: "Mark — mono ink", file: "anthill-mark-mono-ink", bg: "var(--cream)", png: "anthill-mark-mono-ink-1024.png" },
  { name: "App icon — ink", file: "anthill-icon-ink", bg: "var(--cream)", png: "anthill-icon-ink-1024.png" },
  { name: "App icon — orange", file: "anthill-icon-orange", bg: "var(--cream)", png: "anthill-icon-orange-1024.png" },
  { name: "Social card 1200×630", file: "anthill-og", bg: "var(--ink)", png: "anthill-og.png" },
];

export function BrandAssets() {
  return (
    <section id="assets" className="scroll-mt-20 border-t border-[var(--ink)] px-[4vw] py-24">
      <div className="mb-10 flex gap-4 font-mono text-[11px] uppercase">
        <span>06</span>
        <span>ASSETS + TOKENS</span>
      </div>
      <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
        <h2 className="text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.88] font-bold tracking-[-0.07em]">
          TAKE IT
          <br />
          EVERYWHERE.
        </h2>
        <div className="space-y-4">
          <p className="max-w-lg text-lg">
            Every lockup ships as outlined SVG (no font dependency) and transparent PNG. The
            shadcn theme and design tokens drop straight into the product.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`${base}/anthill-brand-kit.zip`}
              download
              className="inline-flex items-center gap-2 bg-[var(--ink)] px-5 py-3 font-mono text-[11px] font-semibold text-[var(--cream)] uppercase transition-colors hover:bg-[var(--orange)]"
            >
              <IconFileZip className="size-4" /> Full brand kit (.zip)
            </a>
            <a
              href={`${base}/anthill-theme.css`}
              download
              className="inline-flex items-center gap-2 border border-[var(--ink)] px-5 py-3 font-mono text-[11px] font-semibold uppercase hover:bg-[var(--ink)] hover:text-[var(--cream)]"
            >
              <IconDownload className="size-4" /> shadcn theme.css
            </a>
            <a
              href={`${base}/tokens.json`}
              download
              className="inline-flex items-center gap-2 border border-[var(--ink)] px-5 py-3 font-mono text-[11px] font-semibold uppercase hover:bg-[var(--ink)] hover:text-[var(--cream)]"
            >
              <IconDownload className="size-4" /> tokens.json
            </a>
          </div>
        </div>
      </div>
      <div className="grid border-t border-l border-[var(--ink)] sm:grid-cols-2 lg:grid-cols-3">
        {assets.map((a) => (
          <article key={a.file} className="grid grid-rows-[200px_auto] border-r border-b border-[var(--ink)]">
            <div className="grid place-items-center overflow-hidden p-8" style={{ background: a.bg }}>
              <img src={`${base}/svg/${a.file}.svg`} alt={a.name} className="max-h-full max-w-full" loading="lazy" />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-[var(--ink)] bg-[var(--cream)] px-4 py-3">
              <h3 className="text-sm font-semibold">{a.name}</h3>
              <div className="flex gap-2 font-mono text-[10px] uppercase">
                <a className="underline-offset-2 hover:text-[var(--orange)] hover:underline" href={`${base}/svg/${a.file}.svg`} download>
                  SVG
                </a>
                <a className="underline-offset-2 hover:text-[var(--orange)] hover:underline" href={`${base}/png/${a.png}`} download>
                  PNG
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
