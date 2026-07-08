// src/features/workdays/components/AttendancePanel/AttendanceActivity/AttendanceActivity.tsx

"use client";

import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";

import { IEmployeeWorkday, WorkdayStatus } from "@/services/Workdays/projections/EmployeeWorkdays/schema";
import { attendanceTimeInAction } from "@/features/workdays/actions/attendanceTimeIn";
import { attendanceTimeOutAction } from "@/features/workdays/actions/attendanceTimeOut";
import { requestActivityAction } from "@/features/workdays/actions/requestActivity";
import { verifyAttendanceCodeAction } from "@/features/workdays/actions/verifyAttendanceCode";
import { InitialActivity } from "./InitialActivity";
import { VerifyCode } from "./VerifyCode";

interface IAttendanceActivityProps {
  workday?: IEmployeeWorkday | null;
  now?: Date;
};

export const AttendanceActivity = ({
  workday,
  now = new Date(),
}: IAttendanceActivityProps) => {
  const [activityID, setActivityID] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const [isRequesting, startRequest] = useTransition();
  const [isVerifying, startVerify] = useTransition();

  const status: WorkdayStatus = workday?.status ?? "Scheduled";
  const isClockingOut = status === "OnDuty";

  const secondsLeft = expiresAt !== null ? Math.max(0, Math.round((expiresAt - now.getTime()) / 1000)) : 0;

  useEffect(() => {
    if (expiresAt === null || secondsLeft > 0) return;
    toast.error("Your attendance code expired. Please start again.");
    setActivityID(null);
    setExpiresAt(null);
  }, [expiresAt, secondsLeft]);

  const handleStart = () => {
    startRequest(async () => {
      const result = await requestActivityAction();

      if (result.success === false) {
        toast.error(result.error?.message);
        return;
      }

      setActivityID(result.data.activityID);
      setExpiresAt(result.data.expiresAt);
    });
  };

  const handleVerify = (code: string) => {
    startVerify(async () => {
      if (!activityID) {
        toast.error("No activity ID found. Please start again.");
        return;
      }

      const verified = await verifyAttendanceCodeAction({ activityID, code });
      if (!verified.success) {
        toast.error(verified.error.message);
        return;
      }

      const result = isClockingOut
        ? await attendanceTimeOutAction()
        : await attendanceTimeInAction();

      if (!result.success) {
        toast.error(result.error.message);
        return;
      }

      toast.success(isClockingOut ? "Clocked out successfully." : "Attendance verified successfully.");
      setActivityID(null);
      setExpiresAt(null);
    });
  };

  const handleCancel = () => {
    setActivityID(null);
    setExpiresAt(null);
  };

  if (status !== "Scheduled" && status !== "OnDuty") {
    return null;
  }

  return (
    <div className="flex flex-col items-center gap-6">
      {activityID === null ? (
        <InitialActivity
          onStart={handleStart}
          isLoading={isRequesting}
          mode={isClockingOut ? "stop" : "start"}
        />
      ) : (
        <VerifyCode
          activityID={activityID}
          secondsLeft={secondsLeft}
          isLoading={isVerifying}
          onSubmit={handleVerify}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
};
