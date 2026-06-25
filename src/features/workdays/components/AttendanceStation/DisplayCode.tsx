"use client";

import { Button } from "@/components/ui/button";

type DisplayCodeProps = {
  code: string;
  name: string;
  secondsLeft: number;
  onDone: () => void;
};

const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

export const DisplayCode = ({
  code,
  name,
  secondsLeft,
  onDone,
}: DisplayCodeProps) => {
  return (
    <div className="flex w-full flex-col items-center gap-6 py-2">
      <div className="flex flex-col items-center gap-1 text-center">
        <p className="text-lg font-semibold text-balance">Hello, {name}</p>
        <p className="text-sm text-muted-foreground text-balance">
          You&apos;re almost there — enter the code below to complete your
          check-in.
        </p>
      </div>

      <div className="flex flex-col items-center gap-2">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Verification Code
        </p>
        <p className="font-mono text-4xl font-bold tracking-[0.3em]">{code}</p>
        <p className="text-sm text-muted-foreground tabular-nums">
          Expires in <span className="font-medium text-foreground">{formatTime(secondsLeft)}</span>
        </p>
      </div>

      <Button variant="outline" onClick={onDone} className="w-full">
        Close
      </Button>
    </div>
  );
};
