# Data Fetching

## ALL data fetching MUST happen in Server Components

This is a hard rule, no exceptions:

- **ONLY** fetch data from Server Components (`page.tsx`, `layout.tsx`, and any component that is not marked `"use client"`).
- **DO NOT** fetch data via Route Handlers (`src/app/api/**/route.ts`).
- **DO NOT** fetch data from Client Components (`"use client"`), whether via `useEffect`, SWR, React Query, `fetch`, or any other method.
- **DO NOT** introduce any other data-fetching mechanism (Server Actions used purely for reads, tRPC, GraphQL clients, etc.) as a substitute.

If a Client Component needs data, the parent Server Component must fetch it and pass it down as props.

## Database access

- All database queries MUST go through helper functions in `src/data/`.
- Server Components call these helpers — they never query the database directly and never contain raw SQL.
- Helper functions in `src/data/` MUST use Drizzle ORM query builders (`db.select()`, `db.query.*`, etc.).
- **DO NOT** write raw SQL strings (no `sql\`...\``, no raw client queries) anywhere in the app.

## Data isolation is mandatory

A logged-in user must **ONLY** ever be able to access their own data. They must **NEVER** be able to read, list, or otherwise access another user's data.

- Every helper function in `src/data/` that reads or writes user-owned data MUST take the authenticated user's ID and filter/scope every query by it (e.g. `.where(eq(table.userId, userId))`).
- Never trust a user ID passed in from the client (query params, form fields, request body) as the scoping ID for a query — always derive the acting user's ID from the server-side auth session inside the Server Component, and pass that verified ID into the `src/data/` helper.
- There must be no query path in `src/data/` that returns rows without a user-scoping filter, unless the data is explicitly and intentionally global/shared (not user-owned).
