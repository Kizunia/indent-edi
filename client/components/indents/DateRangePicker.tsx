"use client";

import { useEffect, useRef, useState } from "react";
import { format, isAfter, isSameDay } from "date-fns";
import { CalendarIcon, XIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { isValidCalendarDate } from "@/lib/shared/datetime";
import Field from "@/components/ui/Field";
import { Calendar } from "@/components/ui/calendar";

function parseIsoDate(value: string): Date | undefined {
  if (!isValidCalendarDate(value)) return undefined;
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

const toIsoDate = (date: Date): string => format(date, "yyyy-MM-dd");
const formatDisplay = (date: Date): string => format(date, "dd-MM-yyyy");

export interface DateFilterPatch {
  date: string;
  dateFrom: string;
  dateTo: string;
}

// Combined Date and Date Range filter (SRS 10.3): selecting 1 date sets `date`,
// selecting 2 dates sets `dateFrom` and `dateTo`, applied when "Done" is clicked.
export default function DateRangePicker({
  id,
  label,
  date,
  dateFrom,
  dateTo,
  maxDate,
  onChange,
}: {
  id: string;
  label: string;
  date: string;
  dateFrom: string;
  dateTo: string;
  maxDate: string;
  onChange: (patch: DateFilterPatch) => void;
}) {
  const maxDay = parseIsoDate(maxDate) ?? new Date();
  const singleDate = parseIsoDate(date);
  const fromDate = parseIsoDate(dateFrom);
  const toDate = parseIsoDate(dateTo);
  const committedRange: DateRange | undefined = singleDate
    ? { from: singleDate, to: undefined }
    : fromDate || toDate
      ? { from: fromDate, to: toDate }
      : undefined;

  const [open, setOpen] = useState(false);
  const [draftRange, setDraftRange] = useState<DateRange | undefined>(committedRange);
  const [rangeError, setRangeError] = useState<string | null>(null);
  const [month, setMonth] = useState<Date>(() => singleDate ?? fromDate ?? toDate ?? maxDay);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function toggleOpen() {
    if (open) {
      setOpen(false);
      return;
    }
    setDraftRange(committedRange);
    setRangeError(null);
    setMonth(singleDate ?? fromDate ?? toDate ?? maxDay);
    setOpen(true);
  }

  function applyRange() {
    if (!draftRange?.from) {
      setRangeError(null);
      onChange({ date: "", dateFrom: "", dateTo: "" });
      setOpen(false);
      return;
    }
    if (isAfter(draftRange.from, maxDay) || (draftRange.to && isAfter(draftRange.to, maxDay))) {
      setRangeError("Indent creation date cannot be in the future.");
      return;
    }
    setRangeError(null);
    if (!draftRange.to || isSameDay(draftRange.from, draftRange.to)) {
      onChange({ date: toIsoDate(draftRange.from), dateFrom: "", dateTo: "" });
      setOpen(false);
      return;
    }
    onChange({ date: "", dateFrom: toIsoDate(draftRange.from), dateTo: toIsoDate(draftRange.to) });
    setOpen(false);
  }

  function clearRange() {
    setDraftRange(undefined);
    setRangeError(null);
    onChange({ date: "", dateFrom: "", dateTo: "" });
    setOpen(false);
  }

  function pickToday() {
    setMonth(maxDay);
    setRangeError(null);
    setDraftRange({ from: maxDay, to: undefined });
  }

  const displayRange = open ? draftRange : committedRange;
  const isRange = Boolean(displayRange?.from && displayRange?.to && !isSameDay(displayRange.from, displayRange.to));
  const text = displayRange?.from
    ? isRange && displayRange.to
      ? `${formatDisplay(displayRange.from)} – ${formatDisplay(displayRange.to)}`
      : formatDisplay(displayRange.from)
    : displayRange?.to
      ? `dd-mm-yyyy – ${formatDisplay(displayRange.to)}`
      : "Select 1 day or From – To range";

  const statusText = draftRange?.from
    ? draftRange.to && !isSameDay(draftRange.from, draftRange.to)
      ? `Creation date range: ${formatDisplay(draftRange.from)} to ${formatDisplay(draftRange.to)}`
      : `Created on: ${formatDisplay(draftRange.from)} (pick 2nd date for range)`
    : "Filter by indent creation date: pick 1 date for a single day, or 2 dates for a range.";

  const hasValue = Boolean(date || dateFrom || dateTo);

  return (
    <div ref={boxRef} className="relative">
      <Field id={id} label={label}>
        <div className="relative flex items-center">
          <button
            id={id}
            type="button"
            aria-expanded={open}
            aria-haspopup="dialog"
            className="input flex cursor-pointer items-center justify-between gap-2 text-left"
            onClick={toggleOpen}
          >
            <span className={`truncate ${displayRange?.from || displayRange?.to ? "text-[var(--ink)]" : "text-[var(--ink-soft)]"}`}>
              {text}
            </span>
            <span className="flex shrink-0 items-center gap-1 text-[var(--ink-soft)]">
              {hasValue && <span className="w-4" aria-hidden="true" />}
              <CalendarIcon className="size-4" aria-hidden="true" />
            </span>
          </button>
          {hasValue && (
            <button
              type="button"
              aria-label="Clear date filter"
              className="absolute right-8 flex size-5 cursor-pointer items-center justify-center rounded text-[var(--ink-soft)] hover:bg-[var(--grey-soft)] hover:text-[var(--ink)]"
              onClick={clearRange}
            >
              <XIcon className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </Field>

      {open && (
        <div
          role="dialog"
          aria-label="Select indent date or date range"
          className="absolute left-0 z-30 mt-1 rounded-[4px] border border-[var(--border-strong)] bg-[var(--panel)] shadow-lg"
        >
          <p className="border-b border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[11.5px] text-[var(--ink-soft)]">
            {statusText}
          </p>
          <Calendar
            mode="range"
            resetOnSelect
            captionLayout="dropdown"
            weekStartsOn={1}
            startMonth={new Date(2020, 0)}
            endMonth={new Date(maxDay.getFullYear() + 5, 11)}
            disabled={{ after: maxDay }}
            month={month}
            onMonthChange={setMonth}
            selected={draftRange}
            onSelect={(range) => {
              setRangeError(null);
              setDraftRange(range);
            }}
          />
          {rangeError && (
            <p role="alert" className="px-3 pb-1 text-[11.5px] text-[var(--red)]">
              {rangeError}
            </p>
          )}
          <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] px-3 py-2 text-[12.5px]">
            <div className="flex items-center gap-3">
              <button type="button" className="cursor-pointer font-medium text-[var(--accent)] hover:underline" onClick={clearRange}>
                Clear
              </button>
              <button type="button" className="cursor-pointer font-medium text-[var(--accent)] hover:underline" onClick={pickToday}>
                Today
              </button>
            </div>
            <button type="button" className="btn btn-primary px-3 py-1 text-[12.5px]" onClick={applyRange}>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
