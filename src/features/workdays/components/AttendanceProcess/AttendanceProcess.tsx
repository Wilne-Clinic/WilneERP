"use client";

import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";

import { attendanceTimeInAction } from "@/features/workdays/actions/attendanceTimeIn";
import { requestAttendanceProcessAction } from "@/features/workdays/actions/requestAttendanceProcess";
import { verifyAttendanceCodeAction } from "@/features/workdays/actions/verifyAttendanceCode";
import { InitialProcess } from "./InitialProcess";
import { VerifyProcess } from "./VerifyProcess";

type AttendanceProcessProps = {
  onCheckedIn?: () => void;
};

export const AttendanceProcess = ({ onCheckedIn }: AttendanceProcessProps = {}) => {
  const [processID, setProcessID] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRequesting, startRequest] = useTransition();
  const [isVerifying, startVerify] = useTransition();

  // Derive remaining time from the server's expiresAt against the wall clock,
  // so an existing/short-lived process shows the correct countdown and the UI
  // returns to the Check In button the moment it truly expires.
  useEffect(() => {
    if (processID === null || expiresAt === null) {
      return;
    }

    const tick = () => {
      const remaining = Math.round((expiresAt - Date.now()) / 1000);

      if (remaining <= 0) {
        setSecondsLeft(0);
        toast.error("Your attendance code expired. Please start again.");
        setProcessID(null);
        setExpiresAt(null);
        return;
      }

      setSecondsLeft(remaining);
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [processID, expiresAt]);

  const handleStart = () => {
    startRequest(async () => {
      const result = await requestAttendanceProcessAction();

      if (!result.success || !result.data) {
        toast.error(
          result.success
            ? "Could not start attendance. Please try again."
            : result.error.message,
        );
        return;
      }

      setProcessID(result.data.processID);
      setExpiresAt(result.data.expiresAt);
    });
  };

  const handleVerify = (code: string) => {
    if (processID === null) {
      return;
    }

    startVerify(async () => {
      const result = await verifyAttendanceCodeAction({ processID, code });

      if (!result.success) {
        toast.error(result.error.message);

        if (result.error.code === "EXPIRED") {
          // Reset the process if the code has expired
          setProcessID(null);
          setExpiresAt(null);
        }

        return;
      }

      const timeIn = await attendanceTimeInAction();

      if (!timeIn.success) {
        toast.error(timeIn.error.message);
        return;
      }

      toast.success("Clocked in successfully.");
      setProcessID(null);
      setExpiresAt(null);
      onCheckedIn?.();
    });
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {processID === null ? (
        <InitialProcess onStart={handleStart} isPending={isRequesting} />
      ) : (
        <VerifyProcess
          processID={processID}
          secondsLeft={secondsLeft}
          isVerifying={isVerifying}
          onSubmit={handleVerify}
        />
      )}
    </div>
  );
};
