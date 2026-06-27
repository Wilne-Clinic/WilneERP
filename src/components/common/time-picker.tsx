"use client";

import { useEffect, useRef } from "react";
import { ClockIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export type TimePickerMode = "12Hr" | "24Hr";

type TimePickerProps = {
  /** 24-hour value in "HH:mm" format (e.g. "09:00", "18:00"). */
  value: string;
  /** Always receives a 24-hour "HH:mm" string regardless of display mode. */
  onChange: (value: string) => void;
  /** Display as a 12- or 24-hour clock. Defaults to "12Hr". Stored value stays 24-hour. */
  mode?: TimePickerMode;
  /** Minute increment for the options list. Defaults to 5. */
  minuteStep?: number;
  /** Show the leading clock icon inside the trigger. Defaults to true. */
  showIcon?: boolean;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

const parseValue = (value: string): { hour: number; minute: number } => {
  const [h, m] = value.split(":");
  const hour = Number.parseInt(h, 10);
  const minute = Number.parseInt(m, 10);
  return {
    hour: Number.isNaN(hour) ? 0 : Math.min(23, Math.max(0, hour)),
    minute: Number.isNaN(minute) ? 0 : Math.min(59, Math.max(0, minute)),
  };
};

type ColumnProps = {
  label: string;
  options: { value: number | string; label: string }[];
  selected: number | string;
  onSelect: (value: number | string) => void;
};

/** A single scrollable column of selectable options inside the popover. */
const Column = ({ label, options, selected, onSelect }: ColumnProps) => {
  const listRef = useRef<HTMLDivElement>(null);

  // Scroll the selected option into view whenever it changes (incl. on open).
  useEffect(() => {
    const node = listRef.current?.querySelector<HTMLElement>(
      "[data-selected='true']",
    );
    node?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  return (
    <div
      ref={listRef}
      role="listbox"
      aria-label={label}
      className="flex max-h-56 flex-1 flex-col gap-1 overflow-y-auto px-1"
    >
      {options.map((opt) => {
        const isSelected = opt.value === selected;
        return (
          <Button
            key={opt.value}
            type="button"
            variant={isSelected ? "default" : "ghost"}
            size="sm"
            data-selected={isSelected}
            aria-selected={isSelected}
            role="option"
            className="justify-center font-medium tabular-nums"
            onClick={() => onSelect(opt.value)}
          >
            {opt.label}
          </Button>
        );
      })}
    </div>
  );
};

/**
 * Reusable time field with a single input-like trigger that opens a popover of
 * hour / minute (and AM-PM in 12-hour mode) columns, mirroring a native time
 * control. Built from the shadcn Popover + Button components for consistency.
 * The stored value is always a 24-hour "HH:mm" string so it converts cleanly to
 * a time object, while `mode` only controls how it is displayed.
 */
export const TimePicker = ({
  value,
  onChange,
  mode = "12Hr",
  minuteStep = 5,
  showIcon = true,
  disabled,
  className,
  "aria-label": ariaLabel,
}: TimePickerProps) => {
  const { hour, minute } = parseValue(value);
  const is12 = mode === "12Hr";

  const emit = (nextHour: number, nextMinute: number) => {
    onChange(`${pad(nextHour)}:${pad(nextMinute)}`);
  };

  // Build option lists.
  const hourOptions = (
    is12
      ? Array.from({ length: 12 }, (_, i) => i + 1) // 1..12
      : Array.from({ length: 24 }, (_, i) => i) // 0..23
  ).map((h) => ({ value: h, label: is12 ? pad(h) : pad(h) }));

  const minuteValues = new Set<number>();
  for (let m = 0; m < 60; m += minuteStep) minuteValues.add(m);
  minuteValues.add(minute); // include off-step current value
  const minuteOptions = Array.from(minuteValues)
    .sort((a, b) => a - b)
    .map((m) => ({ value: m, label: pad(m) }));

  const period: "AM" | "PM" = hour < 12 ? "AM" : "PM";
  const displayHour = is12 ? hour % 12 || 12 : hour;

  const handleHour = (v: number | string) => {
    const h = Number(v);
    if (!is12) return emit(h, minute);
    const base = h % 12; // 12 -> 0
    emit(period === "PM" ? base + 12 : base, minute);
  };

  const handleMinute = (v: number | string) => {
    emit(hour, Number(v));
  };

  const handlePeriod = (v: number | string) => {
    const base = hour % 12;
    emit(v === "PM" ? base + 12 : base, minute);
  };

  // Formatted text shown in the trigger.
  const displayText = is12
    ? `${pad(displayHour)}:${pad(minute)} ${period}`
    : `${pad(hour)}:${pad(minute)}`;

  return (
    <Popover>
      <PopoverTrigger
        disabled={disabled}
        aria-label={ariaLabel}
        className={cn(
          "flex h-7 w-fit items-center justify-between gap-1.5 rounded-md border border-input bg-input/20 px-2 py-1.5 text-xs/relaxed whitespace-nowrap transition-colors outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30",
          className,
        )}
      >
        <span className="tabular-nums">{displayText}</span>
        {showIcon && (
          <ClockIcon className="size-3.5 shrink-0 text-muted-foreground" />
        )}
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-auto flex-row gap-0 p-1.5"
      >
        <Column
          label="Hour"
          options={hourOptions}
          selected={is12 ? displayHour : hour}
          onSelect={handleHour}
        />
        <Column
          label="Minute"
          options={minuteOptions}
          selected={minute}
          onSelect={handleMinute}
        />
        {is12 && (
          <Column
            label="AM or PM"
            options={[
              { value: "AM", label: "AM" },
              { value: "PM", label: "PM" },
            ]}
            selected={period}
            onSelect={handlePeriod}
          />
        )}
      </PopoverContent>
    </Popover>
  );
};
