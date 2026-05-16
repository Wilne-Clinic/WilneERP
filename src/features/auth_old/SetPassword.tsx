"use client";

import { useTransition, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { AuthenticateResult } from "@/app/auth/signin/actions";

interface SetPasswordProps {
  aggregateID: string;
  hint?: string;
  onSuccess: () => void;
  onBack?: () => void;
  action: (params: { aggregateID: string; password: string }) => Promise<AuthenticateResult>;
}

export function SetPassword({ aggregateID, hint, onSuccess, onBack, action }: SetPasswordProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    startTransition(async () => {
      const result = await action({ aggregateID, password });
      if (!result.success) {
        setError(result.error);
      } else {
        onSuccess();
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {hint && (
        <p className="text-sm text-muted-foreground leading-relaxed">
          {hint}
        </p>
      )}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="password" className="text-sm font-medium text-foreground">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isPending}
          aria-describedby={error ? "password-error" : undefined}
          aria-invalid={!!error}
        />
        {error && (
          <p id="password-error" role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? "Signing in..." : "Sign in"}
        </Button>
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
