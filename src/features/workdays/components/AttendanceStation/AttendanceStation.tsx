"use client";

import { WorkdaysCard } from "@/components/common/workdays-card";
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
