# Data Mutations

This document defines the mandatory rules for all data mutations in this project. These rules are not guidelines — they are requirements.

## ALL data mutations MUST happen via Server Actions

- Every write to the database (create, update, delete) MUST be performed through a Server Action (`"use server"`).
- **DO NOT** mutate data from Route Handlers (`src/app/api/**/route.ts`).
- **DO NOT** mutate data directly from Client Components (no `fetch` to a route handler, no client-side DB/ORM calls).
- **DO NOT** introduce any other mutation mechanism (tRPC mutations, GraphQL mutations, etc.) as a substitute for Server Actions.

## Server Actions MUST live in colocated `actions.ts` files

- Server Actions MUST be defined in a file named `actions.ts`, colocated with the route/feature that uses them (e.g. `src/app/dashboard/actions.ts`).
- **DO NOT** define Server Actions inline inside components.
- **DO NOT** scatter Server Actions across arbitrarily named files — the file MUST be named `actions.ts`.

## Server Action parameters must be typed, not `FormData`

- Every Server Action MUST declare explicitly typed parameters (e.g. `string`, `number`, or a named object/interface type).
- **DO NOT** type a Server Action parameter as `FormData`. Server Actions must be called with plain typed arguments (e.g. from a client component calling the action directly with values), not by passing a `FormData` object.

```ts
// src/app/dashboard/actions.ts
"use server";

// Correct
export async function updateWorkoutName(workoutId: string, name: string) {
  // ...
}

// Incorrect — do not do this
export async function updateWorkoutName(formData: FormData) {
  // ...
}
```

## ALL Server Actions MUST validate arguments with Zod

- Every Server Action MUST validate its incoming arguments using a Zod schema before doing anything else (before calling any `src/data/` helper).
- If validation fails, the action MUST NOT proceed to call the database — return/throw based on the parsed result.
- **DO NOT** trust or pass through unvalidated arguments to a `src/data/` helper.

```ts
// src/app/dashboard/actions.ts
"use server";

import { z } from "zod";
import { updateWorkoutName as updateWorkoutNameInDb } from "@/data/workouts";

const updateWorkoutNameSchema = z.object({
  workoutId: z.string(),
  name: z.string().min(1),
});

export async function updateWorkoutName(workoutId: string, name: string) {
  const { workoutId: validWorkoutId, name: validName } =
    updateWorkoutNameSchema.parse({ workoutId, name });

  return updateWorkoutNameInDb(validWorkoutId, validName);
}
```

## Database access MUST go through `src/data/` helpers

- All database writes MUST go through helper functions in `src/data/`.
- Server Actions call these helpers — they never write to the database directly and never contain raw SQL.
- Helper functions in `src/data/` MUST use Drizzle ORM query builders (`db.insert()`, `db.update()`, `db.delete()`, etc.).
- **DO NOT** write raw SQL strings (no `` sql`...` ``, no raw client queries) anywhere in the app.

## Data isolation is mandatory

A logged-in user must **ONLY** ever be able to mutate their own data. They must **NEVER** be able to create, update, or delete another user's data.

- Every helper function in `src/data/` that writes user-owned data MUST take the authenticated user's ID and scope every update/delete query by it (e.g. `.where(eq(table.userId, userId))`).
- Never trust a user ID passed in from the client as the scoping ID for a mutation — always derive the acting user's ID from the server-side auth session inside the Server Action, and pass that verified ID into the `src/data/` helper.
- There must be no mutation path in `src/data/` that writes rows without a user-scoping filter, unless the data is explicitly and intentionally global/shared (not user-owned).

## Summary

| Concern | Rule |
|---|---|
| Mutation entry point | Server Actions only |
| File location | Colocated `actions.ts` files |
| Parameter typing | Explicit types — never `FormData` |
| Validation | Zod validation of all arguments, required |
| Database access | Via `src/data/` helpers using Drizzle ORM only |
| Data isolation | Every write scoped by authenticated user ID |
