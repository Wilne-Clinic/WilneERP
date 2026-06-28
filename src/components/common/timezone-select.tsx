"use client";

import { useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DEFAULT_TIMEZONE } from "@/services/HR/projections/EmployeeProfiles/schema";

// Re-exported for convenience so consumers can grab both from one module.
export { DEFAULT_TIMEZONE };

/**
 * UTC offsets (in hours) paired with a representative major city. Stored in the
 * database as the numeric `value` (e.g. { timezone: 7 }). Fractional offsets
 * cover the half/quarter-hour zones that real regions use.
 */
export const TIMEZONES: { value: number; city: string }[] = [
  { value: -12, city: "Baker Island" },
  { value: -11, city: "Pago Pago" },
  { value: -10, city: "Honolulu" },
  { value: -9.5, city: "Marquesas Islands" },
  { value: -9, city: "Anchorage" },
  { value: -8, city: "Los Angeles" },
  { value: -7, city: "Denver" },
  { value: -6, city: "Mexico City" },
  { value: -5, city: "New York" },
  { value: -4, city: "Santiago" },
  { value: -3.5, city: "St. John's" },
  { value: -3, city: "São Paulo" },
  { value: -2, city: "South Georgia" },
  { value: -1, city: "Azores" },
  { value: 0, city: "London" },
  { value: 1, city: "Paris" },
  { value: 2, city: "Cairo" },
  { value: 3, city: "Moscow" },
  { value: 3.5, city: "Tehran" },
  { value: 4, city: "Dubai" },
  { value: 4.5, city: "Kabul" },
  { value: 5, city: "Karachi" },
  { value: 5.5, city: "Mumbai" },
  { value: 5.75, city: "Kathmandu" },
  { value: 6, city: "Dhaka" },
  { value: 6.5, city: "Yangon" },
  { value: 7, city: "Bangkok" },
  { value: 8, city: "Singapore" },
  { value: 9, city: "Tokyo" },
  { value: 9.5, city: "Adelaide" },
  { value: 10, city: "Sydney" },
  { value: 10.5, city: "Lord Howe Island" },
  { value: 11, city: "Nouméa" },
  { value: 12, city: "Auckland" },
  { value: 12.75, city: "Chatham Islands" },
  { value: 13, city: "Nuku'alofa" },
  { value: 14, city: "Kiritimati" },
];

/** Formats a numeric offset as a UTC label, e.g. 7 -> "UTC+7", 5.5 -> "UTC+5:30", 0 -> "UTC". */
export function formatOffset(offset: number): string {
  if (offset === 0) return "UTC";
  const sign = offset > 0 ? "+" : "-";
  const abs = Math.abs(offset);
  const hours = Math.floor(abs);
  const minutes = Math.round((abs - hours) * 60);
  return minutes === 0
    ? `UTC${sign}${hours}`
    : `UTC${sign}${hours}:${String(minutes).padStart(2, "0")}`;
}

/** Full option label, e.g. "(UTC+7) - Bangkok". */
export function formatTimezoneLabel(value: number, city: string): string {
  return `(${formatOffset(value)}) - ${city}`;
}

type TimezoneSelectProps = {
  value?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
  "aria-label"?: string;
};

export const TimezoneSelect = ({
  value,
  onChange,
  disabled,
  className,
  placeholder = "Select timezone",
  "aria-label": ariaLabel,
}: TimezoneSelectProps) => {
  const timezones = useMemo(() => TIMEZONES, []);
  const cityByValue = useMemo(
    () => new Map(TIMEZONES.map((tz) => [String(tz.value), tz.city])),
    [],
  );

  return (
    <Select
      value={value === undefined ? undefined : String(value)}
      onValueChange={(v) => v !== "" && onChange?.(Number(v))}
      disabled={disabled}
    >
      <SelectTrigger className={className} aria-label={ariaLabel ?? "Timezone"}>
        <SelectValue placeholder={placeholder}>
          {(val: string) =>
            val === "" || val == null
              ? placeholder
              : formatTimezoneLabel(Number(val), cityByValue.get(val) ?? "")
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent className="max-h-72">
        {timezones.map((tz) => (
          <SelectItem key={tz.value} value={String(tz.value)}>
            {formatTimezoneLabel(tz.value, tz.city)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
