"use client";

import { useState, type FormEvent } from "react";
import { IconArrowRight, IconBrandGithub, IconInfoCircle, IconLoader2 } from "@tabler/icons-react";

import { AnthillMark } from "@/components/brand/anthill-logo";
import { SwarmGraphic } from "@/components/brand/swarm-graphic";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { DEMO_CREDENTIALS } from "@/lib/demo-session";
import { cn } from "@/lib/utils";

/**
 * shadcn login-04 block, re-skinned for Anthill.
 * `onLogin` receives the credentials; in demo mode the page accepts the demo pair.
 */
export function LoginForm({
  className,
  onLogin,
  ...props
}: React.ComponentProps<"div"> & {
  onLogin?: (creds: { email: string; password: string }) => Promise<string | void> | string | void;
}) {
  const [email, setEmail] = useState<string>(DEMO_CREDENTIALS.email);
  const [password, setPassword] = useState<string>(DEMO_CREDENTIALS.password);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const result = await onLogin?.({ email, password });
    if (typeof result === "string") setError(result);
    setPending(false);
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden border-foreground p-0 shadow-brand!">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={submit} noValidate>
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <AnthillMark className="mb-2 size-10" />
                <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
                <p className="text-balance text-muted-foreground">
                  Sign in to your Anthill control plane
                </p>
              </div>

              <div className="flex gap-3 border border-dashed border-primary bg-primary/8 p-3 text-sm">
                <IconInfoCircle className="mt-0.5 size-4 shrink-0 text-primary" />
                <p>
                  <span className="font-semibold">Demo mode.</span> Credentials are pre-filled.
                  Data is simulated and resets when you close the tab.
                </p>
              </div>

              <Field data-invalid={!!error || undefined}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={!!error || undefined}
                  required
                />
              </Field>
              <Field data-invalid={!!error || undefined}>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <a href="#" className="ml-auto text-sm underline-offset-2 hover:underline">
                    Forgot your password?
                  </a>
                </div>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={!!error || undefined}
                  aria-describedby={error ? "login-error" : undefined}
                  required
                />
                {error && (
                  <p id="login-error" role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                )}
              </Field>
              <Field>
                <Button type="submit" disabled={pending} className="eyebrow h-10">
                  {pending ? <IconLoader2 className="animate-spin" /> : null}
                  {pending ? "Connecting to colony" : "Enter demo"}
                  {!pending && <IconArrowRight />}
                </Button>
              </Field>
              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                Or continue with
              </FieldSeparator>
              <Field>
                <Button variant="outline" type="button" disabled title="Available in the full product">
                  <IconBrandGithub />
                  GitHub
                </Button>
              </Field>
              <FieldDescription className="text-center">
                Don&apos;t have an account? <a href="#">Request access</a>
              </FieldDescription>
            </FieldGroup>
          </form>
          <div className="dark relative hidden overflow-hidden bg-background text-foreground md:block">
            <SwarmGraphic className="absolute inset-0" labels={false} />
            <div className="absolute inset-x-6 bottom-6 space-y-2">
              <p className="eyebrow text-brand-lime">● Colony online</p>
              <p className="text-3xl leading-[0.95] font-bold tracking-[-0.05em]">
                INTELLIGENCE
                <br />
                IN MOTION.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a> and{" "}
        <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
