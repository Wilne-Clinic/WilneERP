// src/components/common/live-clock.tsx

"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const DEFAULT_TIME_FORMAT: Intl.DateTimeFormatOptions = {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
};

export interface ILiveClockProps extends React.ComponentProps<"time"> {
  /**
   * Controlled mode: pass the current time from a parent that owns the tick
   * (e.g. WorkdaysCard). When omitted, the clock ticks on its own every second.
   */
  now?: Date | null;
  /** Locale + options for rendering the running time. Defaults to hh:mm:ss (24h). */
  timeFormat?: Intl.DateTimeFormatOptions;
  locale?: string;
}

export const LiveClock = ({
  now: controlledNow,
  timeFormat = DEFAULT_TIME_FORMAT,
  locale = "en-US",
  className,
  ...props
}: ILiveClockProps) => {
  const isControlled = controlledNow !== undefined;
  const [internalNow, setInternalNow] = useState<Date | null>(null);

  useEffect(() => {
    if (isControlled) return;
    // Seed on mount (avoids SSR/client hydration mismatch), then tick every second.
    setInternalNow(new Date());
    const timer = setInterval(() => setInternalNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, [isControlled]);

  const now = isControlled ? controlledNow : internalNow;

  return (
    <time
      suppressHydrationWarning
      className={cn("tabular-nums", className)}
      {...props}
    >
      {now ? now.toLocaleTimeString(locale, timeFormat) : "--:--:--"}
    </time>
  );
};
