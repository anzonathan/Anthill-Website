"use client";

import { useId } from "react";

import { cn } from "@/lib/utils";

/** Brand motif: agents (nodes) on decision trails (lines) with live pulses. Inherits color from text. */
export function SwarmGraphic({
  className,
  labels = true,
  animated = true,
}: {
  className?: string;
  labels?: boolean;
  animated?: boolean;
}) {
  const gridId = `swarm-grid-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      viewBox="0 0 720 520"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full text-brand-orange", className)}
    >
      <defs>
        <pattern id={gridId} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="currentColor" strokeWidth=".7" opacity=".16" />
        </pattern>
      </defs>
      <rect width="720" height="520" fill={`url(#${gridId})`} />
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M25 430C154 402 152 245 274 250s122 153 257 102 103-174 174-198" />
        <path d="M17 451c163-10 144-108 258-133 155-34 165 113 316 48 70-30 65-91 123-106" />
        <path d="M51 480c110-26 183-64 225-118 68-87 134 64 264 45 95-14 99-81 161-103" />
      </g>
      <g fill="var(--brand-lime)" stroke="var(--brand-ink)" strokeWidth="3">
        <circle cx="90" cy="401" r="5" />
        <circle cx="197" cy="302" r="5" />
        <circle cx="297" cy="257" r="8" />
        <circle cx="411" cy="341" r="5" />
        <circle cx="537" cy="349" r="8" />
        <circle cx="646" cy="218" r="5" />
      </g>
      <g fill="none" stroke="var(--brand-lime)" strokeDasharray="3 5">
        <circle cx="297" cy="257" r="26" className={animated ? "motion-safe:animate-[spin_14s_linear_infinite] origin-[297px_257px]" : ""} />
        <circle cx="537" cy="349" r="26" className={animated ? "motion-safe:animate-[spin_18s_linear_infinite_reverse] origin-[537px_349px]" : ""} />
      </g>
      {labels && (
        <g fill="currentColor" style={{ fontFamily: "var(--font-mono)" }} fontSize="10" letterSpacing="1">
          <text x="36" y="53">COLONY // ONLINE</text>
          <text x="525" y="490">AGENTS 128 / 128</text>
        </g>
      )}
    </svg>
  );
}
