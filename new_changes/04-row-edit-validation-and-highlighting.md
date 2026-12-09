# 06: Unify Add Item Validations with Row Edit & Cell Highlighting

- **Date:** 2026-12-08
- **Status:** Active (present in project)
- **Request:** Apply the same validations used in Add Item (`Required Quantity > 0`, valid `Required Date` not before the indent date, `Department`, and `Unit`) to row `Edit` in Current item list, including red cell borders, inline error messages, and `ErrorDialog` field errors.

## Files Modified
- `client/components/indents/draft.ts`: Added `LineEdit`, `LineField`, `LineFieldErrors`, `lineToEdit`, `validateLineFields`, `validateLineEdit`, and shared `toDraftLine`.
- `client/components/indents/ItemEntryForm.tsx`: Reused `validateLineFields` in `add()` so Add Item and row Edit share one validation source of truth.
- `client/components/indents/IndentDetailView.tsx`: Reused `toDraftLine` from `draft.ts` instead of duplicating it locally.
- `client/components/indents/CurrentItemList.tsx`: Added per-row `rowErrors`, `aria-invalid` red cell borders, inline red error text below invalid cells, error clearing on field edit, and full `fieldErrors` in `ErrorDialog`.
- `client/tests/unit/services/pure.test.ts`: Added unit tests covering `validateLineFields` and `validateLineEdit`.

## Verification (from `client/`)
- `npm run lint` — passed (0 warnings/errors).
- `npm run typecheck` — passed (`tsc --noEmit`).
- `npm test` — passed (8 test files, 290 unit tests).
- Not run: `npm run test:int` and live browser checks.
