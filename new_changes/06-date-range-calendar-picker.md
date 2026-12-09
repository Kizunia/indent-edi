# 08: Combine Date Range From/To into a Single Date Range Calendar Picker

- **Date:** 2026-12-09
- **Status:** Active (present in project)
- **Request:** Combine `Date range: from` and `Date range: to` in the Indents filter bar into a single `Date range` bracket with a calendar range selector (using `react-day-picker` / shadcn Calendar pattern).

## Files Modified
- `client/package.json` & `client/package-lock.json`: Added `react-day-picker`, `date-fns`, and `lucide-react`.
- `client/components/ui/calendar.tsx`: Created the reusable `Calendar` component built on `react-day-picker` with month/year dropdowns (`captionLayout="dropdown"`) and app theme styling (`--navy`, `--accent`, `--accent-soft`).
- `client/components/indents/DateRangePicker.tsx`: Created a single-box `Date range` trigger (`dd-mm-yyyy – dd-mm-yyyy`) with a range-mode calendar popover (`resetOnSelect`, Monday-first weeks, `Clear`, `Today`, `Escape` / outside-click close, and quick clear button) mapped to `dateFrom` and `dateTo`.
- `client/components/indents/FilterBar.tsx`: Replaced the separate `Date range: from` and `Date range: to` inputs with `DateRangePicker` and added `changeMany` to update `dateFrom` and `dateTo` together in the URL.

## Verification (from `client/`)
- `npm run lint` — passed (0 warnings/errors).
- `npm run typecheck` — passed (`tsc --noEmit`).
- `npm test` — passed (8 test files, 290 unit tests).
- Not run: `npm run test:int` and live browser checks.
