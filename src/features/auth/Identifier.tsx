"use client";

import { useTransition, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { ResolveIdentityResult } from "@/app/auth/signin/actions";

interface IdentifierProps {
  onResolved: (result: Extract<ResolveIdentityResult, { success: true; }>, identifier: string) => void;
  action: (identifier: string) => Promise<ResolveIdentityResult>;
}

export function Identifier({ onResolved, action }: IdentifierProps) {
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const value = identifier.trim();
    if (!value) {
      setError("Please enter your email or mobile number.");
      return;
    }

    startTransition(async () => {
      const result = await action(value);
      if (!result.success) {
        setError(result.error);
      } else {
        onResolved(result, value);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="identifier" className="text-sm font-medium text-foreground">
          Email or Mobile
        </Label>
        <Input
          id="identifier"
          type="text"
          autoComplete="username"
          placeholder="you@example.com"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          disabled={isPending}
          aria-describedby={error ? "identifier-error" : undefined}
          aria-invalid={!!error}
        />
        {error && (
          <p id="identifier-error" role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Checking..." : "Continue"}
      </Button>
    </form>
  );
}
