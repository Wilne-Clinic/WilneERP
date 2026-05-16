"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

const CODE_LENGTH = 6;
const RESEND_COOLDOWN = 90;

interface IdentityVerifierProps {
  data: {
    account: {
      aggregateID: string;
      name: string;
      email: string;
      mobile: string;
    };
  };
  referenceCode?: string;
  onVerified: (code: string) => void;
  onBackClick?: () => void;
}

export function IdentityVerifier({ account, referenceCode, onVerified, onBackClick }: IdentityVerifierProps) {
  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [cooldown, setCooldown] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const code = digits.join("");
  const isComplete = code.length === CODE_LENGTH && digits.every((d) => d !== "");

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleSend = () => {
    setCooldown(RESEND_COOLDOWN);
    setTimeout(() => inputRefs.current[0]?.focus(), 50);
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
<<<<<<< HEAD
        <h1 className="font-heading text-3xl font-semibold text-foreground tracking-tight">
          Please Verify Account
=======
        <h1 className="font-heading text-2xl font-semibold text-foreground tracking-tight">
          Identity Verification
>>>>>>> dd80ea6a216f8c382fe8cb452b195d1e8d143d34
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We have to send 6-digit code to
        </p>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <span className="font-semibold text-foreground text-sm">{account.email}</span>
          <Button
            type="button"
            variant="link"
            size="sm"
            className="h-auto p-0 text-primary text-sm font-medium"
            disabled={cooldown > 0}
            onClick={handleSend}
          >
            {cooldown > 0 ? `Resend in ${cooldown}s` : "Send"}
          </Button>
        </div>
      </div>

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
            disabled={cooldown === 0}
            aria-label={`Digit ${i + 1}`}
            className="w-11 h-12 text-center text-lg font-mono font-semibold border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          />
        ))}
      </div>

      {referenceCode && (
        <p className="w-full text-left text-xs text-muted-foreground font-mono">
          Ref: {referenceCode}
        </p>
      )}

      <div className="w-full flex flex-col gap-2">
        <Button
          type="button"
          className="w-full"
          size="lg"
          disabled={!isComplete}
          onClick={() => onVerified(code)}
        >
          Verify
        </Button>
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
