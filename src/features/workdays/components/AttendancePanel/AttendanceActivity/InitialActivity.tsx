// src/features/workdays/components/AttendancePanel/AttendanceActivity/InitialActivity.tsx

"use client";

import { HaloButton } from "@/components/common/halo-button";
import { Spinner } from "@/components/ui/spinner";

type InitialActivityProps = {
  onStart: () => void;
  isLoading: boolean;
  mode?: "start" | "stop";
};

const States = {
  start: {
    label: "Start",
    ariaLabel: "Clock in",
    hint: "Tap to clock in your attendance.",
  },
  stop: {
    label: "Stop",
    ariaLabel: "Clock out",
    hint: "Tap to clock out your attendance.",
  },
};

export const InitialActivity = ({ onStart, isLoading, mode = "start" }: InitialActivityProps) => {
  const state = States[mode];

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <HaloButton onClick={onStart} disabled={isLoading} aria-label={state.ariaLabel}>
        {isLoading ? (
          <Spinner className="text-primary-foreground size-8" />
        ) : (
          <span className="text-lg">{state.label}</span>
        )}
      </HaloButton>

      <p className="text-sm text-muted-foreground text-balance text-center select-none">
        {state.hint}
      </p>
    </div>
  );
};
