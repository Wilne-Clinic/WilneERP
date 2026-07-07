// src/features/workdays/components/AttendancePanel/AttendanceActivity/VerifyCode.tsx
"use client";

import { useState } from "react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";

const CodeLength = 6;

const formatCountdown = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

interface IVerifyCodeProps {
  activityID: string;
  secondsLeft: number;
  isLoading?: boolean;
  onSubmit: (code: string) => void;
}

export const VerifyCode = ({
  activityID,
  secondsLeft,
  isLoading,
  onSubmit,
}: IVerifyCodeProps) => {
  const [code, setCode] = useState("");

  const handleChange = (value: string) => {
    setCode(value);
    if (value.length === CodeLength) {
      onSubmit(value);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-10 py-2">
      <div className="flex w-full flex-col items-center gap-1.5 rounded-md border border-border bg-muted/30 p-2">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase select-none">
          Activity ID
        </p>
        <p className="font-mono text-2xl font-semibold tracking-[0.5em] select-none">
          {activityID}
        </p>
      </div>

      <div className="flex w-full flex-col items-center gap-4">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase select-none">
          Verification Code
        </p>
        <InputOTP
          maxLength={CodeLength}
          value={code}
          onChange={handleChange}
          disabled={isLoading || secondsLeft <= 0}
          containerClassName="gap-2"
        >
          <InputOTPGroup className="gap-2">
            {Array.from({ length: CodeLength }).map((_, index) => (
              <InputOTPSlot
                key={index}
                index={index}
                className="size-11 rounded-md border text-lg"
              />
            ))}
          </InputOTPGroup>
        </InputOTP>

        <div className="flex h-6 items-center gap-2 text-sm">
          {isLoading ? (
            <>
              <Spinner />
              <span className="text-muted-foreground">Verifying...</span>
            </>
          ) : (
            <span className="text-muted-foreground">
              Expires in{" "}
              <span className="font-medium tabular-nums text-foreground">
                {formatCountdown(secondsLeft)}
              </span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
