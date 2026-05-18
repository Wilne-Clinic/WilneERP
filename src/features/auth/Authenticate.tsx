"use client";

import { useState } from "react";
import { EyeIcon, EyeClosedIcon, XIcon } from "@phosphor-icons/react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertAction } from "@/components/ui/alert";
import { authenticate } from "@/features/auth/actions/authenticate";
import { IIdentityAccount } from "@/services/Identities/projections/IdentityAccounts/schema";

interface IAuthenticateProps {
  data: {
    account: IIdentityAccount;
  };
  onAuthenticated: () => void;
  onBackClick?: () => void;
}

export function Authenticate({ data, onAuthenticated, onBackClick }: IAuthenticateProps) {
  const { account } = data;
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!password.trim() || isPending) return;
    setIsPending(true);
    setError(null);

    const result = await authenticate({
      account,
      password,
    });

    setIsPending(false);
    if (result.success) {
      onAuthenticated();
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col gap-8">

      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold text-foreground tracking-tight">
          Welcome back,
        </h1>
        <p className="text-sm font-semibold text-foreground">{account.name}</p>
        <p className="text-sm text-muted-foreground">{account.email}</p>
      </div>

      <div className="flex flex-col gap-5">

        <div className="flex flex-col gap-2">
          <Label htmlFor="password" className="text-sm font-medium text-foreground">
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoFocus
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleSubmit(); }}
              disabled={isPending}
              className="pr-10"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setShowPassword((v) => !v)}
              tabIndex={-1}
            >
              {showPassword ? <EyeClosedIcon size={16} /> : <EyeIcon size={16} />}
            </button>
          </div>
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
          disabled={!password.trim() || isPending}
          onClick={handleSubmit}
        >
          {isPending ? "Signing in..." : "Sign In"}
        </Button>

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

    </div>
  );
}
