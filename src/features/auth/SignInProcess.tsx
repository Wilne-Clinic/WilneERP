"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IdentityResolver } from "./IdentityResolver";
import { IdentityVerifier } from "./IdentityVerifier";
import { IdentityPasswordSet } from "./IdentityPasswordSet";
import { Authenticate } from "./Authenticate";
import { setIdentityVerified } from "@/features/auth/actions/setIdentityVerified";
import { IIdentityAccount } from "@/services/Identities/projections/IdentityAccounts/schema";

type Step = "Identifier" | "Verification" | "PasswordSet" | "Authentication";

export function SignInProcess() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("Identifier");
  const [identity, setIdentity] = useState<IIdentityAccount | null>(null);

  const handleResolved = (resolvedIdentity: IIdentityAccount) => {
    setIdentity(resolvedIdentity);
    if (resolvedIdentity.status === "ACTIVE" && resolvedIdentity.isVerified) {
      setStep("Authentication");
    } else {
      setStep("Verification");
    }
  };

  const handleVerified = () => {
    setStep("PasswordSet");
  };

  const handlePasswordSet = async () => {
    if (!identity) return;

    const result = await setIdentityVerified({
      account: identity,
      via: "email",
      value: identity.email,
    });

    if (result.success) {
      router.push("/");
    }
  };

  const handleAuthenticated = () => {
    router.push("/");
  };

  const handleBack = () => {
    setStep("Identifier");
  };

  if (step === "Authentication" && identity) {
    return (
      <Authenticate
        data={{ account: identity }}
        onAuthenticated={handleAuthenticated}
        onBackClick={handleBack}
      />
    );
  }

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
