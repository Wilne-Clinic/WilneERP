"use client";

import { useState } from "react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";

const ProcessIDLength = 6;

type InitialProcessProps = {
  isPending: boolean;
  onSubmit: (processID: string) => void;
};

export const InitialProcess = ({ isPending, onSubmit }: InitialProcessProps) => {
  const [processID, setProcessID] = useState("");

  const handleChange = (value: string) => {
    setProcessID(value);
    if (value.length === ProcessIDLength) {
      onSubmit(value);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-6 py-2">
      <div className="flex flex-col items-center gap-1">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Enter Process ID
        </p>
        <p className="text-sm text-muted-foreground text-balance text-center">
          Ask the employee for the <b>6-digit Process ID</b> shown on their device.
        </p>
      </div>

      <InputOTP
        maxLength={ProcessIDLength}
        value={processID}
        onChange={handleChange}
        disabled={isPending}
        containerClassName="gap-2"
      >
        <InputOTPGroup className="gap-2">
          {Array.from({ length: ProcessIDLength }).map((_, index) => (
            <InputOTPSlot
              key={index}
              index={index}
              className="size-11 rounded-md border text-lg"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>

      <div className="flex h-6 items-center gap-2 text-sm">
        {isPending && (
          <>
            <Spinner />
            <span className="text-muted-foreground">Looking up process...</span>
          </>
        )}
      </div>
    </div>
  );
};
