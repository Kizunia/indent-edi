# 07: Add "Done" Button and Combine Date & Date Range into One Picker

- **Date:** 2026-12-09
- **Status:** Active (present in project)
- **Request:** Add a `Done` button to the date range calendar dropdown to apply the selected range, and combine the separate `Date` and `Date range` filters into a single picker.

## Files Modified
- `client/components/indents/DateRangePicker.tsx`:
  - Added a **Done** button to the calendar footer so selecting dates stays in the calendar until **Done** is clicked (with **Clear** and **Today** kept alongside it, and outside-click/`Escape` cancelling unapplied edits).
  - Integrated single-date and date-range selection: clicking **Done** with 1 date (or the same start/end date) sets `date` (`dateFrom: ""`, `dateTo: ""`); clicking **Done** with 2 distinct dates sets `dateFrom` and `dateTo` (`date: ""`).
- `client/components/indents/FilterBar.tsx`: Removed the separate `Date` `<input type="date">` and wired `DateRangePicker` as the combined **Date / Date range** filter.

## Verification (from `client/`)
- `npm run lint` — passed (0 warnings/errors).
- `npm run typecheck` — passed (`tsc --noEmit`).
- `npm test` — passed (8 test files, 290 unit tests).
- Not run: `npm run test:int` and live browser checks.
