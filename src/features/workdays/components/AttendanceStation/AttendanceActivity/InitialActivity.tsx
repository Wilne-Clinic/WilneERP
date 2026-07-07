// src/features/workdays/components/AttendanceStation/AttendanceProcess/InitialProcess.tsx

"use client";

import { useState } from "react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";

const ActivityIDLength = 6;

interface IInitialActivityProps {
  isLoading: boolean;
  onSubmit: (activityID: string) => void;
}

export const InitialActivity = ({ isLoading, onSubmit }: IInitialActivityProps) => {
  const [activityID, setActivityID] = useState("");

  const handleChange = (value: string) => {
    setActivityID(value);

    if (value.length === ActivityIDLength) {
      onSubmit(value);

      setActivityID("");
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-6 py-2">
      <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase select-none mt-6">
        Enter Activity ID
      </p>
      <InputOTP
        maxLength={ActivityIDLength}
        value={activityID}
        onChange={handleChange}
        disabled={isLoading}
        containerClassName="gap-2"
      >
        <InputOTPGroup className="gap-2">
          {Array.from({ length: ActivityIDLength }).map((_, index) => (
            <InputOTPSlot
              key={index}
              index={index}
              className="size-11 rounded-md border text-lg"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>

      <div className="flex items-center h-6">
        {isLoading && (
          <div className="flex items-center gap-2 text-sm">
            <Spinner />
            <span className="text-muted-foreground">Processing...</span>
          </div>
        )}
      </div>
    </div>
  );
}
