"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import type { Locale } from "@/i18n/config";
import { formatDate, formatNumber, weekdayNames } from "@/i18n/format";
import { cn } from "@/lib/cn";
import { addDays, addMonths, dayOfMonth, monthWeeks, startOfMonth, weekday, type IsoDate } from "@/lib/dates";

export type DayLook = "open" | "off" | "edge" | "inside" | "marked";

export type CalendarDay = {
  look: DayLook;
  /** Read after the date, e.g. "unavailable" */
  status: string;
  selected?: boolean;
  disabled?: boolean;
};

export type CalendarLabels = {
  label: string;
  previousMonth: string;
  nextMonth: string;
  keyboardHelp: string;
};

type CalendarProps = {
  locale: Locale;
  labels: CalendarLabels;
  min: IsoDate;
  max: IsoDate;
  initialDate?: IsoDate;
  getDay: (date: IsoDate) => CalendarDay;
  onSelect: (date: IsoDate) => void;
};

const looks: Record<DayLook, string> = {
  open: "hover:bg-accent-soft font-semibold",
  off: "text-muted line-through decoration-1",
  edge: "bg-accent text-on-accent font-semibold",
  inside: "bg-accent-soft font-semibold",
  marked: "border-2 border-dashed border-text font-semibold",
};

/** Two months side by side need 14 touch-sized days and a gap. */
const TWO_MONTHS_WIDTH = 14 * 44 + 32;

/** Fits the calendar to the space it is given, not to the screen, so it works in any layout. */
function useMonthsShown(container: RefObject<HTMLElement | null>): number {
  const [months, setMonths] = useState(1);
  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver(([entry]) => setMonths(entry.contentRect.width >= TWO_MONTHS_WIDTH ? 2 : 1));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, [container]);
  return months;
}

/**
 * A month grid that follows the WAI-ARIA date grid pattern: one Tab stop, arrow keys to move,
 * Page Up/Down for months. It only knows about days; what a click means is up to the parent,
 * so guests (choosing a stay) and the admin (blocking nights) share it.
 */
export function Calendar({ locale, labels, min, max, initialDate = min, getDay, onSelect }: CalendarProps) {
  const helpId = useId();
  const container = useRef<HTMLDivElement>(null);
  const shouldFocus = useRef(false);
  const [active, setActive] = useState(initialDate);
  const [month, setMonth] = useState(startOfMonth(initialDate));

  const monthsShown = useMonthsShown(container);
  const visibleMonths = Array.from({ length: monthsShown }, (_, i) => addMonths(month, i));
  const isVisible = (date: IsoDate) => date >= month && date < addMonths(month, monthsShown);
  const canGoBack = month > startOfMonth(min);
  const canGoForward = addMonths(month, monthsShown) <= max;

  // The one day that Tab reaches. If the active day has been paged away, use the first visible one.
  const firstVisible = month > min ? month : min;
  const tabStop = isVisible(active) ? active : firstVisible;

  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    container.current?.querySelector<HTMLElement>(`[data-date="${active}"]`)?.focus();
  }, [active, month]);

  function moveTo(target: IsoDate) {
    const date = target < min ? min : target > max ? max : target;
    shouldFocus.current = true;
    setActive(date);
    if (date < month) setMonth(startOfMonth(date));
    else if (!isVisible(date)) setMonth(addMonths(startOfMonth(date), 1 - monthsShown));
  }

  function onKeyDown(event: KeyboardEvent, date: IsoDate) {
    const targets: Record<string, IsoDate> = {
      ArrowLeft: addDays(date, -1),
      ArrowRight: addDays(date, 1),
      ArrowUp: addDays(date, -7),
      ArrowDown: addDays(date, 7),
      Home: addDays(date, -weekday(date)),
      End: addDays(date, 6 - weekday(date)),
      PageUp: addMonths(date, event.shiftKey ? -12 : -1),
      PageDown: addMonths(date, event.shiftKey ? 12 : 1),
    };
    const target = targets[event.key];
    if (!target) return;
    event.preventDefault();
    moveTo(target);
  }

  const shortNames = weekdayNames(locale, "short");
  const longNames = weekdayNames(locale, "long");

  return (
    <div ref={container} role="group" aria-label={labels.label} aria-describedby={helpId} className="relative">
      <p id={helpId} className="sr-only">
        {labels.keyboardHelp}
      </p>

      <div className="absolute inset-x-0 top-0 flex justify-between">
        <MonthButton label={labels.previousMonth} enabled={canGoBack} onClick={() => setMonth(addMonths(month, -1))}>
          <ChevronLeft aria-hidden className="size-5" />
        </MonthButton>
        <MonthButton label={labels.nextMonth} enabled={canGoForward} onClick={() => setMonth(addMonths(month, 1))}>
          <ChevronRight aria-hidden className="size-5" />
        </MonthButton>
      </div>

      <div className={cn("grid gap-8", monthsShown === 2 && "grid-cols-2")}>
        {visibleMonths.map((shown) => (
          <div key={shown}>
            <h3
              id={`${helpId}-${shown}`}
              aria-live="polite"
              className="flex min-h-target items-center justify-center text-xl"
            >
              {formatDate(locale, shown, "month")}
            </h3>
            <table
              role="grid"
              aria-labelledby={`${helpId}-${shown}`}
              className="mt-2 w-full table-fixed border-separate border-spacing-y-1"
            >
              <thead>
                <tr>
                  {shortNames.map((name, i) => (
                    <th key={name} scope="col" abbr={longNames[i]} className="pb-1 text-sm font-normal text-muted">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {monthWeeks(shown).map((week, weekIndex) => (
                  <tr key={weekIndex}>
                    {week.map((date, i) => {
                      if (!date) return <td key={i} />;
                      const day = getDay(date);
                      return (
                        <td key={date} aria-selected={day.selected ?? false} className="p-0">
                          <button
                            type="button"
                            data-date={date}
                            tabIndex={date === tabStop ? 0 : -1}
                            aria-disabled={day.disabled || undefined}
                            aria-label={`${formatDate(locale, date, "full")}, ${day.status}`}
                            onClick={() => {
                              setActive(date);
                              onSelect(date);
                            }}
                            onKeyDown={(event) => onKeyDown(event, date)}
                            className={cn(
                              "relative flex min-h-target w-full items-center justify-center rounded-control tabular-nums focus-visible:z-10",
                              looks[day.look],
                              day.disabled && "cursor-not-allowed",
                            )}
                          >
                            {formatNumber(locale, dayOfMonth(date))}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}

type MonthButtonProps = { label: string; enabled: boolean; onClick: () => void; children: React.ReactNode };

/** Uses aria-disabled rather than disabled, so keyboard focus isn't lost at the first or last month. */
function MonthButton({ label, enabled, onClick, children }: MonthButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={!enabled || undefined}
      onClick={() => enabled && onClick()}
      className={cn(
        "z-10 grid size-target place-items-center rounded-full",
        enabled ? "hover:bg-accent-soft" : "cursor-not-allowed text-border-strong",
      )}
    >
      {children}
    </button>
  );
}

export function CalendarLegend({ items }: { items: { look: DayLook; label: string }[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
      {items.map(({ look, label }) => (
        <li key={label} className="flex items-center gap-2">
          <span aria-hidden className={cn("grid size-7 place-items-center rounded-control text-xs", looks[look])}>
            12
          </span>
          {label}
        </li>
      ))}
    </ul>
  );
}
