"use client";

import { useState } from "react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";

const CodeLength = 6;

const formatCountdown = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

type VerifyProcessProps = {
  processID: string;
  secondsLeft: number;
  isVerifying: boolean;
  onSubmit: (code: string) => void;
};

export const VerifyProcess = ({
  processID,
  secondsLeft,
  isVerifying,
  onSubmit,
}: VerifyProcessProps) => {
  const [code, setCode] = useState("");

  const handleChange = (value: string) => {
    setCode(value);
    if (value.length === CodeLength) {
      onSubmit(value);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-6 py-2">
      <div className="flex flex-col items-center gap-1">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Process ID
        </p>
        <p className="font-mono text-4xl font-bold tracking-[0.3em]">
          {processID}
        </p>
        <p className="text-sm text-muted-foreground">
          Enter this <b>Process ID</b> on the station, then type the <b>verification code</b> to complete attendance.
        </p>
      </div>

      <div className="flex flex-col items-center gap-2">
        <InputOTP
          maxLength={CodeLength}
          value={code}
          onChange={handleChange}
          disabled={isVerifying || secondsLeft <= 0}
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
          {isVerifying ? (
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
};
