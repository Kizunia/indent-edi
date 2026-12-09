# 03: UI Styling Changes (Table Grid Lines and Action Buttons)

- **Dates:** 2026-12-08 – 2026-12-09
- **Status:** Active (present in project)
- **Requests:**
  1. Add vertical column lines to the Current item list table (and shared `.data-table` tables).
  2. Add color and a visible box/border to the `Edit` button in the Current item list.
  3. Add styling to the `Cancel` buttons so they appear as boxed buttons instead of plain text.
  4. Add styling to the `Open` button in the Indents table so it looks like a proper boxed button.

## Changes Included

### 1. Vertical Grid Lines on Tables (2026-12-08)
- `client/app/globals.css`: Added `border-right: 1px solid var(--border)` to `.data-table th` and `.data-table td`, with `border-right: none` on `:last-child` so outer `.panel` borders are not doubled.

### 2. "Edit" Button in Current Item List (2026-12-08)
- `client/app/globals.css`: Added `.btn-edit` using `var(--accent-soft)` background, `var(--accent)` text and border color, and `#d8e3f5` hover background.
- `client/components/indents/CurrentItemList.tsx`: Changed the row `Edit` button from `btn-ghost` to `btn-edit`.

### 3. "Cancel" Buttons (2026-12-08)
- `client/components/indents/NewIndentForm.tsx`: Changed the `Cancel` button next to `Save Draft` / `Save & Submit` from `btn-ghost` to `btn-danger` (outlined red button box with hover tint).
- `client/components/indents/CurrentItemList.tsx`: Changed the inline-edit `Cancel` button from `btn-ghost` to `btn-secondary` (outlined neutral box).

### 4. "Open" Button in Indents Table (2026-12-09)
- `client/components/indents/IndentListTable.tsx`: Changed the row `Open` link button from `btn-ghost` to `btn-edit`.

## Verification (from `client/`)
- `npm run lint` — passed (0 warnings/errors).
- `npm run typecheck` — passed (`tsc --noEmit`).
- `npm test` — passed (8 test files, 290 unit tests as of 2026-12-09).
- Not run: `npm run test:int` and live browser checks.
