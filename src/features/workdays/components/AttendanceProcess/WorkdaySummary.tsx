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
  Present: { label: "Present", dot: "bg-emerald-500" },
  Late: { label: "Late", dot: "bg-amber-500" },
  OnBreak: { label: "On break", dot: "bg-sky-500" },
  OffDuty: { label: "Off duty", dot: "bg-muted-foreground" },
  Leave: { label: "On leave", dot: "bg-violet-500" },
  Absent: { label: "Absent", dot: "bg-destructive" },
};

// Statuses where the employee is actively on the clock (total keeps counting).
const ACTIVE_STATUSES: WorkdayStatus[] = ["Present", "Late", "OnBreak"];

const formatTime = (date?: Date | null) => {
  if (!date) return "—";
  return new Date(date).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
};

const formatDuration = (ms: number) => {
  if (ms <= 0) return "0m";
  const totalMinutes = Math.floor(ms / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes}m`;
  return `${hours}h ${minutes}m`;
};

type WorkdaySummaryProps = {
  workday: IEmployeeWorkday | null;
};

export const WorkdaySummary = ({ workday }: WorkdaySummaryProps) => {
  const status: WorkdayStatus = workday?.status ?? "NotArrived";
  const timedIn = workday?.timedIn ? new Date(workday.timedIn) : null;
  const timedOut = workday?.timedOut ? new Date(workday.timedOut) : null;
  const isActive = ACTIVE_STATUSES.includes(status) && !!timedIn && !timedOut;

  // While on the clock, tick once a minute so the live total stays current.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!isActive) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, [isActive]);

  let total = "—";
  if (timedIn && timedOut) {
    total = formatDuration(timedOut.getTime() - timedIn.getTime());
  } else if (timedIn && isActive) {
    total = formatDuration(now - timedIn.getTime());
  }

  const meta = STATUS_META[status];

  return (
    <div className="rounded-lg border border-border bg-muted/30">
      <div className="flex items-center gap-2 px-4 pt-3">
        <span className={cn("size-2 rounded-full", meta.dot)} aria-hidden="true" />
        <span className="text-sm font-medium text-foreground">{meta.label}</span>
        {isActive && (
          <span className="ml-auto text-xs text-muted-foreground">Live</span>
        )}
      </div>

      <div className="grid grid-cols-3 px-2 py-3">
        <Stat label="In" value={formatTime(timedIn)} />
        <Stat label="Out" value={formatTime(timedOut)} className="border-x border-border" />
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
