"use client";

import { HaloButton } from "@/components/common/halo-button";
import { Spinner } from "@/components/ui/spinner";

type InitialProcessProps = {
  onStart: () => void;
  isPending: boolean;
};

export const InitialProcess = ({ onStart, isPending }: InitialProcessProps) => {
  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <HaloButton onClick={onStart} disabled={isPending} aria-label="Check in">
        {isPending ? (
          <Spinner className="text-primary-foreground size-8" />
        ) : (
          <span className="text-lg">Start</span>
        )}
      </HaloButton>

      <p className="text-sm text-muted-foreground text-balance text-center">
        Tap to start your attendance process.
      </p>
    </div>
  );
};
