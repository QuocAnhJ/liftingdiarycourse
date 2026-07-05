# UI Coding Standard

This document defines the mandatory rules for all UI code in this project. These rules are not guidelines — they are requirements.

## 1. shadcn/ui components only

- **ONLY** use components from `@/components/ui` (shadcn/ui) to build UI in this project.
- **ABSOLUTELY NO custom components may be created.** Do not write bespoke `Button`, `Card`, `Modal`, `Input`, etc. from scratch. Do not create new files under `src/components/` that hand-roll markup a shadcn component already covers.
- If a shadcn component you need does not yet exist in `src/components/ui`, add it via the shadcn CLI (`npx shadcn@latest add <component>`) rather than writing it by hand.
- If shadcn genuinely has no equivalent component for a required piece of UI, stop and raise this with the team/user before improvising a custom one — do not silently create one.
- Compose pages and features by combining shadcn primitives (e.g. `Card`, `Dialog`, `Table`, `Form`, `Button`, `Input`) rather than introducing new base-level UI elements.
- Configuration reference: [components.json](../components.json) — style `base-nova`, base color `neutral`, icon library `lucide`, aliases: `@/components/ui` for components, `@/lib/utils` for utilities, `@/hooks` for hooks.
- Icons must come from `lucide-react` (the configured icon library), consistent with shadcn's defaults.

## 2. Date formatting

- All dates displayed in the UI must be formatted using **date-fns** (`data-fhs` referenced here is `date-fns`).
- Dates must be rendered in the ordinal day format: `Do MMM yyyy`, e.g.:
  - `1st Sep 2025`
  - `2nd Aug 2025`
  - `3rd Jan 2026`
  - `4th Jul 2024`
- Use `date-fns`'s `format` function with the `Do MMM yyyy` format string to produce this output:

  ```ts
  import { format } from "date-fns";

  format(date, "do MMM yyyy");
  ```

- Do not hand-write ordinal suffix logic (`st`/`nd`/`rd`/`th`) or manual date string concatenation — always go through `date-fns`.
- Do not introduce a second date library (e.g. `dayjs`, `moment`, `luxon`). `date-fns` is the single source of truth for date formatting across the project.

## Summary

| Concern | Rule |
|---|---|
| UI components | shadcn/ui components only, no custom components |
| Icons | `lucide-react` only |
| Date formatting | `date-fns`, format string `do MMM yyyy` |
