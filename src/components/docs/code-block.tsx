"use client";

import { useState } from "react";
import { IconCheck, IconCopy } from "@tabler/icons-react";

export function CodeBlock({ children, lang }: { children: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="group dark relative my-6 border border-brand-ink bg-background text-foreground">
      <div className="flex items-center justify-between border-b px-4 py-2">
        <span className="eyebrow text-[10px] text-muted-foreground">{lang ?? "text"}</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(children).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            });
          }}
          className="eyebrow inline-flex items-center gap-1 text-[10px] text-muted-foreground hover:text-primary"
          aria-label="Copy code"
        >
          {copied ? <IconCheck className="size-3.5 text-brand-lime" /> : <IconCopy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        <code>{children}</code>
      </pre>
    </div>
  );
}
