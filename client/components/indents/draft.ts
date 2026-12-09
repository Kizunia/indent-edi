import type { CreateLineInput } from "@/lib/shared/schemas/indent";
import type { ItemOption, Line, StockEntry } from "@/lib/services/types";
import { isValidCalendarDate } from "@/lib/shared/datetime";
import { isPositiveQuantity } from "@/lib/shared/format";

// A line while the user is still building the indent (client state only, BR-10).
export interface DraftLine {
  key: string;
  /** Existing item. Exactly one of itemId / newItem is set. */
  itemId?: number;
  newItem?: { itemName: string; specification?: string; drawingNumber?: string; defaultUnitId: number };
  /** null for a new item: "Assigned on save" (DEC-010). */
  itemCode: string | null;
  itemName: string;
  specification: string | null;
  drawingNumber: string | null;
  departmentId: number;
  purpose: string;
  requiredQuantity: string;
  requiredUnitId: number;
  requiredDate: string;
  /** Stock as displayed to the user; null = "Not available". The server re-reads it on save (DEC-013). */
  stock: string | null;
}

let counter = 0;
export const newLineKey = () => `line-${Date.now().toString(36)}-${counter++}`;

/** Request body for one line. Display-only fields (stock, names) are not sent. */
export function toCreateLine(l: DraftLine): CreateLineInput {
  return {
    ...(l.itemId !== undefined ? { itemId: l.itemId } : { newItem: l.newItem }),
    departmentId: l.departmentId,
    ...(l.purpose.trim() ? { purpose: l.purpose.trim() } : {}),
    requiredQuantity: l.requiredQuantity.trim(),
    requiredUnitId: l.requiredUnitId,
    requiredDate: l.requiredDate,
  };
}

export interface StockChange {
  itemName: string;
  was: string | null;
  now: string | null;
}

/**
 * Compares the stock shown to the user with the current stock (DEC-013 step 4).
 * Compared as numbers, so "5" and "5.0000" are the same.
 */
export function diffStock(
  lines: { itemId?: number; itemName: string; stock: string | null }[],
  current: StockEntry[]
): StockChange[] {
  const byId = new Map(current.map((c) => [c.itemId, c.quantity]));
  const same = (a: string | null, b: string | null) =>
    a === null || b === null ? a === b : Number(a) === Number(b);
  return lines.flatMap((l) => {
    if (l.itemId === undefined || !byId.has(l.itemId)) return [];
    const now = byId.get(l.itemId) ?? null;
    return same(l.stock, now) ? [] : [{ itemName: l.itemName, was: l.stock, now }];
  });
}

export interface LineEdit {
  departmentId: string;
  purpose: string;
  quantity: string;
  unitId: string;
  date: string;
}

export function lineToEdit(l: DraftLine): LineEdit {
  return {
    departmentId: String(l.departmentId),
    purpose: l.purpose,
    quantity: l.requiredQuantity,
    unitId: String(l.requiredUnitId),
    date: l.requiredDate,
  };
}

export type LineField = "department" | "quantity" | "unit" | "requiredDate";
export type LineFieldErrors = Partial<Record<LineField, string>>;

export function validateLineFields(edit: LineEdit, minDate: string): LineFieldErrors {
  const errors: LineFieldErrors = {};
  if (!edit.departmentId) errors.department = "Select a department.";
  if (!isPositiveQuantity(edit.quantity.trim())) {
    errors.quantity = "Enter a quantity greater than 0 (up to 4 decimal places).";
  }
  if (!edit.unitId) errors.unit = "Select a unit.";
  if (!edit.date) errors.requiredDate = "Required date is required.";
  else if (!isValidCalendarDate(edit.date)) errors.requiredDate = "Enter a valid required date.";
  else if (edit.date < minDate) errors.requiredDate = "Required date cannot be before the indent date.";
  return errors;
}

export function validateLineEdit(edit: LineEdit, minDate: string): string | null {
  return Object.values(validateLineFields(edit, minDate))[0] ?? null;
}

export function toDraftLine(l: Line): DraftLine {
  return {
    key: String(l.id),
    itemId: l.itemId,
    itemCode: l.itemCode,
    itemName: l.itemName,
    specification: l.specification,
    drawingNumber: l.drawingNumber,
    departmentId: l.department.id,
    purpose: l.purpose ?? "",
    requiredQuantity: l.requiredQuantity,
    requiredUnitId: l.unit.id,
    requiredDate: l.requiredDate,
    stock: l.currentStock,
  };
}

/**
 * The one item whose name (field "name") or code (field "code") equals the typed
 * text, ignoring case and surrounding spaces. Undefined when nothing or more than
 * one item matches, so an ambiguous name is never picked silently.
 */
export function matchOption(text: string, options: ItemOption[], field: "name" | "code"): ItemOption | undefined {
  const wanted = text.trim().toLowerCase();
  if (wanted === "") return undefined;
  const hits = options.filter((o) => (field === "name" ? o.itemName : o.itemCode).trim().toLowerCase() === wanted);
  return hits.length === 1 ? hits[0] : undefined;
}
