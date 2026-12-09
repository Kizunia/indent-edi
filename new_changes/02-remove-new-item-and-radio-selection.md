# 02: Remove "New item" Mode and Item-Source Radio Selection

- **Date:** 2026-12-08
- **Status:** Active (present in project)
- **Request:** Remove the "New item" option and the item-source radio selection under "Add an item", leaving only the "Add an item" heading and existing-item selection fields.

## Files Modified
- `client/components/indents/ItemEntryForm.tsx`:
  - Removed the `new` item mode, `changeMode`, `specification` / `drawing` manual input states, and the `role="radiogroup"` (`Existing item` / `New item` / `Items`) radio container below the **Add an item** heading.
  - Kept only the item-master selection inputs (`Item Name`, `Item Code`, and read-only `Specification`, `Drawing Number`, and `Current Stock`).

## Verification (from `client/`)
- `npm run lint` — passed (0 warnings/errors).
- `npm run typecheck` — passed (`tsc --noEmit`).
- `npm test` — passed (8 test files, 289 unit tests).
- Not run: `npm run test:int` and live browser checks.
