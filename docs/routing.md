# Routing Coding Standard

This document defines the mandatory rules for route structure and route protection in this project.

## All app routes live under `/dashboard`

- Every feature route in this app is a sub-route of `/dashboard` (e.g. `/dashboard/workout/[workoutId]`, `/dashboard/workout/new`).
- **DO NOT** add feature pages at the root of `src/app/` (outside `src/app/dashboard/`). The only routes that may exist outside `/dashboard` are the public auth routes (`/sign-in`, `/sign-up`) documented in [auth.md](./auth.md).
- When adding a new feature area, create it as a folder under `src/app/dashboard/`, not as a new top-level route.

## `/dashboard` and all sub-routes are protected

- Every route under `/dashboard` requires a signed-in user. There is no such thing as a public page under `/dashboard`.
- **DO NOT** rely on client-side redirects, `<Show when="signed-out">`, or manual `userId` checks inside a page/layout to gate access — those are UI conveniences, not protection.

## Route protection is enforced exclusively via middleware

- All route protection is implemented in `src/proxy.ts` using `clerkMiddleware` + `createRouteMatcher`, per [auth.md](./auth.md).
- `isPublicRoute` is an explicit allowlist (`/sign-in(.*)`, `/sign-up(.*)`). Every route not on that allowlist — which in practice means everything under `/dashboard` — is protected by `auth.protect()`.
- **DO NOT** add per-page or per-layout auth checks as a substitute for middleware protection. If a new route needs different access rules, express that by updating `isPublicRoute` in `src/proxy.ts`, not by adding logic elsewhere.
- Because protection happens in middleware before any Server Component runs, pages under `/dashboard` can assume `auth()` (see [auth.md](./auth.md)) will return a signed-in `userId`.

## Summary

| Concern | Rule |
|---|---|
| Route location | All feature routes are sub-routes of `/dashboard` |
| Default access | Every `/dashboard` route is protected (signed-in users only) |
| Where protection is enforced | `clerkMiddleware` + `createRouteMatcher` in `src/proxy.ts` only |
| Adding a public route | Add it explicitly to `isPublicRoute` in `src/proxy.ts` |
