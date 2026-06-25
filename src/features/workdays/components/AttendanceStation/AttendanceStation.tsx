"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { requestVerifyCodeAction } from "@/features/workdays/actions/requestVerifyCode";
import { DisplayCode } from "./DisplayCode";
import { InitialProcess } from "./InitialProcess";

type VerifyState = {
  code: string;
  name: string;
};

export const AttendanceStation = () => {
  const [verify, setVerify] = useState<VerifyState | null>(null);
  const [isPending, startRequest] = useTransition();

  const handleSubmit = (processID: string) => {
    startRequest(async () => {
      const result = await requestVerifyCodeAction({ processID });

      if (!result.success) {
        toast.error("Invalid or expired Process ID. Please try again.");
        return;
      }

      setVerify({ code: result.code, name: result.name });
    });
  };

  const handleDone = () => {
    setVerify(null);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {verify === null ? (
        <InitialProcess isPending={isPending} onSubmit={handleSubmit} />
      ) : (
        <DisplayCode code={verify.code} name={verify.name} onDone={handleDone} />
      )}
    </div>
  );
};
