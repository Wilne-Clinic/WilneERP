"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  requestAttendanceProcessAction,
  RequestAttendanceProcessResult,
} from "@/features/workdays/actions/requestAttendanceProcess";

// Process IDs are valid for 5 minutes. This client countdown is a display aid;
// the server remains the source of truth for expiry.
const PROCESS_TTL_SECONDS = 5 * 60;

const formatCountdown = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

export const RequestAttendance = () => {
  const [isRequesting, setIsRequesting] = useState(false);
  const [processID, setProcessID] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (!processID) return;

    if (secondsLeft <= 0) {
      setProcessID(null);
      return;
    }

    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [processID, secondsLeft]);

  const handleRequest = async () => {
    setIsRequesting(true);

    try {
      const result: RequestAttendanceProcessResult =
        await requestAttendanceProcessAction();

      if (result.success) {
        setProcessID(result.processID);
        setSecondsLeft(PROCESS_TTL_SECONDS);
        return;
      }

      toast.error("Could not start attendance", {
        description: "Something went wrong. Please try again.",
      });
    } catch {
      toast.error("Could not start attendance", {
        description: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsRequesting(false);
    }
  };

  if (processID) {
    return (
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-muted-foreground">
            Enter this code on the station device
          </p>
          <p
            className="font-mono text-5xl font-semibold tracking-[0.3em] tabular-nums"
            aria-label={`Process code ${processID.split("").join(" ")}`}
          >
            {processID}
          </p>
        </div>

        <p className="text-sm text-muted-foreground" aria-live="polite">
          Expires in{" "}
          <span className="font-medium text-foreground tabular-nums">
            {formatCountdown(secondsLeft)}
          </span>
        </p>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleRequest}
          disabled={isRequesting}
        >
          {isRequesting && <Spinner />}
          {isRequesting ? "Requesting..." : "Request new code"}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-center text-sm text-muted-foreground text-balance">
        Request a code, then enter it on the station device to begin clocking in.
      </p>

      <Button
        type="button"
        className="w-full"
        onClick={handleRequest}
        disabled={isRequesting}
      >
        {isRequesting && <Spinner />}
        {isRequesting ? "Requesting..." : "Request attendance"}
      </Button>
    </div>
  );
};
