// src/features/workdays/components/AttendancePanel/AttendanceActivity/InitialActivity.tsx

"use client";

import { HaloButton } from "@/components/common/halo-button";
import { Spinner } from "@/components/ui/spinner";

type InitialActivityProps = {
  onStart: () => void;
  isLoading: boolean;
};

export const InitialActivity = ({ onStart, isLoading }: InitialActivityProps) => {
  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <HaloButton onClick={onStart} disabled={isLoading} aria-label="Check in">
        {isLoading ? (
          <Spinner className="text-primary-foreground size-8" />
        ) : (
          <span className="text-lg">Start</span>
        )}
      </HaloButton>

      <p className="text-sm text-muted-foreground text-balance text-center">
        Tap to start your attendance activity.
      </p>
    </div>
  );
};
