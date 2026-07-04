"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import {
  IEmployeeWorkday,
  WorkdayStatus,
} from "@/services/Workdays/projections/EmployeeWorkdays/schema";

// Human-friendly label + dot color for each status.
const STATUS_META: Record<WorkdayStatus, { label: string; dot: string }> = {
  NotArrived: { label: "Not arrived", dot: "bg-muted-foreground/40" },
  OnDuty: { label: "On duty", dot: "bg-emerald-500" },
  OnBreak: { label: "On break", dot: "bg-sky-500" },
  CheckedOut: { label: "Checked out", dot: "bg-muted-foreground" },
  OnLeave: { label: "On leave", dot: "bg-violet-500" },
  Absent: { label: "Absent", dot: "bg-destructive" },
  DayOff: { label: "Day off", dot: "bg-muted-foreground/40" },
};

// Statuses where the employee is actively on the clock (total keeps counting).
const ACTIVE_STATUSES: WorkdayStatus[] = ["OnDuty", "OnBreak"];

const DEFAULT_TIME_FORMAT: Intl.DateTimeFormatOptions = {
  hour: "numeric",
  minute: "2-digit",
};

const formatTime = (
  date: Date | null | undefined,
  options: Intl.DateTimeFormatOptions,
  locale: string,
) => {
  if (!date) return "—";
  return new Date(date).toLocaleTimeString(locale, options);
};

const formatDuration = (ms: number, withSeconds: boolean) => {
  if (ms <= 0) return withSeconds ? "0s" : "0m";
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (hours > 0 || minutes > 0) parts.push(`${minutes}m`);
  if (withSeconds || parts.length === 0) parts.push(`${seconds}s`);
  return parts.join(" ");
};

type WorkdaySummaryProps = {
  workday: IEmployeeWorkday | null;
  /** Locale + options for rendering the In/Out clock times. */
  timeFormat?: Intl.DateTimeFormatOptions;
  locale?: string;
};

export const WorkdaySummary = ({
  workday,
  timeFormat = DEFAULT_TIME_FORMAT,
  locale = "en-US",
}: WorkdaySummaryProps) => {
  const status: WorkdayStatus = workday?.status ?? "NotArrived";
  const timedIn = workday?.timedIn ? new Date(workday.timedIn) : null;
  const timedOut = workday?.timedOut ? new Date(workday.timedOut) : null;
  const isActive = ACTIVE_STATUSES.includes(status) && !!timedIn && !timedOut;

  // While on the clock, tick once a second so the live total counts in seconds.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!isActive) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [isActive]);

  let total = "—";
  if (timedIn && timedOut) {
    total = formatDuration(timedOut.getTime() - timedIn.getTime(), false);
  } else if (timedIn && isActive) {
    total = formatDuration(now - timedIn.getTime(), true);
  }

  const meta = STATUS_META[status];
  // Lateness is independent of the live status, so surface it as its own badge.
  const showLate = !!workday?.isLate && status !== "NotArrived" && status !== "DayOff";

  return (
    <div className="rounded-lg border border-border bg-muted/30">
      <div className="flex items-center gap-2 px-4 pt-3">
        <span className={cn("size-2 rounded-full", meta.dot)} aria-hidden="true" />
        <span className="text-sm font-medium text-foreground">{meta.label}</span>
        {showLate && (
          <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-600">
            Late
          </span>
        )}
        {isActive && (
          <span className="ml-auto text-xs text-muted-foreground">Live</span>
        )}
      </div>

      <div className="grid grid-cols-3 px-2 py-3">
        <Stat label="In" value={formatTime(timedIn, timeFormat, locale)} />
        <Stat
          label="Out"
          value={formatTime(timedOut, timeFormat, locale)}
          className="border-x border-border"
        />
        <Stat
          label="Total"
          value={total}
          valueClassName={cn(isActive && "tabular-nums")}
        />
      </div>
    </div>
  );
};

type StatProps = {
  label: string;
  value: string;
  className?: string;
  valueClassName?: string;
};

const Stat = ({ label, value, className, valueClassName }: StatProps) => (
  <div className={cn("flex flex-col items-center gap-1 px-2", className)}>
    <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
      {label}
    </span>
    <span className={cn("text-base font-semibold text-foreground", valueClassName)}>
      {value}
    </span>
  </div>
);
