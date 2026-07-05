// src/features/workdays/components/AttendancePanel/AttendanceStatus.tsx

"use client";

import { ProcessTime } from "@/components/common/process-time";
import { IProcessTime } from "@/lib/dt";
import { cn } from "@/lib/utils";
import { IEmployeeWorkday, WorkdayStatus } from "@/services/Workdays/projections/EmployeeWorkdays/schema";

const STATUS_META: Record<WorkdayStatus, { label: string; dot: string }> = {
  Scheduled: { label: "Not Clocked In", dot: "bg-muted-foreground/40" },
  OnDuty: { label: "Working", dot: "bg-emerald-500" },
  Completed: { label: "Completed", dot: "bg-muted-foreground" },
  OnLeave: { label: "On Leave", dot: "bg-violet-500" },
  Absent: { label: "Absent", dot: "bg-destructive" },
  DayOff: { label: "Day Off", dot: "bg-muted-foreground/40" },
};

const DEFAULT_TIME_FORMAT: Intl.DateTimeFormatOptions = {
  hour: "numeric",
  minute: "2-digit",
};

const toProcessTime = (workday: IEmployeeWorkday | null): IProcessTime | null => {
  if (!workday?.timedIn) return null;
  return {
    start: new Date(workday.timedIn),
    end: workday.timedOut ? new Date(workday.timedOut) : undefined,
  };
};

export interface IAttendanceStatusProps {
  workday: IEmployeeWorkday | null;
  now: Date;
  timeFormat?: Intl.DateTimeFormatOptions;
  locale?: string;
}

export const AttendanceStatus = ({
  workday,
  now,
  timeFormat = DEFAULT_TIME_FORMAT,
  locale = "en-US",
}: IAttendanceStatusProps) => {
  const status: WorkdayStatus = workday?.status ?? "Scheduled";
  const meta = STATUS_META[status];
  const showLate = !!workday?.isLate && status !== "Scheduled" && status !== "DayOff";

  return (
    <div className="flex flex-col gap-3">
      <ProcessTime
        process={toProcessTime(workday)}
        now={now}
        timeFormat={timeFormat}
        locale={locale}
      />
      <div className="flex items-center gap-2">
        <span className={cn("size-2 rounded-full", meta.dot)} aria-hidden="true" />
        <span className="text-sm font-medium text-foreground">{meta.label}</span>
        {showLate && (
          <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-600">
            Late
          </span>
        )}
      </div>
    </div>
  );
};
