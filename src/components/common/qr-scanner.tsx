// src/components/common/qr-scanner.tsx

"use client";

import { useEffect, useRef, useState } from "react";
import QrScannerLib from "qr-scanner";

import { cn } from "@/lib/utils";

export interface IQrScannerProps {
  onScan: (value: string) => void;
  className?: string;
}

export const QrScanner = ({ onScan, className }: IQrScannerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const onScanRef = useRef(onScan);
  onScanRef.current = onScan;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hasScanned = false;

    const scanner = new QrScannerLib(
      video,
      (result) => {
        if (hasScanned) return;
        hasScanned = true;
        onScanRef.current(result.data);
        scanner.stop();
      },
      {
        preferredCamera: "environment",
        highlightScanRegion: true,
        highlightCodeOutline: true,
      },
    );

    scanner.start().catch(() => {
      setError("Could not access the camera. Please check permissions and try again.");
    });

    return () => {
      scanner.stop();
      scanner.destroy();
    };
  }, []);

  return (
    <div className={cn("overflow-hidden rounded-md border border-border bg-black", className)}>
      <video ref={videoRef} className="aspect-square w-full object-cover" muted playsInline />
      {error && (
        <p className="p-3 text-center text-sm text-destructive">{error}</p>
      )}
    </div>
  );
};
