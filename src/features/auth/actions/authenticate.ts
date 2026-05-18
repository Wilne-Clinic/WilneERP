"use server";

import { IIdentityAccount } from "@/services/Identities/projections/IdentityAccounts/schema";

export type AuthenticateResult =
  | { success: true; }
  | { success: false; error: string; };

export async function authenticate(params: {
  account: IIdentityAccount;
  password: string;
}): Promise<AuthenticateResult> {

  return { success: true };
}
