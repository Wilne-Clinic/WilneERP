// src/features/workdays/components/AttendancePanel/AttendanceActivity/VerifyCode.tsx
"use client";

import { useState } from "react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

const CodeLength = 6;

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
    <div className="flex w-full flex-col items-center gap-6">
      <div className="flex w-full flex-col items-center gap-2 py-4">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase select-none">
          Activity ID
        </p>
        <p className="font-mono text-4xl font-bold tracking-[0.3em] select-none">
          {activityID}
        </p>
      </div>

      <div className="flex w-full flex-col items-center py-4">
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
      </div>
    </div>
  );
}
