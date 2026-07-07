"use client";

import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";

import { requestVerifyCodeAction } from "@/features/workdays/actions/requestVerifyCode";
import { DisplayCode } from "./DisplayCode";
import { InitialProcess } from "./InitialProcess";
import { WorkdaysCard } from "@/components/common/workdays-card";

type VerifyState = {
  code: string;
  name: string;
  expiresAt: number;
};

export const AttendanceStation = () => {
  const [verify, setVerify] = useState<VerifyState | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isPending, startRequest] = useTransition();

  // While a code is shown, derive remaining time from the server's expiresAt
  // against the wall clock; when it runs out, return to the initial state.
  useEffect(() => {
    if (verify === null) {
      return;
    }

    const tick = () => {
      const remaining = Math.round((verify.expiresAt - Date.now()) / 1000);

      if (remaining <= 0) {
        setSecondsLeft(0);
        setVerify(null);
        return;
      }

      setSecondsLeft(remaining);
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [verify]);

  const handleSubmit = (processID: string) => {
    startRequest(async () => {
      const result = await requestVerifyCodeAction({ processID });

      if (!result.success) {
        toast.error("Invalid or expired Process ID. Please try again.");
        return;
      }

      setVerify({
        code: result.code,
        name: result.name,
        expiresAt: result.expiresAt,
      });
    });
  };

  const handleDone = () => {
    setVerify(null);
  };

  return (
    <WorkdaysCard
      title="Attendance Station"
    >
      {(now) => (
        <div className="flex flex-col items-center gap-6">
          {verify === null ? (
            <InitialProcess isPending={isPending} onSubmit={handleSubmit} />
          ) : (
            <DisplayCode
              code={verify.code}
              name={verify.name}
              secondsLeft={secondsLeft}
              onDone={handleDone}
            />
          )}
        </div>
      )}
    </WorkdaysCard>
  );
};
