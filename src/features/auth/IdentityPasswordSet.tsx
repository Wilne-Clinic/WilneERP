"use client";

import { useState } from "react";
import { EyeIcon, EyeClosedIcon } from "@phosphor-icons/react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { setIdentityPassword } from "@/features/auth/actions/setIdentityPassword";
import { IIdentityAccount } from "@/services/Identities/projections/IdentityAccounts/schema";

interface IIdentityPasswordSetProps {
  data: {
    account: IIdentityAccount;
  };
  onPasswordSet: () => void;
}

export function IdentityPasswordSet({ data, onPasswordSet }: IIdentityPasswordSetProps) {
  const { account } = data;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const passwordsMatch = password.length > 0 && password === confirmPassword;
  const isValid = password.length >= 8 && passwordsMatch;

  const handleSubmit = async () => {
    if (!isValid) return;

    const result = await setIdentityPassword({
      aggregateID: account._id,
      password,
    });

    if (result.success) {
      onPasswordSet();
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col gap-8">

      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold text-foreground tracking-tight">
          Set Your Password
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Welcome, <span className="font-semibold text-foreground">{account.name}</span>
        </p>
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
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

        <div className="flex flex-col gap-2">
          <Label htmlFor="confirm-password" className="text-sm font-medium text-foreground">
            Confirm Password
          </Label>
          <div className="relative">
            <Input
              id="confirm-password"
              type={showConfirm ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleSubmit(); }}
              className={`pr-10 ${confirmPassword.length > 0 && !passwordsMatch ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            <button
              type="button"
              aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setShowConfirm((v) => !v)}
              tabIndex={-1}
            >
              {showConfirm ? <EyeClosedIcon size={16} /> : <EyeIcon size={16} />}
            </button>
          </div>
          {confirmPassword.length > 0 && !passwordsMatch && (
            <p className="text-xs text-destructive">Passwords do not match.</p>
          )}
        </div>

        <Button
          type="button"
          className="w-full"
          size="lg"
          disabled={!isValid}
          onClick={handleSubmit}
        >
          Set Password
        </Button>

      </div>

    </div>
  );
}
