"use client";

import { WorkdaysCard } from "@/components/common/workdays-card";
import { AttendanceProcess } from "./AttendanceProcess";

export const AttendanceStation = () => (
  <WorkdaysCard
    title="Attendance Station"
  >
    {(now) => (
      <AttendanceProcess now={now} />
    )}
  </WorkdaysCard>
);
