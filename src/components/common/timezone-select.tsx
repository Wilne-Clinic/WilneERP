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

/** Curated fallback list used when Intl.supportedValuesOf is unavailable. */
const FALLBACK_TIMEZONES = [
  "UTC",
  "Asia/Bangkok",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Asia/Shanghai",
  "Asia/Kolkata",
  "Asia/Dubai",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "Australia/Sydney",
];

function getTimezones(): string[] {
  try {
    const supported = (
      Intl as typeof Intl & {
        supportedValuesOf?: (key: string) => string[];
      }
    ).supportedValuesOf?.("timeZone");
    if (supported && supported.length > 0) return supported;
  } catch {
    // fall through to curated list
  }
  return FALLBACK_TIMEZONES;
}

type TimezoneSelectProps = {
  value?: string;
  onChange?: (value: string) => void;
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
  const timezones = useMemo(() => getTimezones(), []);

  return (
    <Select value={value} onValueChange={(v) => v && onChange?.(v)} disabled={disabled}>
      <SelectTrigger className={className} aria-label={ariaLabel ?? "Timezone"}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="max-h-72">
        {timezones.map((tz) => (
          <SelectItem key={tz} value={tz}>
            {tz.replace(/_/g, " ")}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
