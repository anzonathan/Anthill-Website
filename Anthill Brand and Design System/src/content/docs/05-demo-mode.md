---
title: Demo mode
description: How the website's demo login and dashboard work, and how to swap them for real auth.
category: Guides
order: 2
---

The demo lets anyone explore the control plane without an account.

## Flow

1. **Landing** (`/`) → *Launch demo mode*.
2. **Login** (`/login`) — the shadcn `login-04` block, re-skinned. Demo credentials are pre-filled.
3. **Dashboard** (`/demo`) — the shadcn `dashboard-01` block with simulated fleet data.

| Field | Value |
| --- | --- |
| Email | `demo@anthill.dev` |
| Password | `colony-demo` |

The session lives in `sessionStorage`, so it ends when the tab closes or you choose **Exit demo**.

## Files

| File | Purpose |
| --- | --- |
| `src/lib/demo-session.ts` | Demo credentials and session helpers |
| `src/components/login-form.tsx` | Branded login form (`onLogin` prop) |
| `src/pages/login.tsx` | Validates demo credentials, then routes to `/demo` |
| `src/pages/demo-dashboard.tsx` | Dashboard layout, redirects to `/login` without a session |
| `src/app/dashboard/data.json` | Simulated fleet table data |

## Moving to real auth

`LoginForm` doesn't know about demo mode. Pass your own handler:

```tsx
<LoginForm
  onLogin={async ({ email, password }) => {
    const res = await signIn(email, password);
    if (!res.ok) return "Invalid email or password."; // shown inline
    router.push("/app");
  }}
/>
```

Then replace `getDemoSession()` in the dashboard page with your auth provider's session hook.

> [!WARNING]
> Demo mode is client-side only. Never put real data behind it.
