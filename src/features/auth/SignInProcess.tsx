"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IdentityResolver } from "./IdentityResolver";
import { IdentityVerifier } from "./IdentityVerifier";
import { IdentityPasswordSet } from "./IdentityPasswordSet";
import { setIdentityVerified } from "@/features/auth/actions/setIdentityVerified";
import type { ResolveIdentityResult } from "@/features/auth/actions/resolveIdentity";

type Identity = Extract<ResolveIdentityResult, { success: true }>["account"];

type Step = "Identifier" | "Verification" | "PasswordSet";

export function SignInProcess() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("Identifier");
  const [identity, setIdentity] = useState<Identity | null>(null);

  const handleResolved = (resolvedIdentity: Identity) => {
    setIdentity(resolvedIdentity);
    setStep("Verification");
  };

  const handleVerified = () => {
    setStep("PasswordSet");
  };

  const handlePasswordSet = async () => {
    if (!identity) return;

    const result = await setIdentityVerified({
      aggregateID: identity._id,
      via: "email",
      value: identity.email,
    });

    if (result.success) {
      router.push("/");
    }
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
        onVerified={handleVerified}
        onBackClick={handleBack}
      />
    );
  }

  if (step === "PasswordSet" && identity) {
    return (
      <IdentityPasswordSet
        data={{
          account: {
            aggregateID: identity._id,
            name: identity.name,
            email: identity.email,
          },
        }}
        onPasswordSet={handlePasswordSet}
      />
    );
  }

  return (
    <IdentityResolver onResolved={handleResolved} />
  );
}
