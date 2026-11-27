import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * Anthill logo — Direction 06 "Modular Colony".
 * Three hex modules on a 112×112 grid: head (with sensor eyes), accent module, support module.
 *
 * Colors resolve from CSS variables so the mark follows the active theme:
 *   --logo-body   (default: currentColor)
 *   --logo-accent (default: --brand-orange)
 *   --logo-eyes   (default: --background)
 */
const HEAD = "M56 4L80 18V46L56 60L32 46V18Z";
const LEFT = "M28 51L52 65V93L28 107L4 93V65Z";
const RIGHT = "M84 51L108 65V93L84 107L60 93V65Z";
const EYES = "M44 30a4 4 0 1 0 8 0a4 4 0 1 0-8 0ZM60 30a4 4 0 1 0 8 0a4 4 0 1 0-8 0Z";

type MarkVariant = "color" | "mono";

export function AnthillMark({
  variant = "color",
  className,
  title = "Anthill",
  ...props
}: ComponentProps<"svg"> & { variant?: MarkVariant; title?: string }) {
  return (
    <svg
      viewBox="0 0 112 112"
      role="img"
      aria-label={title}
      className={cn("size-8 shrink-0", className)}
      {...props}
    >
      {variant === "mono" ? (
        <>
          <path fill="var(--logo-body, currentColor)" fillRule="evenodd" d={HEAD + EYES} />
          <path fill="var(--logo-body, currentColor)" d={LEFT} />
          <path fill="var(--logo-body, currentColor)" d={RIGHT} />
        </>
      ) : (
        <>
          <path fill="var(--logo-body, currentColor)" d={HEAD} />
          <path fill="var(--logo-accent, var(--brand-orange))" d={LEFT} />
          <path fill="var(--logo-body, currentColor)" d={RIGHT} />
          <path fill="var(--logo-eyes, var(--background))" d={EYES} />
        </>
      )}
    </svg>
  );
}

export function AnthillLogo({
  className,
  markClassName,
  variant = "color",
  ...props
}: ComponentProps<"span"> & { markClassName?: string; variant?: MarkVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[21px] leading-none font-bold tracking-[-0.06em]",
        className,
      )}
      {...props}
    >
      <AnthillMark variant={variant} className={markClassName} title="" aria-hidden />
      <span>ANTHILL</span>
    </span>
  );
}
