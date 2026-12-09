"use client";

import * as React from "react";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  DayPicker,
  getDefaultClassNames,
  type ChevronProps,
  type DayButtonProps,
  type RootProps,
} from "react-day-picker";

const cn = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(" ");

function CalendarRoot({ className, rootRef, ...props }: RootProps) {
  return <div data-slot="calendar" ref={rootRef} className={cn(className)} {...props} />;
}

function CalendarChevron({ className, orientation, ...props }: ChevronProps) {
  if (orientation === "left") return <ChevronLeftIcon className={cn("size-4", className)} {...props} />;
  if (orientation === "right") return <ChevronRightIcon className={cn("size-4", className)} {...props} />;
  return <ChevronDownIcon className={cn("size-3.5 text-[var(--ink-soft)]", className)} {...props} />;
}

function CalendarDayButton({ className, modifiers, ...props }: DayButtonProps) {
  const defaultClassNames = getDefaultClassNames();
  const ref = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  return (
    <button
      ref={ref}
      type="button"
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "flex aspect-square size-auto w-full min-w-(--cell-size) cursor-pointer items-center justify-center rounded-[3px] text-[13px] font-normal leading-none transition-colors",
        "hover:bg-[var(--grey-soft)] focus-visible:relative focus-visible:z-10",
        "disabled:cursor-not-allowed disabled:text-[var(--ink-soft)] disabled:opacity-75 disabled:hover:bg-transparent",
        "data-[selected-single=true]:bg-[var(--navy)] data-[selected-single=true]:font-semibold data-[selected-single=true]:text-white data-[selected-single=true]:hover:bg-[var(--navy-dark)]",
        "data-[range-start=true]:bg-[var(--navy)] data-[range-start=true]:font-semibold data-[range-start=true]:text-white data-[range-start=true]:hover:bg-[var(--navy-dark)]",
        "data-[range-end=true]:bg-[var(--navy)] data-[range-end=true]:font-semibold data-[range-end=true]:text-white data-[range-end=true]:hover:bg-[var(--navy-dark)]",
        "data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-[var(--accent-soft)] data-[range-middle=true]:text-[var(--navy)] data-[range-middle=true]:hover:bg-[#d8e3f5]",
        defaultClassNames.day_button,
        className
      )}
      {...props}
    />
  );
}

export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      className={cn("group/calendar bg-[var(--panel)] p-3 [--cell-size:2rem]", className)}
      formatters={{
        formatMonthDropdown: (date) => date.toLocaleString("default", { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
        month: cn("flex w-full flex-col gap-3", defaultClassNames.month),
        nav: cn("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", defaultClassNames.nav),
        button_previous: cn(
          "inline-flex size-(--cell-size) cursor-pointer items-center justify-center rounded-[3px] p-0 text-[var(--ink-soft)] select-none hover:bg-[var(--grey-soft)] hover:text-[var(--ink)] aria-disabled:opacity-40",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          "inline-flex size-(--cell-size) cursor-pointer items-center justify-center rounded-[3px] p-0 text-[var(--ink-soft)] select-none hover:bg-[var(--grey-soft)] hover:text-[var(--ink)] aria-disabled:opacity-40",
          defaultClassNames.button_next
        ),
        month_caption: cn("flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)", defaultClassNames.month_caption),
        dropdowns: cn("flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-[13px] font-semibold", defaultClassNames.dropdowns),
        dropdown_root: cn("relative rounded-[3px] border border-[var(--border-strong)] bg-[var(--panel)]", defaultClassNames.dropdown_root),
        dropdown: cn("absolute inset-0 cursor-pointer opacity-0", defaultClassNames.dropdown),
        caption_label: cn(
          "flex items-center gap-1 font-semibold text-[var(--ink)] select-none",
          captionLayout === "label" ? "text-[13.5px]" : "h-7 rounded-[3px] pr-1.5 pl-2 text-[13px]",
          defaultClassNames.caption_label
        ),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn("flex-1 text-center text-[11.5px] font-semibold text-[var(--ink-soft)] select-none", defaultClassNames.weekday),
        week: cn("mt-1 flex w-full", defaultClassNames.week),
        day: cn("group/day relative aspect-square h-full w-full p-0 text-center select-none", defaultClassNames.day),
        range_start: cn("rounded-l-[3px] bg-[var(--accent-soft)]", defaultClassNames.range_start),
        range_middle: cn("rounded-none bg-[var(--accent-soft)]", defaultClassNames.range_middle),
        range_end: cn("rounded-r-[3px] bg-[var(--accent-soft)]", defaultClassNames.range_end),
        today: cn("rounded-[3px] font-semibold ring-1 ring-[var(--accent)]", defaultClassNames.today),
        outside: cn("text-[var(--ink-soft)] opacity-45", defaultClassNames.outside),
        disabled: cn("cursor-not-allowed", defaultClassNames.disabled),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: CalendarRoot,
        Chevron: CalendarChevron,
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  );
}
