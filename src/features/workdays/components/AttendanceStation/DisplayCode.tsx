"use client";

import { Button } from "@/components/ui/button";

type DisplayCodeProps = {
  code: string;
  name: string;
  onDone: () => void;
};

export const DisplayCode = ({ code, name, onDone }: DisplayCodeProps) => {
  return (
    <div className="flex w-full flex-col items-center gap-6 py-2">
      <div className="flex flex-col items-center gap-1">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Verification Code
        </p>
        <p className="font-mono text-4xl font-bold tracking-[0.3em]">{code}</p>
      </div>

      <p className="text-sm text-muted-foreground text-balance text-center">
        Have <b className="text-foreground">{name}</b> enter this code on their
        device to complete check-in.
      </p>

      <Button variant="outline" onClick={onDone} className="w-full">
        Next person
      </Button>
    </div>
  );
};
