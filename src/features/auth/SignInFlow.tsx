"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Identifier } from "./Identifier";
import { Verification } from "./Verification";
import { SetPassword } from "./SetPassword";
import { lookupIdentity, verifyOtp, authenticatePassword } from "@/app/auth/signin/actions";
import type { LookupIdentityResult } from "@/app/auth/signin/actions";

type Step =
  | { name: "identifier" }
  | { name: "verification"; aggregateID: string; ref: string; email?: string }
  | { name: "password"; aggregateID: string; email?: string }
  | { name: "success" };

const stepMeta: Record<string, { title: string; description: string }> = {
  identifier: {
    title: "Sign in",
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

export function SignInFlow() {
  const [step, setStep] = useState<Step>({ name: "identifier" });

  const handleIdentifierResolved = (result: Extract<LookupIdentityResult, { success: true }>) => {
    if (result.status === "INITIAL") {
      setStep({
        name: "verification",
        aggregateID: result.aggregateID,
        ref: result.referenceCode,
      });
    } else {
      setStep({
        name: "password",
        aggregateID: result.aggregateID,
      });
    }
  };

  const meta = stepMeta[step.name];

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
            action={lookupIdentity}
            onResolved={handleIdentifierResolved}
          />
        )}

        {step.name === "verification" && (
          <Verification
            aggregateID={step.aggregateID}
            ref={step.ref}
            action={verifyOtp}
            onVerified={() => setStep({ name: "success" })}
            onBack={() => setStep({ name: "identifier" })}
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
