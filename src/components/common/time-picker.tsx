"use client";

import { ClockIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type TimePickerProps = {
  /** 24-hour value in "HH:mm" format (e.g. "09:00", "18:00"). */
  value: string;
  /** Always receives a 24-hour "HH:mm" string. */
  onChange: (value: string) => void;
  /** Show the leading clock icon. Defaults to true. */
  showIcon?: boolean;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
};

/**
 * Reusable time field built on the native time input, matching the v121 style:
 * a leading clock icon followed by the input. The browser renders the value as
 * 12- or 24-hour based on the user's OS locale, while the stored value is always
 * a 24-hour "HH:mm" string so it converts cleanly to a time object.
 */
export const TimePicker = ({
  value,
  onChange,
  showIcon = true,
  disabled,
  className,
  "aria-label": ariaLabel,
}: TimePickerProps) => {
  return (
    <div className="flex items-center gap-2">
      {showIcon && (
        <ClockIcon className="size-3.5 shrink-0 text-muted-foreground" />
      )}
      <Input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={cn("w-28", className)}
        aria-label={ariaLabel}
      />
    </div>
  );
};
