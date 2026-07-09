// src/components/common/halo-button.tsx

"use client";

import { cn } from "@/lib/utils";

export interface IHaloButtonProps extends React.ComponentPropsWithoutRef<"button"> {
}

export const HaloButton = ({
  className,
  children,
  ...props
}: IHaloButtonProps) => {
  return (
    <div className="relative flex size-56 items-center justify-center">
      <span className="absolute size-56 rounded-full bg-primary/5" aria-hidden="true" />
      <span className="absolute size-44 rounded-full bg-primary/10" aria-hidden="true" />

      <button
        type="button"
        className={cn(
          "relative flex size-32 flex-col items-center justify-center gap-1 rounded-full bg-primary font-medium text-primary-foreground shadow-lg transition-transform outline-none",
          "hover:scale-105 focus-visible:ring-4 focus-visible:ring-ring/40",
          "disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100",
          className,
        )}
        {...props}
      >
        {children}
      </button>
    </div>
  );
};
