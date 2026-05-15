"use server";

import { findByMobileOrEmail } from "@/services/Identities/projections/IdentityAccounts/queries/findByMobileOrEmail";
import { sendVerificationCode } from "@/services/Identities/commands/SendVerificationCode";
import { verifyCode } from "@/services/Identities/projections/IdentityVerification/queries/verifyCode";
import { authenticate } from "@/services/Identities/projections/IdentityCredentials/queries/authenticate";
import { service } from "@/services/service";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";

// --- Lookup ---

export type LookupIdentityResult =
  | { success: false; error: string }
  | { success: true; status: "INITIAL"; aggregateID: string; _version: number; referenceCode: string }
  | { success: true; status: "ACTIVE"; aggregateID: string; _version: number };

export async function lookupIdentity(identifier: string): Promise<LookupIdentityResult> {
  const isEmail = identifier.includes("@");
  const params = isEmail ? { email: identifier } : { mobile: identifier };

  const account = await findByMobileOrEmail(params);

  if (!account) {
    return { success: false, error: "No account found for that email or mobile number." };
  }

  if (account.status === "INITIAL") {
    const _createdBy = await resolveIdentityID();
    const command = sendVerificationCode({
      payloads: { email: account.email },
      aggregateID: account._id,
      _version: account._version,
      _createdBy,
    });

    const event = await service.dispatch(command);

    return {
      success: true,
      status: "INITIAL",
      aggregateID: account._id,
      _version: account._version,
      referenceCode: event.payloads.referenceCode,
    };
  }

  return {
    success: true,
    status: "ACTIVE",
    aggregateID: account._id,
    _version: account._version,
  };
}

// --- OTP Verification ---

export type VerifyCodeResult =
  | { success: false; error: string }
  | { success: true };

export async function verifyOtp(params: {
  aggregateID: string;
  code: string;
  ref: string;
}): Promise<VerifyCodeResult> {
  const result = await verifyCode(params);

  if (!result.isVerified) {
    return { success: false, error: "Invalid or expired verification code." };
  }

  return { success: true };
}

// --- Password Authentication ---

export type AuthenticateResult =
  | { success: false; error: string }
  | { success: true };

export async function authenticatePassword(params: {
  aggregateID: string;
  password: string;
}): Promise<AuthenticateResult> {
  const result = await authenticate(params);

  if (!result.isAuthenticated) {
    return { success: false, error: "Incorrect password." };
  }

  return { success: true };
}
