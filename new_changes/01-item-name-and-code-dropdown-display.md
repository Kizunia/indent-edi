# 01: Item Name and Item Code Dropdown Display

- **Date:** 2026-12-08
- **Status:** Active (present in project)
- **Request:** Show only the item name in the Item Name dropdown (without the item code) and only the item code in the Item Code dropdown (without the item name).

## Files Modified
- `client/components/indents/ItemCombobox.tsx`: Updated the `<li role="option">` rendering so `field === "name"` displays only `o.itemName` and `field === "code"` displays only `o.itemCode`.
- `client/lib/services/items.ts`: Updated `searchItems` to sort by `itemCode` ascending (then `id` ascending) when `field === "code"`, keeping `itemName` ascending (then `id` ascending) for `field === "name"` and unfiltered searches.
- `docs/spec/ui.md`: Updated Section 3 (`Create (/indents/new)`) to note that the Item Name dropdown shows only the item name and the Item Code dropdown shows only the item code.

## Verification (from `client/`)
- `npm run lint` — passed (0 warnings/errors).
- `npm run typecheck` — passed (`tsc --noEmit`).
- `npm test` — passed (8 test files, 289 unit tests).
- Not run: `npm run test:int` and live browser checks.
