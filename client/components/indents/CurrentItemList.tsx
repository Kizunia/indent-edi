"use client";

import { useState } from "react";
import { ApiError } from "@/lib/client/api";
import type { Meta } from "@/lib/services/types";
import { NOT_AVAILABLE, displayQuantity } from "@/lib/shared/format";
import ErrorDialog from "@/components/ui/ErrorDialog";
import { lineToEdit, validateLineFields, type DraftLine, type LineEdit, type LineFieldErrors } from "./draft";

// The "Current Item List" of an indent being created (SRS 8.3). Removing a line
// before saving needs no confirmation (DEC-012); lines can be edited in place.
export default function CurrentItemList({
  lines,
  meta,
  minDate,
  onRemove,
  onChange,
  canRemove = true,
}: {
  lines: DraftLine[];
  meta: Pick<Meta, "departments" | "units">;
  minDate: string;
  onRemove: (key: string) => void;
  onChange: (key: string, patch: Partial<DraftLine>) => void;
  /** false when only one line is left: an indent keeps at least one (BR-01). */
  canRemove?: boolean;
}) {
  const [editing, setEditing] = useState<string | null>(null);
  const [edit, setEdit] = useState<LineEdit | null>(null);
  const [rowErrors, setRowErrors] = useState<LineFieldErrors>({});
  const [error, setError] = useState<ApiError | null>(null);

  const unitName = (id: number) => meta.units.find((u) => u.id === id)?.name ?? "";
  const deptName = (id: number) => meta.departments.find((d) => d.id === id)?.name ?? "";

  function start(l: DraftLine) {
    setEditing(l.key);
    setRowErrors({});
    setError(null);
    setEdit(lineToEdit(l));
  }

  function save(l: DraftLine) {
    if (!edit) return;
    const errs = validateLineFields(edit, minDate);
    if (Object.keys(errs).length > 0) {
      setRowErrors(errs);
      setError(new ApiError("VALIDATION_FAILED", "Please correct the highlighted fields.", 400, errs));
      return;
    }
    onChange(l.key, {
      departmentId: Number(edit.departmentId),
      purpose: edit.purpose,
      requiredQuantity: edit.quantity.trim(),
      requiredUnitId: Number(edit.unitId),
      requiredDate: edit.date,
    });
    setRowErrors({});
    setEditing(null);
    setEdit(null);
  }

  if (lines.length === 0) {
    return (
      <div className="panel p-6 text-center text-[var(--ink-soft)]">
        No items yet. Add at least one item to save this indent.
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="table-scroll">
        <table className="data-table">
          <caption className="sr-only">Items in this indent</caption>
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Item Code</th>
              <th scope="col">Item Name</th>
              <th scope="col">Specification</th>
              <th scope="col">Drawing No.</th>
              <th scope="col">Department</th>
              <th scope="col">Purpose</th>
              <th scope="col" className="text-right">Current Stock</th>
              <th scope="col" className="text-right">Required Qty</th>
              <th scope="col">Unit</th>
              <th scope="col">Required Date</th>
              <th scope="col" className="no-print"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l, i) => {
              const rowEdit = editing === l.key ? edit : null;
              const errs: LineFieldErrors = editing === l.key ? rowErrors : {};
              const patchRow = (patch: Partial<LineEdit>) => {
                setEdit((prev) => (prev ? { ...prev, ...patch } : prev));
                setRowErrors((prev) => ({
                  ...prev,
                  ...(patch.departmentId !== undefined ? { department: undefined } : {}),
                  ...(patch.quantity !== undefined ? { quantity: undefined } : {}),
                  ...(patch.unitId !== undefined ? { unit: undefined } : {}),
                  ...(patch.date !== undefined ? { requiredDate: undefined } : {}),
                }));
              };
              return rowEdit ? (
                <tr key={l.key}>
                  <td>{i + 1}</td>
                  <td className="mono">{l.itemCode ?? "On save"}</td>
                  <td>{l.itemName}</td>
                  <td>{l.specification ?? "—"}</td>
                  <td>{l.drawingNumber ?? "—"}</td>
                  <td>
                    <select aria-label={`Department for ${l.itemName}`} aria-invalid={Boolean(errs.department)} className="input" value={rowEdit.departmentId} onChange={(e) => patchRow({ departmentId: e.target.value })}>
                      {meta.departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                    {errs.department && <p className="mt-1 text-[11.5px] text-[var(--red)]">{errs.department}</p>}
                  </td>
                  <td>
                    <input aria-label={`Purpose for ${l.itemName}`} className="input" value={rowEdit.purpose} onChange={(e) => patchRow({ purpose: e.target.value })} />
                  </td>
                  <td className="text-right">{displayQuantity(l.stock)}</td>
                  <td>
                    <input aria-label={`Quantity for ${l.itemName}`} aria-invalid={Boolean(errs.quantity)} className="input text-right" inputMode="decimal" value={rowEdit.quantity} onChange={(e) => patchRow({ quantity: e.target.value })} />
                    {errs.quantity && <p className="mt-1 text-[11.5px] text-[var(--red)]">{errs.quantity}</p>}
                  </td>
                  <td>
                    <select aria-label={`Unit for ${l.itemName}`} aria-invalid={Boolean(errs.unit)} className="input" value={rowEdit.unitId} onChange={(e) => patchRow({ unitId: e.target.value })}>
                      {meta.units.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                    </select>
                    {errs.unit && <p className="mt-1 text-[11.5px] text-[var(--red)]">{errs.unit}</p>}
                  </td>
                  <td>
                    <input aria-label={`Required date for ${l.itemName}`} aria-invalid={Boolean(errs.requiredDate)} className="input" type="date" min={minDate} value={rowEdit.date} onChange={(e) => patchRow({ date: e.target.value })} />
                    {errs.requiredDate && <p className="mt-1 text-[11.5px] text-[var(--red)]">{errs.requiredDate}</p>}
                  </td>
                  <td className="no-print">
                    <div className="flex gap-1">
                      <button type="button" className="btn btn-primary px-2 py-1" onClick={() => save(l)}>Done</button>
                      <button type="button" className="btn btn-secondary px-2 py-1" onClick={() => { setEditing(null); setEdit(null); setRowErrors({}); setError(null); }}>Cancel</button>
                    </div>
                  </td>
                </tr>
              ) : (
                <tr key={l.key}>
                  <td>{i + 1}</td>
                  <td className="mono">{l.itemCode ?? "On save"}</td>
                  <td>{l.itemName}</td>
                  <td>{l.specification ?? "—"}</td>
                  <td>{l.drawingNumber ?? "—"}</td>
                  <td>{deptName(l.departmentId)}</td>
                  <td>{l.purpose || "—"}</td>
                  <td className="text-right">{l.itemCode === null ? NOT_AVAILABLE : displayQuantity(l.stock)}</td>
                  <td className="text-right">{displayQuantity(l.requiredQuantity)}</td>
                  <td>{unitName(l.requiredUnitId)}</td>
                  <td>{l.requiredDate}</td>
                  <td className="no-print">
                    <div className="flex gap-1">
                      <button type="button" className="btn btn-edit px-2 py-1" onClick={() => start(l)}>
                        Edit<span className="sr-only"> {l.itemName}</span>
                      </button>
                      {canRemove && (
                        <button type="button" className="btn btn-danger px-2 py-1" onClick={() => onRemove(l.key)}>
                          Remove<span className="sr-only"> {l.itemName}</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <ErrorDialog error={error} onClose={() => setError(null)} />
    </div>
  );
}
