"use client";

import { useState } from "react";
import { IdentityResolver } from "./IdentityResolver";
import { IdentityVerifier } from "./IdentityVerifier";
import type { ResolveIdentityResult } from "@/features/auth/actions/resolveIdentity";

type Identity = Extract<ResolveIdentityResult, { success: true }>["account"];

type Step = "Identifier" | "Verification";

export function SignInProcess() {
  const [step, setStep] = useState<Step>("Identifier");
  const [identity, setIdentity] = useState<Identity | null>(null);

  const handleResolved = (resolvedIdentity: Identity) => {
    setIdentity(resolvedIdentity);
    setStep("Verification");
  };

  const handleBack = () => {
    setStep("Identifier");
  };

  if (step === "Verification" && identity) {
    return (
      <IdentityVerifier
        data={{
          account: {
            aggregateID: identity._id,
            email: identity.email,
            mobile: identity.mobile,
            name: identity.name,
          },
        }}
        onVerified={() => {}}
        onBackClick={handleBack}
      />
    );
  }

  return (
    <IdentityResolver onResolved={handleResolved} />
  );
}
