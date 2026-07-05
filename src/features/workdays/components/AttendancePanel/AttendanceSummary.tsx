// src/features/workdays/components/AttendanceProcess/AttendanceSummary.tsx

"use client";

import { WorkdaysProcessTime } from "@/components/common/workdays-process-time";
import { cn } from "@/lib/utils";
import { IEmployeeWorkday, WorkdayStatus } from "@/services/Workdays/projections/EmployeeWorkdays/schema";

/* Old Ones
const STATUS_META: Record<WorkdayStatus, { label: string; dot: string }> = {
  NotArrived: { label: "Not arrived", dot: "bg-muted-foreground/40" },
  OnDuty: { label: "On duty", dot: "bg-emerald-500" },
  OnBreak: { label: "On break", dot: "bg-sky-500" },
  CheckedOut: { label: "Checked out", dot: "bg-muted-foreground" },
  OnLeave: { label: "On leave", dot: "bg-violet-500" },
  Absent: { label: "Absent", dot: "bg-destructive" },
  DayOff: { label: "Day off", dot: "bg-muted-foreground/40" },
*/


const STATUS_META: Record<WorkdayStatus, { label: string; dot: string }> = {
  Scheduled: { label: "Not Clocked In", dot: "bg-muted-foreground/40" },
  OnDuty: { label: "Working", dot: "bg-emerald-500" },
};

const DEFAULT_TIME_FORMAT: Intl.DateTimeFormatOptions = {
  hour: "numeric",
  minute: "2-digit",
};

const formatTime = (
  date: Date | null | undefined,
  options: Intl.DateTimeFormatOptions,
  locale: string,
) => (date ? date.toLocaleTimeString(locale, options) : undefined);

const formatDuration = (ms: number) => {
  if (ms <= 0) return "0m";
  const totalMinutes = Math.floor(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
};

export interface IAttendanceSummaryProps {
  workday: IEmployeeWorkday | null;
  now: Date | null;
  timeFormat?: Intl.DateTimeFormatOptions;
  locale?: string;
}

export const AttendanceSummary = ({
  workday,
  now,
  timeFormat = DEFAULT_TIME_FORMAT,
  locale = "en-US",
}: IAttendanceSummaryProps) => {
  const status: WorkdayStatus = workday?.status ?? "Scheduled";
  const meta = STATUS_META[status];
  const showLate = !!workday?.isLate && status !== "Scheduled" && status !== "DayOff";

  const timedIn = workday?.timedIn ? new Date(workday.timedIn) : null;
  const timedOut = workday?.timedOut ? new Date(workday.timedOut) : null;
  const duration = timedIn
    ? formatDuration((timedOut ?? now ?? timedIn).getTime() - timedIn.getTime())
    : undefined;

  return (
    <div>
      <WorkdaysProcessTime
        startTime={formatTime(timedIn, timeFormat, locale)}
        endTime={duration}
      />
    </div>
  );
};
