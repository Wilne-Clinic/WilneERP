// src/

"use client";

import { cn } from "@/lib/utils";

interface IStatusProps {
  label: string;
  value: string;
  className?: string;
}

const Status = ({ label, value, className }: IStatusProps) => (
  <div className="flex flex-col gap-1 px-4 py-3">
    <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
      {label}
    </span>
    <span className={cn("text-sm font-semibold text-foreground", className)}>
      {value}
    </span>
  </div>
);

export interface IWorkdaysProcessTimeProps {
  startLabel?: string;
  endLabel?: string;
  startTime?: string;
  endTime?: string;
  className?: string;
  timeFormat?: Intl.DateTimeFormatOptions;
  locale?: string;
}

export const WorkdaysProcessTime = ({
  startLabel = "Start",
  endLabel = "End",
  startTime = "--:--",
  endTime = "--:--",
  className,
  timeFormat,
  locale,
}: IWorkdaysProcessTimeProps) => {
  return (
    <div className={cn("rounded-md border border-border bg-muted/30", className)}>
      <div className="grid grid-cols-2 divide-primary/20 divide-x">
        <Status
          label={startLabel}
          value={startTime}
        />
        <Status
          label="Duration"
          value={endTime}
        />
      </div>
    </div>
  );
}
