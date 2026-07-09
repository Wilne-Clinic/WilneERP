"use client";

import { WorkdaysCard } from "@/features/workdays/components/WorkdaysCard";
import { AttendanceActivity } from "./AttendanceActivity";

export const AttendanceStation = () => (
  <WorkdaysCard
    title="Attendance Station"
  >
    {(now) => (
      <AttendanceActivity now={now} />
    )}
  </WorkdaysCard>
);
