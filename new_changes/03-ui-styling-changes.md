# 03: UI Styling Changes (Table Grid Lines and Action Buttons)

- **Dates:** 2026-12-08 – 2026-12-09
- **Status:** Active (present in project)
- **Requests:**
  1. Add vertical column lines to the Current item list table (and shared `.data-table` tables).
  2. Add color and a visible box/border to the `Edit` button in the Current item list.
  3. Add styling to the `Cancel` buttons so they appear as boxed buttons instead of plain text.
  4. Add styling to the `Open` button in the Indents table so it looks like a proper boxed button.
  5. Add styling to the pagination `Next` (and `Prev`) buttons so they appear as boxed buttons.
  6. Style the row expand (`Items`) dropdown button in the Indents table so it is clearly recognizable.
  7. Frame and separate the expanded item grid from the rows below it.
  8. Polish the Indent Detail page (`IND-xxxxxx` header, Indent Details card, action toolbar, and stock callout).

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

### 5. Pagination "Next" and "Prev" Buttons (2026-12-09)
- `client/components/ui/Pagination.tsx`: Changed `Prev` and `Next` from `btn-ghost` to `btn-secondary` (keeping `cursor-not-allowed opacity-45` when disabled).

### 6. Row Expand ("Items") Dropdown Button in Indents Table (2026-12-09)
- `client/app/globals.css`: Added `.btn-expand` with a bordered box, compact padding, and accent highlight on hover or when `aria-expanded="true"`.
- `client/components/indents/IndentListTable.tsx`: Added a visible `Details` column header and updated the row expand control from a tiny `btn-ghost` arrow (`▸`/`▾`) to `.btn-expand` with `ChevronRightIcon` / `ChevronDownIcon` and an `Items` label.

### 7. Expanded Item Grid Framing and Bottom Separation (2026-12-09)
- `client/app/globals.css`: Added `.expanded-row`, `.expanded-cell` (`border-left: 3px solid var(--accent)`, `border-bottom: 2px solid var(--border-strong)`, padded `--surface` inset), and `.expanded-box` (`border: 1px solid var(--border-strong)` card around the nested `ItemGrid` with no double bottom border).
- `client/components/indents/IndentListTable.tsx`: Applied `.expanded-row`, `.expanded-cell`, and `.expanded-box` around `<ItemGrid>` so the expanded item list stands out cleanly from the rows below.

### 8. Indent Detail Page Presentation (2026-12-09)
- `client/app/indents/[indentNumber]/page.tsx`: Placed the **All indents** link as a boxed back button opposite the title/status row, styled the **Indent Details** card with a header bar and framed metadata `<Fact>` cells, and gave **Remark** full row width (`lg:col-span-4`).
- `client/components/indents/IndentDetailView.tsx`: Grouped action buttons (`Edit`/`Done editing` with `.btn-edit`, `Submit`, `Delete` on the left; `Print`, `Export` on the right) inside a `.panel` toolbar with `lucide-react` icons, added an alert icon to the stock notice callout, and styled the `Items` count as a pill badge.
- `client/app/globals.css`: Updated `.callout` with full border + `4px` amber left accent and `4px` rounded corners.

## Verification (from `client/`)
- `npm run lint` — passed (0 warnings/errors).
- `npm run typecheck` — passed (`tsc --noEmit`).
- `npm test` — passed (8 test files, 290 unit tests as of 2026-12-09).
- Not run: `npm run test:int` and live browser checks.
