"use client";

import { useMemo } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type TimePickerMode = "12Hr" | "24Hr";

type TimePickerProps = {
  /** 24-hour value in "HH:mm" format (e.g. "09:00", "18:30"). */
  value: string;
  /** Receives a 24-hour "HH:mm" string regardless of display format. */
  onChange: (value: string) => void;
  /** Display as a 12- or 24-hour clock. Defaults to "24Hr". The stored value stays 24-hour. */
  mode?: TimePickerMode;
  /** Minute increment for the options list. Defaults to 5. */
  minuteStep?: number;
  disabled?: boolean;
  "aria-label"?: string;
};

const pad = (n: number) => n.toString().padStart(2, "0");

const parseValue = (value: string) => {
  const [h, m] = value.split(":");
  const hour = Number.parseInt(h ?? "", 10);
  const minute = Number.parseInt(m ?? "", 10);
  return {
    hour: Number.isNaN(hour) ? 0 : Math.min(23, Math.max(0, hour)),
    minute: Number.isNaN(minute) ? 0 : Math.min(59, Math.max(0, minute)),
  };
};

export const TimePicker = ({
  value,
  onChange,
  mode = "24Hr",
  minuteStep = 5,
  disabled,
  "aria-label": ariaLabel,
}: TimePickerProps) => {
  const { hour, minute } = parseValue(value);
  const is12 = mode === "12Hr";
  const period = hour < 12 ? "AM" : "PM";

  const hourOptions = useMemo(
    () =>
      is12
        ? Array.from({ length: 12 }, (_, i) => i + 1) // 1..12
        : Array.from({ length: 24 }, (_, i) => i), // 0..23
    [is12],
  );

  // Step-based minutes, but always include the current minute so off-step
  // values (e.g. loaded data) remain selectable.
  const minuteOptions = useMemo(() => {
    const step = Math.max(1, minuteStep);
    const base = Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step);
    if (!base.includes(minute)) {
      base.push(minute);
      base.sort((a, b) => a - b);
    }
    return base;
  }, [minuteStep, minute]);

  const displayHour = is12 ? (hour % 12 === 0 ? 12 : hour % 12) : hour;

  const emit = (nextHour24: number, nextMinute: number) =>
    onChange(`${pad(nextHour24)}:${pad(nextMinute)}`);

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
    <div className="flex items-center gap-1" aria-label={ariaLabel}>
      <Select
        value={String(displayHour)}
        onValueChange={handleHour}
        disabled={disabled}
      >
        <SelectTrigger className="w-16" aria-label="Hour">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {hourOptions.map((h) => (
            <SelectItem key={h} value={String(h)}>
              {is12 ? h : pad(h)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <span className="text-muted-foreground">:</span>

      <Select
        value={String(minute)}
        onValueChange={handleMinute}
        disabled={disabled}
      >
        <SelectTrigger className="w-16" aria-label="Minute">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {minuteOptions.map((m) => (
            <SelectItem key={m} value={String(m)}>
              {pad(m)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {is12 && (
        <Select value={period} onValueChange={handlePeriod} disabled={disabled}>
          <SelectTrigger className="w-18" aria-label="AM or PM">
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
