"use client";

import { useMyWorkday } from "@/features/workdays/hooks/useMyWorkday";
import { IEmployeeWorkday } from "@/services/Workdays/projections/EmployeeWorkdays/schema";
import { AttendanceProcess } from "./AttendanceProcess";
import { WorkdaySummary } from "./WorkdaySummary";

type AttendancePanelProps = {
  initialWorkday: IEmployeeWorkday | null;
};

export const AttendancePanel = ({ initialWorkday }: AttendancePanelProps) => {
  const { workday, mutate } = useMyWorkday(initialWorkday);

  return (
    <div className="flex flex-col gap-6">
      <WorkdaySummary workday={workday} />
      <AttendanceProcess onCheckedIn={() => mutate()} />
    </div>
  );
};
