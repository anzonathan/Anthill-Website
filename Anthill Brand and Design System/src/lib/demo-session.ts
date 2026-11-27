/** Demo-mode session. Swap for real auth when wiring into the product. */
const KEY = "anthill.demo-session";

export type DemoUser = { name: string; email: string; role: string };

export const DEMO_CREDENTIALS = { email: "demo@anthill.dev", password: "colony-demo" } as const;

export const DEMO_USER: DemoUser = {
  name: "Demo Operator",
  email: DEMO_CREDENTIALS.email,
  role: "Swarm operator",
};

export function startDemoSession() {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(DEMO_USER));
  } catch {
    /* storage unavailable: demo still works for this page view */
  }
}

export function getDemoSession(): DemoUser | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as DemoUser) : null;
  } catch {
    return null;
  }
}

export function endDemoSession() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
