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
  /** Locale + options for rendering the running time. Defaults to hh:mm:ss (24h). */
  timeFormat?: Intl.DateTimeFormatOptions;
  locale?: string;
}

export const LiveClock = ({
  timeFormat = DEFAULT_TIME_FORMAT,
  locale = "en-US",
  className,
  ...props
}: ILiveClockProps) => {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // Seed on mount (avoids SSR/client hydration mismatch), then tick every second.
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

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
