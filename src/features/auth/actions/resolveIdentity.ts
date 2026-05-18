"use server";

import { findByMobileOrEmail } from "@/services/Identities/projections/IdentityAccounts/queries/findByMobileOrEmail";
import { IIdentityAccount } from "@/services/Identities/projections/IdentityAccounts/schema";

export type ResolveIdentityResult =
  | { success: true; account: IIdentityAccount; }
  | { success: false; message: string; };

export async function resolveIdentity(
  identifier: string,
): Promise<ResolveIdentityResult> {
  let normalizedIdentifier = identifier.trim().toLowerCase().replace(/ /g, "");
  const isEmail = normalizedIdentifier.includes("@");

  let params: { email: string; } | { mobile: string; };

  if (isEmail) {
    params = { email: normalizedIdentifier };
  } else {
    normalizedIdentifier = normalizedIdentifier.replace(/[^0-9]/g, "");
    params = { mobile: normalizedIdentifier };
  }

  const account = await findByMobileOrEmail(params);

  if (account === null) {
    return {
      success: false,
      message: "No account found for that email or mobile number.",
    };
  }

  return {
    success: true,
    account,
  };
}
