# Auth Coding Standard

This document defines the mandatory rules for all authentication code in this project. These rules are not guidelines — they are requirements.

## Clerk is the only auth provider

- This app uses **Clerk** (`@clerk/nextjs`) for all authentication and session management.
- **DO NOT** introduce another auth library (NextAuth/Auth.js, Lucia, Supabase Auth, Firebase Auth, custom JWT/session logic, etc.) as a substitute or alongside Clerk.
- **DO NOT** hand-roll login, signup, password reset, or session handling. Use Clerk's prebuilt components and server APIs.

## Middleware

- Route protection is enforced in `src/proxy.ts` via `clerkMiddleware` from `@clerk/nextjs/server`.
- Public (unauthenticated) routes must be declared through `createRouteMatcher(...)` and checked before calling `auth.protect()`. Currently `/sign-in(.*)` and `/sign-up(.*)` are the only public routes.
- **DO NOT** implement route protection with custom checks in individual pages/layouts (e.g. manual redirects based on cookies) — the middleware's `auth.protect()` is the single source of truth for gating access.
- If a new route needs to be public, add it to `isPublicRoute` in `src/proxy.ts` rather than working around the middleware elsewhere.

## Reading the authenticated user in Server Components

- Per [data-fetching.md](./data-fetching.md), all data fetching happens in Server Components — the same applies to reading auth state.
- Use `auth()` from `@clerk/nextjs/server` inside Server Components (`page.tsx`, `layout.tsx`) to get the current `userId`. See `src/app/dashboard/page.tsx` for the reference pattern:

  ```ts
  import { auth } from "@clerk/nextjs/server";

  export default async function Page() {
    const { userId } = await auth();

    if (!userId) {
      return null;
    }

    const data = await getSomethingForUser(userId);
    // ...
  }
  ```

- **DO NOT** call Clerk server APIs (`auth()`, `currentUser()`, etc.) from Client Components (`"use client"`). If a Client Component needs the user ID or user data, the parent Server Component must fetch it and pass it down as props.
- The `userId` returned by `auth()` is the only trusted source of the acting user's identity. Per [data-fetching.md](./data-fetching.md)'s data isolation rule, always derive the scoping user ID from `auth()` server-side — never from a client-supplied value — before passing it into a `src/data/` helper.

## Client-side auth UI

- Use Clerk's prebuilt components for all auth UI: `<ClerkProvider>`, `<SignInButton>`, `<SignUpButton>`, `<UserButton>`, `<Show>`, `<SignIn>`, `<SignUp>` from `@clerk/nextjs`.
- `<ClerkProvider>` wraps the app in `src/app/layout.tsx` and must remain at the root layout level.
- Use Clerk's `<Show when="signed-in">` / `<Show when="signed-out">` to conditionally render UI based on auth state, as done in `src/app/layout.tsx`. **DO NOT** reimplement this conditional logic with custom hooks or client-side session checks.
- Dedicated sign-in/sign-up routes exist at `src/app/sign-in/[[...sign-in]]/page.tsx` and `src/app/sign-up/[[...sign-up]]/page.tsx`, each rendering only Clerk's `<SignIn />` / `<SignUp />` component. **DO NOT** build custom sign-in/sign-up forms.
- Per [ui.md](./ui.md), any surrounding layout/chrome around these Clerk components (containers, spacing) must use shadcn/ui primitives — not bespoke markup.

## Summary

| Concern | Rule |
|---|---|
| Auth provider | Clerk (`@clerk/nextjs`) only — no other auth libraries |
| Route protection | `clerkMiddleware` + `createRouteMatcher` in `src/proxy.ts` |
| Reading user in Server Components | `auth()` from `@clerk/nextjs/server`, never in Client Components |
| Data scoping | Always derive `userId` from `auth()` server-side, never trust client-supplied IDs |
| Auth UI | Clerk prebuilt components only (`ClerkProvider`, `SignIn`, `SignUp`, `UserButton`, `Show`, etc.) |
