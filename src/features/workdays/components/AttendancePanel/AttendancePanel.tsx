"use client";

import { IEmployeeWorkday, WorkdayStatus } from "@/services/Workdays/projections/EmployeeWorkdays/schema";
import { AttendanceActivity } from "./AttendanceActivity";
import { WorkdaysCard } from "@/components/common/workdays-card";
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

  return (
    <WorkdaysCard
      title="Attendance"
      titleLink="/workdays/attendances"
    >
      {(now) => (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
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
