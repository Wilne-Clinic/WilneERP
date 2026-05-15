"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Identifier } from "./Identifier";
import { Verification } from "./Verification";
import { SetPassword } from "./SetPassword";
import { resolveIdentity, verify, authenticatePassword, resendVerificationCode } from "@/app/auth/signin/actions";
import type { ResolveIdentityResult } from "@/app/auth/signin/actions";

type Step =
  | { name: "identifier"; }
  | { name: "verification"; aggregateID: string; referenceCode: string; email: string; }
  | { name: "password"; aggregateID: string; }
  | { name: "success"; };

const StepsMeta: Record<string, { title: string; description: string; }> = {
  identifier: {
    title: "Sign In",
    description: "Enter your email address or mobile number to continue.",
  },
  verification: {
    title: "Verification",
    description: "A 6-digit code has been sent to your email. Enter it below.",
  },
  password: {
    title: "Welcome back",
    description: "Enter your password to access your account.",
  },
  success: {
    title: "Signed in",
    description: "You have successfully signed in.",
  },
};

export function SignInProcess() {
  const [step, setStep] = useState<Step>({ name: "identifier" });

  const handleIdentifierResolved = (result: Extract<ResolveIdentityResult, { success: true }>, identifier: string) => {
    if (result.status === "INITIAL") {
      setStep({
        name: "verification",
        aggregateID: result.aggregateID,
        referenceCode: result.referenceCode,
        email: identifier,
      });
    } else {
      setStep({
        name: "password",
        aggregateID: result.aggregateID,
      });
    }
  };

  const meta = StepsMeta[step.name];

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="pb-2">
        <CardTitle className="font-heading text-xl">{meta.title}</CardTitle>
        <CardDescription className="text-sm leading-relaxed">
          {meta.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-2">
        {step.name === "identifier" && (
          <Identifier
            action={resolveIdentity}
            onResolved={handleIdentifierResolved}
          />
        )}

        {step.name === "verification" && (
          <Verification
            aggregateID={step.aggregateID}
            referenceCode={step.referenceCode}
            action={verify}
            onVerified={() => setStep({ name: "success" })}
            onBack={() => setStep({ name: "identifier" })}
            onResendRequest={() => resendVerificationCode({ aggregateID: step.aggregateID, email: step.email })}
          />
        )}

        {step.name === "password" && (
          <SetPassword
            aggregateID={step.aggregateID}
            action={authenticatePassword}
            onSuccess={() => setStep({ name: "success" })}
            onBack={() => setStep({ name: "identifier" })}
          />
        )}

        {step.name === "success" && (
          <p className="text-sm text-muted-foreground">
            Redirecting you to your dashboard...
          </p>
        )}
      </CardContent>
    </Card>
  );
}
