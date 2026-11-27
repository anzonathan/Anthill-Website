"use client";

import { IconArrowLeft } from "@tabler/icons-react";

import { AnthillLogo } from "@/components/brand/anthill-logo";
import { LoginForm } from "@/components/login-form";
import { ThemeToggle } from "@/components/theme-toggle";
import { DEMO_CREDENTIALS, startDemoSession } from "@/lib/demo-session";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  async function handleLogin({ email, password }: { email: string; password: string }) {
    await new Promise((r) => setTimeout(r, 650));
    if (email.trim().toLowerCase() !== DEMO_CREDENTIALS.email || password !== DEMO_CREDENTIALS.password) {
      return `Demo mode only accepts ${DEMO_CREDENTIALS.email} / ${DEMO_CREDENTIALS.password}.`;
    }
    startDemoSession();
    router.push("/demo");
  }

  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="bg-grid pointer-events-none absolute inset-0 text-foreground" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 md:px-10">
        <Link href="/" className="eyebrow inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
          <IconArrowLeft className="size-4" /> Back
        </Link>
        <Link href="/" aria-label="Anthill home" className="md:hidden">
          <AnthillLogo markClassName="size-6" className="text-lg" />
        </Link>
        <ThemeToggle />
      </div>
      <div className="relative w-full max-w-sm md:max-w-4xl">
        <LoginForm onLogin={handleLogin} />
      </div>
    </div>
  );
}
