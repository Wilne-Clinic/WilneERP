"use client";

import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";

type InitialProcessProps = {
  onStart: () => void;
  isPending: boolean;
};

export const InitialProcess = ({ onStart, isPending }: InitialProcessProps) => {
  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="relative flex size-56 items-center justify-center">
        {/* Concentric halo rings */}
        <span className="absolute size-56 rounded-full bg-primary/5" aria-hidden="true" />
        <span className="absolute size-44 rounded-full bg-primary/10" aria-hidden="true" />

        <button
          type="button"
          onClick={onStart}
          disabled={isPending}
          aria-label="Check in"
          className={cn(
            "relative flex size-32 flex-col items-center justify-center gap-1 rounded-full bg-primary font-medium text-primary-foreground shadow-lg transition-transform outline-none",
            "hover:scale-105 focus-visible:ring-4 focus-visible:ring-ring/40",
            "disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100",
          )}
        >
          {isPending ? <Spinner /> : <span className="text-lg">Check In</span>}
        </button>
      </div>

      <p className="text-sm text-muted-foreground text-balance text-center">
        Tap to start your attendance check-in.
      </p>
    </div>
  );
};
