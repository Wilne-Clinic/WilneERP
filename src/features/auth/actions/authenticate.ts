"use server";

import { IIdentityAccount } from "@/services/Identities/projections/IdentityAccounts/schema";
import { authenticate as authenticateCredential } from "@/services/Identities/projections/IdentityCredentials/queries/authenticate";
import { issueUserSession } from "@/lib/identities/session";

export type AuthenticateResult =
  | { success: true; }
  | { success: false; error: string; };

export async function authenticate(params: {
  account: IIdentityAccount;
  password: string;
}): Promise<AuthenticateResult> {
  try {
    const credentialResult = await authenticateCredential({
      aggregateID: params.account._id,
      password: params.password,
    });

    if (!credentialResult.isAuthenticated) {
      return { success: false, error: "Invalid password." };
    }

    await issueUserSession(params.account);

    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Authentication failed.";
    return { success: false, error: message };
  }
}
