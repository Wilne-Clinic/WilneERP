"use client";

import { useTransition, useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { VerifyCodeResult } from "@/app/auth/signin/actions";

interface VerificationProps {
  aggregateID: string;
  referenceCode: string;
  hint?: string;
  onVerified: () => void;
  onBack?: () => void;
  onResendRequest?: () => Promise<{ success: boolean; referenceCode?: string; error?: string }>;
  action: (params: { aggregateID: string; verificationCode: string; referenceCode: string }) => Promise<VerifyCodeResult>;
}

export function Verification({ aggregateID, referenceCode, hint, onVerified, onBack, onResendRequest, action }: VerificationProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleResend = () => {
    if (!onResendRequest || resendCooldown > 0) return;

    startTransition(async () => {
      const result = await onResendRequest();
      if (!result.success) {
        setError(result.error || "Failed to resend code.");
      } else {
        setCode("");
        setError(null);
        setResendCooldown(60);
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const value = code.trim();
    if (value.length !== 6) {
      setError("Please enter the 6-digit verification code.");
      return;
    }

    startTransition(async () => {
      const result = await action({ aggregateID, verificationCode: value, referenceCode });
      if (!result.success) {
        setError(result.error);
      } else {
        onVerified();
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {hint && (
        <p className="text-sm text-muted-foreground leading-relaxed">
          {hint}
        </p>
      )}
      <div className="flex flex-col gap-1">
        <Label htmlFor="otp-code" className="text-sm font-medium text-foreground">
          Verification code
        </Label>
        <Input
          id="otp-code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="000000"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          disabled={isPending}
          aria-describedby={error ? "otp-error" : undefined}
          aria-invalid={!!error}
          className="tracking-widest text-center font-mono text-lg"
        />
        {error && (
          <p id="otp-error" role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? "Verifying..." : "Verify code"}
        </Button>
        {onResendRequest && (
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={handleResend}
            disabled={isPending || resendCooldown > 0}
          >
            {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend code"}
          </Button>
        )}
        {onBack && (
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={onBack}
            disabled={isPending}
          >
            Back
          </Button>
        )}
      </div>
    </form>
  );
}
