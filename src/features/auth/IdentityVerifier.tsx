"use client";

import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface IdentityVerifierProps {
  data: {
    account: {
      aggregateID: string;
      name: string;
      email: string;
      mobile: string;
    };
  };
  onVerified: () => void;
  onBackClick?: () => void;
}

export function IdentityVerifier({ data, onVerified, onBackClick }: IdentityVerifierProps) {
  const { account } = data;
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleSendCode = () => {
    setCodeSent(true);
    setResendCooldown(90);
  };

  const handleResend = () => {
    if (resendCooldown > 0) return;
    setResendCooldown(90);
  };

  const handleVerify = () => {
    onVerified();
  };

  return (
    <div className="w-full max-w-sm flex flex-col gap-8 md:pb-16 pb-12">

      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold text-foreground tracking-tight">
          Please Verify Account
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {codeSent
            ? `A 6-digit code has been sent to ${account.email}. Enter it below.`
            : `We will send a verification code to ${account.email}.`}
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {codeSent ? (
          <>
            <div className="flex flex-col gap-2">
              <Label htmlFor="verification-code" className="text-sm font-medium text-foreground">
                Verification Code
              </Label>
              <Input
                id="verification-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                autoFocus
                placeholder="000000"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className="tracking-widest text-center font-mono text-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Button type="button" className="w-full" size="lg" onClick={handleVerify}>
                Verify
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                size="lg"
                onClick={handleResend}
                disabled={resendCooldown > 0}
              >
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend code"}
              </Button>
            </div>
          </>
        ) : (
          <Button type="button" className="w-full" size="lg" onClick={handleSendCode}>
            Send code
          </Button>
        )}

        {onBackClick && (
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            size="lg"
            onClick={onBackClick}
          >
            Back
          </Button>
        )}
      </div>

    </div>
  );
}
