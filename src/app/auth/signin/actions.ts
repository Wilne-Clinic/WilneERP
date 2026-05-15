"use server";

import { findByMobileOrEmail } from "@/services/Identities/projections/IdentityAccounts/queries/findByMobileOrEmail";
import { sendVerificationCode } from "@/services/Identities/commands/SendVerificationCode";
import { verifyCode } from "@/services/Identities/projections/IdentityVerifications/queries/verifyCode";
import { authenticate } from "@/services/Identities/projections/IdentityCredentials/queries/authenticate";
import { service } from "@/services/service";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";

// --- Resolve Identity ---

export type ResolveIdentityResult =
  | { success: false; error: string; }
  | { success: true; status: "INITIAL"; aggregateID: string; referenceCode: string; }
  | { success: true; status: "ACTIVE"; aggregateID: string; };

export async function resolveIdentity(identifier: string): Promise<ResolveIdentityResult> {
  const isEmail = identifier.includes("@");
  const params = isEmail ? { email: identifier } : { mobile: identifier };

  const account = await findByMobileOrEmail(params);

  if (!account) {
    return { success: false, error: "No account found for that email or mobile number." };
  }

  if (account.status === "INITIAL") {
    const _createdBy = await resolveIdentityID();
    const versioning = await service.getVersion(account._id);
    const command = sendVerificationCode({
      payloads: { email: account.email },
      aggregateID: account._id,
      _version: versioning._version + 1,
      _createdBy,
    });

    const event = await service.dispatch(command);

    return {
      success: true,
      aggregateID: account._id,
      status: "INITIAL",
      referenceCode: event.payloads.referenceCode,
    };
  }

  return {
    success: true,
    aggregateID: account._id,
    status: "ACTIVE",
  };
}

// --- Code Verification ---

export type VerifyCodeResult =
  | { success: false; error: string }
  | { success: true };

export async function verify(params: {
  aggregateID: string;
  verificationCode: string;
  referenceCode: string;
}): Promise<VerifyCodeResult> {
  const result = await verifyCode(params);

  if (!result.isVerified) {
    return {
      success: false,
      error: "Invalid or expired verification code."
    };
  }

  return { success: true };
}

// --- Resend Verification Code ---

export type ResendVerificationResult =
  | { success: false; error: string; }
  | { success: true; referenceCode: string; };

export async function resendVerificationCode(aggregateID: string): Promise<ResendVerificationResult> {
  const _createdBy = await resolveIdentityID();
  const versioning = await service.getVersion(aggregateID);
  const account = await service.query(async (db) => {
    return db.collection("IdentityAccounts").findOne({ _id: aggregateID });
  });

  if (!account) {
    return { success: false, error: "Account not found." };
  }

  const command = sendVerificationCode({
    payloads: { email: account.email },
    aggregateID,
    _version: versioning._version + 1,
    _createdBy,
  });

  const event = await service.dispatch(command);

  return {
    success: true,
    referenceCode: event.payloads.referenceCode,
  };
}

// --- Password Authentication ---

export type AuthenticateResult =
  | { success: false; error: string; }
  | { success: true; };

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
