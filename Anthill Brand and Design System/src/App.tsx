import { lazy, Suspense } from "react";
import { ThemeProvider } from "next-themes";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { usePathname } from "@/lib/router";
import LandingPage from "@/pages/landing";

// Heavier routes load on demand so the landing page stays light.
const LoginPage = lazy(() => import("@/pages/login"));
const DemoDashboard = lazy(() => import("@/pages/demo-dashboard"));
const DocsPage = lazy(() => import("@/pages/docs"));
const BrandGuide = lazy(() => import("@/pages/brand-guide"));

function Routes() {
  const path = usePathname().replace(/\/+$/, "") || "/";
  if (path === "/login") return <LoginPage />;
  if (path === "/demo") return <DemoDashboard />;
  if (path === "/brand") return <BrandGuide />;
  if (path === "/docs" || path.startsWith("/docs/")) return <DocsPage slug={path.slice(6)} />;
  return <LandingPage />;
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <TooltipProvider>
        <Suspense fallback={<div className="min-h-svh bg-background" />}>
          <Routes />
        </Suspense>
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  );
}
