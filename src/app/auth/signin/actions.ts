"use server";

import { findByMobileOrEmail } from "@/services/Identities/projections/IdentityAccounts/queries/findByMobileOrEmail";
import { sendVerificationCode } from "@/services/Identities/commands/SendVerificationCode";
import { authenticate } from "@/services/Identities/projections/IdentityCredentials/queries/authenticate";
import { verifyCode } from "@/services/Identities/projections/IdentityVerifications/queries/verifyCode";
import { service } from "@/services/service";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";

type SendVerificationDispatchResult =
  | { ok: true; referenceCode: string }
  | { ok: false; error: string };

async function dispatchSendVerificationCode(
  aggregateID: string,
  email: string,
): Promise<SendVerificationDispatchResult> {
  try {
    const _createdBy = await resolveIdentityID();
    const versioning = await service.getVersion(aggregateID);
    const command = sendVerificationCode({
      payloads: { email },
      aggregateID,
      _version: versioning._version + 1,
      _createdBy,
    });

    const event = await service.dispatch(command);
    return { ok: true, referenceCode: event.payloads.referenceCode };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to send verification code.";
    return { ok: false, error: message };
  }
}

// --- Resolve identity ---

export type ResolveIdentityResult =
  | { success: false; error: string }
  | {
      success: true;
      status: "INITIAL";
      aggregateID: string;
      referenceCode: string;
    }
  | { success: true; status: "ACTIVE"; aggregateID: string };

export async function resolveIdentity(
  identifier: string,
): Promise<ResolveIdentityResult> {
  const isEmail = identifier.includes("@");
  const lookup = isEmail ? { email: identifier } : { mobile: identifier };
  const account = await findByMobileOrEmail(lookup);

  if (!account) {
    return {
      success: false,
      error: "No account found for that email or mobile number.",
    };
  }

  if (account.status === "INITIAL") {
    const sent = await dispatchSendVerificationCode(account._id, account.email);
    if (!sent.ok) {
      return { success: false, error: sent.error };
    }

    return {
      success: true,
      aggregateID: account._id,
      status: "INITIAL",
      referenceCode: sent.referenceCode,
    };
  }

  return {
    success: true,
    aggregateID: account._id,
    status: "ACTIVE",
  };
}

// --- Verification code ---

export type VerifyCodeParams = {
  aggregateID: string;
  verificationCode: string;
  referenceCode: string;
};

export type VerifyCodeResult =
  | { success: false; error: string }
  | { success: true };

export async function verify(params: VerifyCodeParams): Promise<VerifyCodeResult> {
  const result = await verifyCode(params);

  if (!result.isVerified) {
    return {
      success: false,
      error: "Invalid or expired verification code.",
    };
  }

  return { success: true };
}

// --- Resend verification ---

export type ResendVerificationParams = {
  aggregateID: string;
  email: string;
};

export type ResendVerificationResult =
  | { success: false; error: string }
  | { success: true; referenceCode: string };

export async function resendVerificationCode(
  params: ResendVerificationParams,
): Promise<ResendVerificationResult> {
  const sent = await dispatchSendVerificationCode(params.aggregateID, params.email);
  if (!sent.ok) {
    return { success: false, error: sent.error };
  }

  return { success: true, referenceCode: sent.referenceCode };
}

// --- Password ---

export type AuthenticatePasswordParams = {
  aggregateID: string;
  password: string;
};

export type AuthenticatePasswordResult =
  | { success: false; error: string }
  | { success: true };

export async function authenticatePassword(
  params: AuthenticatePasswordParams,
): Promise<AuthenticatePasswordResult> {
  const result = await authenticate(params);

  if (!result.isAuthenticated) {
    return { success: false, error: "Incorrect password." };
  }

  return { success: true };
}