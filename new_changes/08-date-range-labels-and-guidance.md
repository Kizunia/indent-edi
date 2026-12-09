# 08: Clarify Indent Creation Date and Date Range Labels & Guidance

- **Date:** 2026-12-09
- **Status:** Active (present in project)
- **Request:** Make it immediately recognizable that the filter targets the creation date of the indent and clearly explain single-date vs range selection.

## Files Modified
- `client/components/indents/FilterBar.tsx`: Updated the filter label to `Indent Creation Date (Single or Range)`.
- `client/components/indents/DateRangePicker.tsx`:
  - Updated the placeholder text to `Select 1 day or From – To range`.
  - Added a live guidance banner at the top of the calendar dropdown (`Filter by indent creation date: pick 1 date for a single day, or 2 dates for a range.`, updating to `Created on: <date> (pick 2nd date for range)` after 1 click and `Creation date range: <from> to <to>` after 2 clicks).

## Verification (from `client/`)
- `npm run lint` — passed (0 warnings/errors).
- `npm run typecheck` — passed (`tsc --noEmit`).
- `npm test` — passed (8 test files, 290 unit tests).
- Not run: `npm run test:int` and live browser checks.
