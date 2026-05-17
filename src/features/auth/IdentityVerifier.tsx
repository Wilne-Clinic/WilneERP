// src/features/auth/IdentityVerifier.tsx

"use client";

import { useState, useEffect, useRef } from "react";
import { XIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertAction } from "@/components/ui/alert";
import { requestVerificationCode } from "@/features/auth/actions/requestVerificationCode";
import { verifyCode } from "@/features/auth/actions/verifyCode";

const CODE_LENGTH = 6;
const RESEND_COOLDOWN = 90;

interface IIdentityVerifierProps {
  data: {
    account: {
      aggregateID: string;
      name: string;
      email: string;
      mobile: string;
    };
  };
  onVerified: () => void;
  onBackClick: () => void;
}

export function IdentityVerifier({ data, onVerified, onBackClick }: IIdentityVerifierProps) {
  const { account } = data;
  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [cooldown, setCooldown] = useState(0);
  const [isGettingCode, setIsGettingCode] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const code = digits.join("");
  const isComplete = code.length === CODE_LENGTH && digits.every((d) => d !== "");
  const hasCode = !!referenceCode;

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleGetCode = async () => {
    if (isGettingCode) return;
    setIsGettingCode(true);
    setError(null);

    const result = await requestVerificationCode({
      aggregateID: account.aggregateID,
      email: account.email,
    });

    setIsGettingCode(false);
    if (result.success) {
      setReferenceCode(result.referenceCode);
      setCooldown(RESEND_COOLDOWN);
      setTimeout(() => inputRefs.current[0]?.focus(), 50);
    } else {
      setError(result.error);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || isGettingCode) return;
    setIsGettingCode(true);
    setError(null);

    const result = await requestVerificationCode({
      aggregateID: account.aggregateID,
      email: account.email,
    });

    setIsGettingCode(false);
    if (result.success) {
      setReferenceCode(result.referenceCode);
      setDigits(Array(CODE_LENGTH).fill(""));
      setCooldown(RESEND_COOLDOWN);
      setTimeout(() => inputRefs.current[0]?.focus(), 50);
    } else {
      setError(result.error);
    }
  };

  const handleVerify = async () => {
    if (!isComplete || !referenceCode || isVerifying) return;
    setIsVerifying(true);
    setError(null);

    const result = await verifyCode({
      aggregateID: account.aggregateID,
      verificationCode: code,
      referenceCode,
    });

    setIsVerifying(false);
    if (result.success) {
      onVerified();
    } else {
      setError(result.error);
    }
  };

  const handleDigitChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = digit;
    setDigits(next);
    if (digit && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, CODE_LENGTH);
    const next = Array(CODE_LENGTH).fill("");
    pasted.split("").forEach((char, i) => { next[i] = char; });
    setDigits(next);
    inputRefs.current[Math.min(pasted.length, CODE_LENGTH - 1)]?.focus();
  };

  return (
    <div className="w-full max-w-sm flex flex-col items-center gap-8 text-center">

      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-2xl font-semibold text-foreground tracking-tight">
          Identity Verification
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We have to send 6-digit code to
        </p>
        <span className="font-bold text-primary text-base tracking-tight pt-5 pb-6">{account.email}</span>
      </div>

      {!hasCode ? (
        <Button
          type="button"
          className="w-full"
          size="lg"
          disabled={isGettingCode}
          onClick={handleGetCode}
        >
          {isGettingCode ? "Getting code..." : "Get Code"}
        </Button>
      ) : (
        <>
          {error && (
            <Alert variant="destructive" className="w-full">
              <AlertDescription>{error}</AlertDescription>
              <AlertAction>
                <button
                  type="button"
                  aria-label="Dismiss error"
                  className="text-destructive hover:text-destructive/80 transition-colors"
                  onClick={() => setError(null)}
                >
                  <XIcon size={16} />
                </button>
              </AlertAction>
            </Alert>
          )}

          <div className="flex gap-2 justify-center" role="group" aria-label="Verification code">
            {Array.from({ length: CODE_LENGTH }).map((_, i) => (
              <input
                key={i}
                ref={(el) => { inputRefs.current[i] = el; }}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                value={digits[i]}
                onChange={(e) => handleDigitChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={handlePaste}
                aria-label={`Digit ${i + 1}`}
                className="w-11 h-12 text-center text-lg font-mono font-semibold border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              />
            ))}
          </div>

          {referenceCode && (
            <p className="w-full text-center text-xs text-muted-foreground font-mono">
              Reference: <span className="font-bold">{referenceCode}</span>
            </p>
          )}

          <div className="w-full flex flex-col gap-3">
            <p className="text-sm text-muted-foreground text-center">
              {"Didn't receive the code? "}
              {cooldown > 0 ? (
                <span className="text-muted-foreground font-bold">{`Resend in ${cooldown}s`}</span>
              ) : (
                <button
                  type="button"
                  className="font-bold underline text-foreground hover:text-primary transition-colors disabled:opacity-40"
                  disabled={cooldown > 0 || isGettingCode}
                  onClick={handleResend}
                >
                  Resend code
                </button>
              )}
            </p>
            <Button
              type="button"
              className="w-full"
              size="lg"
              disabled={!isComplete || isVerifying}
              onClick={handleVerify}
            >
              {isVerifying ? "Verifying..." : "Verify"}
            </Button>
          </div>
        </>
      )}

      <Button
        type="button"
        variant="ghost"
        className="w-full"
        size="lg"
        onClick={onBackClick}
      >
        Back
      </Button>

    </div>
  );
}
