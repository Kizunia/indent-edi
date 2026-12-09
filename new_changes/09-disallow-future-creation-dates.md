# 09: Disallow Future Dates in Indent Creation Date Filter

- **Date:** 2026-12-09
- **Status:** Active (present in project)
- **Request:** Prevent selecting or creating a date range with future dates (after today), while keeping all dates clearly visible on the calendar.

## Files Modified
- `client/app/indents/page.tsx`: Computed `today` in `APP_TIMEZONE` via `businessDate(new Date(), getConfig().appTimezone)`, rejected future `date` / `dateFrom` / `dateTo` URL params with `"Indent creation date cannot be in the future."`, and passed `maxDate={today}` to `FilterBar`.
- `client/components/indents/FilterBar.tsx`: Accepted `maxDate` and forwarded it to `DateRangePicker`.
- `client/components/indents/DateRangePicker.tsx`: Passed `disabled={{ after: maxDay }}` to `<Calendar>` (while keeping future months visible via `endMonth`) so future dates cannot be selected or included in a range, anchored `Today` to `maxDay`, and validated against `maxDay` in `applyRange()` with an inline error alert.
- `client/components/ui/calendar.tsx`: Updated disabled day styling on `CalendarDayButton` (`disabled:cursor-not-allowed disabled:text-[var(--ink-soft)] disabled:opacity-75 disabled:hover:bg-transparent`) and removed stacked opacity on `.disabled` so future dates remain clearly readable while unselectable.

## Verification (from `client/`)
- `npm run lint` — passed (0 warnings/errors).
- `npm run typecheck` — passed (`tsc --noEmit`).
- `npm test` — passed (8 test files, 290 unit tests).
- Not run: `npm run test:int` and live browser checks.
