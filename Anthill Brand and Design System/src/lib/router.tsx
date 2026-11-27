import { useEffect, useSyncExternalStore, type ComponentProps, type MouseEvent } from "react";

/**
 * Minimal path router (no dependency) so these pages drop into any host app.
 * When importing into Next.js / React Router, replace <Link> and navigate() with the host equivalents.
 */
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  window.addEventListener("popstate", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("popstate", fn);
  };
};

export function navigate(to: string, { replace = false } = {}) {
  if (replace) history.replaceState(null, "", to);
  else history.pushState(null, "", to);
  listeners.forEach((fn) => fn());
  if (!to.includes("#")) window.scrollTo({ top: 0 });
}

export function usePathname() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => "/",
  );
}

export function Link({ href = "/", onClick, ...props }: ComponentProps<"a">) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const external = /^(https?:|mailto:|#)/.test(href) || props.target === "_blank";
    if (e.defaultPrevented || external || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };
  return <a href={href} onClick={handle} {...props} />;
}

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
