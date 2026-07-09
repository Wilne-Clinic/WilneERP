"use client";

import { IEmployeeWorkday, WorkdayStatus } from "@/services/Workdays/projections/EmployeeWorkdays/schema";
import { AttendanceActivity } from "./AttendanceActivity";
import { WorkdaysCard } from "@/features/workdays/components/WorkdaysCard";
import { DurationStats } from "@/components/common/duration-stats";
import { cn } from "@/lib/utils";

const STATUS_META: Record<WorkdayStatus, { label: string; dot: string }> = {
  Scheduled: { label: "Not Clocked In", dot: "bg-muted-foreground/40" },
  OnDuty: { label: "Working", dot: "bg-emerald-500" },
  Completed: { label: "Completed", dot: "bg-muted-foreground" },
  OnLeave: { label: "On Leave", dot: "bg-violet-500" },
  Absent: { label: "Absent", dot: "bg-destructive" },
  DayOff: { label: "Day Off", dot: "bg-muted-foreground/40" },
};

interface IAttendancePanelProps {
  workday: IEmployeeWorkday | null;
}

export const AttendancePanel = ({ workday }: IAttendancePanelProps) => {
  const status: WorkdayStatus = workday?.status ?? "Scheduled";
  const meta = STATUS_META[status];
  const showLate = !!workday?.isLate && status !== "Scheduled" && status !== "DayOff";

  return (
    <WorkdaysCard
      title="Attendance"
      titleLink="/workdays/attendances"
    >
      {(now) => (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className={cn("size-2 rounded-full", meta.dot)} aria-hidden="true" />
              <span className="text-sm font-medium text-foreground">{meta.label}</span>
              {showLate && (
                <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-600">
                  Late
                </span>
              )}
            </div>
            <DurationStats
              now={now}
              timeIntervals={workday?.timedIn ? {
                start: workday.timedIn,
                msIntervals: workday.msIntervals,
                end: workday.timedOut,
                isActive: true,
              } : null}
            />
          </div>
          <AttendanceActivity
            now={now}
            workday={workday}
          />
        </div>
      )}
    </WorkdaysCard>
  );
};
