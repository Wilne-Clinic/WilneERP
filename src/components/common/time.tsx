// src/components/common/time.tsx

import { cn } from "@/lib/utils";

const DEFAULT_TIME_FORMAT: Intl.DateTimeFormatOptions = {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
};

export interface ITimeProps extends React.ComponentProps<"time"> {
  value: Date | null;
  timeFormat?: Intl.DateTimeFormatOptions;
  locale?: string;
}

/**
 * Pure presentational component that displays a time value.
 * Owns no state - pass a Date (e.g. from a ticking parent) via `value`.
 */
export const Time = ({
  value,
  timeFormat = DEFAULT_TIME_FORMAT,
  locale = "en-US",
  className,
  ...props
}: ITimeProps) => {
  return (
    <time
      suppressHydrationWarning
      className={cn("tabular-nums select-none", className)}
      {...props}
    >
      {value ? value.toLocaleTimeString(locale, timeFormat) : "--:--:--"}
    </time>
  );
};
