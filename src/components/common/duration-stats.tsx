// src/components/common/duration-stats.tsx

"use client";

import { cn } from "@/lib/utils";
import { formatDuration, getActiveDuration, ITimeIntervals } from "@/lib/dt";

interface IStatProps {
  label: string;
  value: string;
  className?: string;
}

const Stat = ({ label, value, className }: IStatProps) => (
  <div className="flex flex-col gap-1 px-4 py-3">
    <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground select-none">
      {label}
    </span>
    <span className={cn("text-sm font-semibold text-foreground select-none", className)}>
      {value}
    </span>
  </div>
);

const DEFAULT_TIME_FORMAT: Intl.DateTimeFormatOptions = {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
};

export interface IDurationStatsProps {
  now: Date;
  timeIntervals: ITimeIntervals | null;
  startLabel?: string;
  durationLabel?: string;
  withSeconds?: boolean;
  className?: string;
  timeFormat?: Intl.DateTimeFormatOptions;
  locale?: string;
}

export const DurationStats = ({
  now,
  timeIntervals,
  startLabel = "Start",
  durationLabel = "Duration",
  withSeconds = true,
  className,
  timeFormat = DEFAULT_TIME_FORMAT,
  locale = "en-US",
}: IDurationStatsProps) => {
  const startTime = timeIntervals?.start
    ? timeIntervals.start.toLocaleTimeString(locale, timeFormat)
    : "--:--";

  const duration = timeIntervals
    ? formatDuration(getActiveDuration(timeIntervals, now), withSeconds)
    : "--:--:--";

  return (
    <div className={cn("rounded-md border border-border bg-muted/30", className)}>
      <div className="grid grid-cols-2 divide-primary/20 divide-x">
        <Stat label={startLabel} value={startTime} />
        <Stat label={durationLabel} value={duration} />
      </div>
    </div>
  );
};
