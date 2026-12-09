# Removed Changes

Record of changes that were temporarily added during this work and later removed or superseded.

---

## 1. Single "Items" Radio Option in Place of "Existing item"
- **Added on:** 2026-12-08
- **Removed on:** 2026-12-08
- **What was added:**
  - Replaced the `Existing item` / `New item` radio group in `client/components/indents/ItemEntryForm.tsx` with a single checked `Items` radio button (`role="radiogroup"`).
- **Why / how it was removed:**
  - User requested removing the item-source radio selection completely so only the **Add an item** heading and item input fields appear (recorded in [02-remove-new-item-and-radio-selection.md](02-remove-new-item-and-radio-selection.md)).

---

## 2. Bottom "Update" Button, In-Page Draft Sync, and Bulk Row Editing
- **Added on:** 2026-12-08
- **Removed on:** 2026-12-08
- **What was added:**
  - Added an `Update` button alongside `Save Draft`, `Save & Submit`, and `Cancel` in `client/components/indents/NewIndentForm.tsx`.
  - Initially implemented `planDraftSync` (in `client/components/indents/draft.ts`) and in-page `draft` tracking with a **Continue editing** modal button so a saved Draft could be updated in place.
  - Later updated `Update` to stay enabled whenever `lines.length > 0`, toggling bulk inline edit mode (`bulkEdits`, `bulkErrors`, `Save Updates`, `Cancel Edit`) across all rows in `client/components/indents/CurrentItemList.tsx`.
  - Added `planDraftSync` tests in `client/tests/unit/services/pure.test.ts`.
- **Why / how it was removed:**
  - User requested removing the bottom `Update` button because each row already has an `Edit` button.
  - Removed `Update` / `Save Updates` / `Cancel Edit`, `bulkEdits` / `bulkErrors` props, `planDraftSync` / `DraftSyncPlan` / `lineId`, and `planDraftSync` tests, while keeping all row `Edit` validations and cell highlighting (`validateLineFields`, `rowErrors`, `aria-invalid`, `ErrorDialog`) as recorded in [04-row-edit-validation-and-highlighting.md](04-row-edit-validation-and-highlighting.md).

---

## 3. Scrollable 5-Row Dropdown for Required Quantity (`QuantityCombobox`)
- **Added on:** 2026-12-08
- **Removed on:** 2026-12-08
- **What was added:**
  - Created `client/components/indents/QuantityCombobox.tsx` with quick-pick options `1`–`100` (5 visible rows at a time, scrollable) while allowing typed custom/decimal values.
  - Added `.input-pr` (`padding-right: 2rem`) in `client/app/globals.css`.
  - Replaced the plain `Required Quantity` `<input>` in `client/components/indents/ItemEntryForm.tsx` with `QuantityCombobox`.
- **Why / how it was removed:**
  - User requested removing the dropdown for Required Quantity.
  - Deleted `client/components/indents/QuantityCombobox.tsx`, removed `.input-pr` from `client/app/globals.css`, and restored the plain `<input>` inside `<Field>` in `client/components/indents/ItemEntryForm.tsx`.

---

## 4. Temporary `CHANGELOG.md` and `AGENTS.md` Rule Draft
- **Added on:** 2026-12-08
- **Removed on:** 2026-12-08
- **What was added:**
  - Created a root `CHANGELOG.md` and added change-log references to `AGENTS.md`.
- **Why / how it was removed:**
  - User asked to keep change records in a new file (`new_changes.md`) without modifying `AGENTS.md` or previous files; `CHANGELOG.md` was deleted, `AGENTS.md` edits were reverted, and change records were moved to `new_changes/`.
