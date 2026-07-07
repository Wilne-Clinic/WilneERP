// src/features/workdays/components/AttendancePanel/AttendanceActivity/VerifyCode.tsx
"use client";

import { useState } from "react";
import { ArrowLeftIcon, ScanQrCodeIcon } from "lucide-react";
import { toast } from "sonner";

import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { QrScanner } from "@/components/common/qr-scanner";

const CodeLength = 6;

const formatCountdown = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

interface IVerifyCodeProps {
  activityID: string;
  secondsLeft: number;
  isLoading?: boolean;
  onSubmit: (code: string) => void;
  onCancel: () => void;
}

export const VerifyCode = ({
  activityID,
  secondsLeft,
  isLoading,
  onSubmit,
  onCancel,
}: IVerifyCodeProps) => {
  const [code, setCode] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  const handleChange = (value: string) => {
    setCode(value);
    if (value.length === CodeLength) {
      onSubmit(value);
    }
  };

  const handleScan = (value: string) => {
    const scannedCode = value.trim();

    if (scannedCode.length !== CodeLength) {
      toast.error("That QR code isn't a valid verification code.");
      return;
    }

    setIsScanning(false);
    setCode(scannedCode);
    onSubmit(scannedCode);
  };

  return (
    <div className="flex w-full flex-col items-center gap-10 py-2">
      <div className="flex w-full flex-col items-center gap-1.5 rounded-md border border-border bg-muted/30 p-2">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase select-none">
          Activity ID
        </p>
        <p className="font-mono text-2xl font-semibold tracking-[0.5em] select-none">
          {activityID}
        </p>
      </div>

      <div className="flex w-full flex-col items-center gap-4">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase select-none">
          Verification Code
        </p>
        <InputOTP
          maxLength={CodeLength}
          value={code}
          onChange={handleChange}
          disabled={isLoading || secondsLeft <= 0}
          containerClassName="gap-2"
        >
          <InputOTPGroup className="gap-2">
            {Array.from({ length: CodeLength }).map((_, index) => (
              <InputOTPSlot
                key={index}
                index={index}
                className="size-11 rounded-md border text-lg"
              />
            ))}
          </InputOTPGroup>
        </InputOTP>

        <div className="flex h-6 items-center gap-2 text-sm">
          {isLoading ? (
            <>
              <Spinner />
              <span className="text-muted-foreground">Verifying...</span>
            </>
          ) : (
            <span className="text-muted-foreground">
              Expires in{" "}
              <span className="font-medium tabular-nums text-foreground">
                {formatCountdown(secondsLeft)}
              </span>
            </span>
          )}
        </div>

        <div className="flex flex-col justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={isLoading || secondsLeft <= 0}
            onClick={() => setIsScanning(true)}
          >
            <ScanQrCodeIcon />
            Scan QR Code
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="default"
            disabled={isLoading}
            onClick={onCancel}
          >
            <ArrowLeftIcon /> Back
          </Button>
        </div>
      </div>

      <Dialog open={isScanning} onOpenChange={setIsScanning}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Scan Verification Code</DialogTitle>
            <DialogDescription>
              Point your camera at the QR code shown on the station.
            </DialogDescription>
          </DialogHeader>
          {isScanning && <QrScanner onScan={handleScan} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
