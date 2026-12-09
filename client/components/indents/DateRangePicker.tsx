"use client";

import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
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

// Single-box date range selector (SRS 10.3: Date Range filter) backed by
// react-day-picker in range mode, mapping directly to dateFrom / dateTo URL params.
export default function DateRangePicker({
  id,
  label,
  dateFrom,
  dateTo,
  onChange,
}: {
  id: string;
  label: string;
  dateFrom: string;
  dateTo: string;
  onChange: (dateFrom: string, dateTo: string) => void;
}) {
  const fromDate = parseIsoDate(dateFrom);
  const toDate = parseIsoDate(dateTo);
  const committedRange: DateRange | undefined =
    fromDate || toDate ? { from: fromDate, to: toDate } : undefined;

  const [open, setOpen] = useState(false);
  const [draftRange, setDraftRange] = useState<DateRange | undefined>(committedRange);
  const [month, setMonth] = useState<Date>(() => fromDate ?? toDate ?? new Date());
  const boxRef = useRef<HTMLDivElement>(null);

  const commitIncompleteAndClose = (current: DateRange | undefined) => {
    if (current?.from && !current.to) {
      const iso = toIsoDate(current.from);
      if (iso !== dateFrom || dateTo !== "") onChange(iso, "");
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        commitIncompleteAndClose(draftRange);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, draftRange, dateFrom, dateTo]);

  function toggleOpen() {
    if (open) {
      commitIncompleteAndClose(draftRange);
      return;
    }
    setDraftRange(committedRange);
    setMonth(fromDate ?? toDate ?? new Date());
    setOpen(true);
  }

  function handleSelect(range: DateRange | undefined) {
    setDraftRange(range);
    if (!range?.from) {
      onChange("", "");
      return;
    }
    if (range.from && range.to) {
      onChange(toIsoDate(range.from), toIsoDate(range.to));
      setOpen(false);
    }
  }

  function clearRange() {
    setDraftRange(undefined);
    onChange("", "");
    setOpen(false);
  }

  function pickToday() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    setMonth(today);
    setDraftRange({ from: today, to: undefined });
  }

  const displayRange = open ? draftRange : committedRange;
  const text = displayRange?.from
    ? displayRange.to
      ? `${formatDisplay(displayRange.from)} – ${formatDisplay(displayRange.to)}`
      : `${formatDisplay(displayRange.from)} – dd-mm-yyyy`
    : displayRange?.to
      ? `dd-mm-yyyy – ${formatDisplay(displayRange.to)}`
      : "dd-mm-yyyy – dd-mm-yyyy";

  const hasValue = Boolean(dateFrom || dateTo);
  const currentYear = new Date().getFullYear();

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
              aria-label="Clear date range"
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
          aria-label="Select date range"
          className="absolute left-0 z-30 mt-1 rounded-[4px] border border-[var(--border-strong)] bg-[var(--panel)] shadow-lg lg:right-0 lg:left-auto"
        >
          <Calendar
            mode="range"
            resetOnSelect
            captionLayout="dropdown"
            weekStartsOn={1}
            startMonth={new Date(2020, 0)}
            endMonth={new Date(currentYear + 5, 11)}
            month={month}
            onMonthChange={setMonth}
            selected={draftRange}
            onSelect={handleSelect}
          />
          <div className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2 text-[12.5px]">
            <button type="button" className="cursor-pointer font-medium text-[var(--accent)] hover:underline" onClick={clearRange}>
              Clear
            </button>
            <button type="button" className="cursor-pointer font-medium text-[var(--accent)] hover:underline" onClick={pickToday}>
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
