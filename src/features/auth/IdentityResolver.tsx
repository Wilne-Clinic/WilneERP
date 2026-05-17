"use client";

import { useState, useTransition } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { XIcon } from "@phosphor-icons/react";
import { Alert, AlertDescription, AlertAction } from "@/components/ui/alert";
import { resolveIdentity, type ResolveIdentityResult } from "@/features/auth/actions/resolveIdentity";

type Identity = Extract<ResolveIdentityResult, { success: true }>["account"];

interface IIdentityResolverProps {
  onResolved: (identity: Identity) => void;
}

export function IdentityResolver({ onResolved }: IIdentityResolverProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleContinue = () => {
    if (!value.trim()) return;
    setError(null);

    startTransition(async () => {
      const result = await resolveIdentity(value);
      if (!result.success) {
        setError("Your account is not found.");
      } else {
        onResolved(result.account);
      }
    });
  };

  return (
    <div className="w-full max-w-sm flex flex-col gap-8 md:pb-16 pb-12">

      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold text-foreground tracking-tight">
          Hello,
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Enter your email address or mobile number to continue.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Label htmlFor="identifier" className="text-sm font-medium text-foreground">
            Email or Mobile Number
          </Label>
          <Input
            id="identifier"
            type="text"
            inputMode="email"
            autoComplete="email"
            autoFocus
            placeholder="you@example.com"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleContinue(); }}
            disabled={isPending}
          />
        </div>

        {error && (
          <Alert variant="destructive">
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

        <Button
          type="button"
          className="w-full"
          size="lg"
          disabled={isPending || !value.trim()}
          onClick={handleContinue}
        >
          {isPending ? "Looking up..." : "Continue"}
        </Button>
      </div>

    </div>
  );
}
