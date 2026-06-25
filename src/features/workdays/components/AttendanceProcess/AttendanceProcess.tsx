"use client";

import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";

import { requestAttendanceProcessAction } from "@/features/workdays/actions/requestAttendanceProcess";
import { verifyAttendanceCodeAction } from "@/features/workdays/actions/verifyAttendanceCode";
import { LifetimeSeconds } from "@/services/Workdays/core/AttendanceProcesses/schema";
import { InitialProcess } from "./InitialProcess";
import { VerifyProcess } from "./VerifyProcess";

export const AttendanceProcess = () => {
  const [processID, setProcessID] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRequesting, startRequest] = useTransition();
  const [isVerifying, startVerify] = useTransition();

  // Countdown ticks while a process is active; resets to idle on expiry.
  useEffect(() => {
    if (processID === null) {
      return;
    }

    if (secondsLeft <= 0) {
      toast.error("Your attendance code expired. Please start again.");
      setProcessID(null);
      return;
    }

    const timer = setTimeout(() => setSecondsLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [processID, secondsLeft]);

  const handleStart = () => {
    startRequest(async () => {
      const result = await requestAttendanceProcessAction();

      if (!result.success) {
        toast.error("Could not start attendance. Please try again.");
        return;
      }

      setProcessID(result.processID);
      setSecondsLeft(LifetimeSeconds);
    });
  };

  const handleVerify = (code: string) => {
    if (processID === null) {
      return;
    }

    startVerify(async () => {
      const result = await verifyAttendanceCodeAction({ processID, code });

      if (!result.success) {
        toast.error(
          result.reason === "expired"
            ? "This code has expired. Please start again."
            : "Incorrect code. Please try again.",
        );
        return;
      }

      toast.success("Checked in successfully.");
      setProcessID(null);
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
