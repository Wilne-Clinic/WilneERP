"use client";

import { IEmployeeWorkday } from "@/services/Workdays/projections/EmployeeWorkdays/schema";
import { AttendanceProcess } from "./AttendanceProcess";
import { AttendanceSummary } from "./AttendanceSummary";
import { WorkdaysCard } from "@/components/common/workdays-card";

interface IAttendancePanelProps {
  workday: IEmployeeWorkday | null;
}

export const AttendancePanel = ({ workday }: IAttendancePanelProps) => {
  return (
    <WorkdaysCard
      title="Attendance"
      titleLink="/workdays/attendances"
    >
      {(now) => (
        <div className="flex flex-col gap-6">
          <AttendanceSummary
            now={now}
            workday={workday}
          />
          <AttendanceProcess
            now={now}
            workday={workday}
          />
        </div>
      )}
    </WorkdaysCard>
  );
};
