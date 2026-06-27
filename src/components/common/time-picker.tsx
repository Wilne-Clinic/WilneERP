"use client";

import { ClockIcon } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  /** Show the leading clock icon. Defaults to true. */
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

/**
 * Reusable time field built entirely from the shadcn Select component for
 * consistency with the rest of the UI. Renders hour / minute (and AM-PM in
 * 12-hour mode) dropdowns behind a leading clock icon, matching the v121 look.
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

  // Build the option lists.
  const hourOptions = is12
    ? Array.from({ length: 12 }, (_, i) => i + 1) // 1..12
    : Array.from({ length: 24 }, (_, i) => i); // 0..23

  const minuteValues = new Set<number>();
  for (let m = 0; m < 60; m += minuteStep) minuteValues.add(m);
  minuteValues.add(minute); // include off-step current value
  const minuteOptions = Array.from(minuteValues).sort((a, b) => a - b);

  const period: "AM" | "PM" = hour < 12 ? "AM" : "PM";
  const displayHour = is12 ? hour % 12 || 12 : hour;

  const handleHour = (v: string | null) => {
    if (v === null) return;
    const h = Number.parseInt(v, 10);
    if (Number.isNaN(h)) return;
    if (!is12) return emit(h, minute);
    const base = h % 12; // 12 -> 0
    emit(period === "PM" ? base + 12 : base, minute);
  };

  const handleMinute = (v: string | null) => {
    if (v === null) return;
    const m = Number.parseInt(v, 10);
    if (!Number.isNaN(m)) emit(hour, m);
  };

  const handlePeriod = (v: string | null) => {
    if (v === null) return;
    const base = hour % 12;
    emit(v === "PM" ? base + 12 : base, minute);
  };

  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      role="group"
      aria-label={ariaLabel}
    >
      {showIcon && (
        <ClockIcon className="size-3.5 shrink-0 text-muted-foreground" />
      )}
      <Select
        value={is12 ? String(displayHour) : pad(hour)}
        onValueChange={handleHour}
        disabled={disabled}
      >
        <SelectTrigger className="w-14" aria-label="Hour">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {hourOptions.map((h) => (
            <SelectItem key={h} value={is12 ? String(h) : pad(h)}>
              {is12 ? h : pad(h)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <span className="text-xs text-muted-foreground">:</span>

      <Select
        value={pad(minute)}
        onValueChange={handleMinute}
        disabled={disabled}
      >
        <SelectTrigger className="w-14" aria-label="Minute">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {minuteOptions.map((m) => (
            <SelectItem key={m} value={pad(m)}>
              {pad(m)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {is12 && (
        <Select
          value={period}
          onValueChange={handlePeriod}
          disabled={disabled}
        >
          <SelectTrigger className="w-16" aria-label="AM or PM">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="AM">AM</SelectItem>
            <SelectItem value="PM">PM</SelectItem>
          </SelectContent>
        </Select>
      )}
    </div>
  );
};
