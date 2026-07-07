// src/features/workdays/components/AttendanceStation/AttendanceActivity/DisplayCode.tsx

"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DisplayCodeProps = {
  activityID: string;
  code: string;
  secondsLeft: number;
  onDone: () => void;
};

type DisplayMode = "code" | "qr";

const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

export const DisplayCode = ({
  activityID,
  code,
  secondsLeft,
  onDone,
}: DisplayCodeProps) => {
  const [mode, setMode] = useState<DisplayMode>("code");
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  useEffect(() => {
    if (mode !== "qr") return;

    let cancelled = false;
    setQrDataUrl(null);

    QRCode.toDataURL(code, { margin: 1, width: 224 }).then((url) => {
      if (!cancelled) setQrDataUrl(url);
    });

    return () => {
      cancelled = true;
    };
  }, [mode, code]);

  return (
    <div className="flex w-full flex-col items-center gap-6 py-2">
      <div className="flex w-full flex-col items-center gap-1.5 rounded-md border border-border bg-muted/30 p-2 text-center">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase select-none">
          Activity ID
        </p>
        <p className="font-mono text-2xl font-semibold tracking-[0.5em] select-none">
          {activityID}
        </p>
      </div>

      <div className="flex items-center gap-1 rounded-md border border-border bg-muted/30 p-1">
        <Button
          type="button"
          variant={mode === "code" ? "default" : "ghost"}
          size="sm"
          className="min-w-15"
          onClick={() => setMode("code")}
        >
          Code
        </Button>
        <Button
          type="button"
          variant={mode === "qr" ? "default" : "ghost"}
          size="sm"
          onClick={() => setMode("qr")}
        >
          QR Code
        </Button>
      </div>

      <div className="flex flex-col items-center gap-2">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase select-none">
          Verification Code
        </p>

        {mode === "code" ? (
          <p className="flex items-center min-h-24 font-mono text-4xl font-semibold tracking-[0.4em] select-none">
            {code}
          </p>
        ) : (
          <div
            className={cn(
              "flex size-56 items-center justify-center rounded-md border border-border bg-white p-3",
            )}
          >
            {qrDataUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={qrDataUrl}
                alt={`QR code for verification code ${code}`}
                className="size-full"
              />
            )}
          </div>
        )}
      </div>

      <div className="flex mt-1">
        <p className="text-sm text-muted-foreground tabular-nums">
          Expires in <span className="font-medium text-foreground">{formatTime(secondsLeft)}</span>
        </p>
      </div>

      <Button
        variant="outline"
        onClick={onDone}
        size="lg"
        className="w-full"
      >
        Close
      </Button>
    </div>
  );
};
