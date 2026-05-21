"use server";

import { IIdentityAccount } from "@/services/Identities/projections/IdentityAccounts/schema";
import { authenticate as authenticateQuery } from "@/services/Identities/projections/IdentityCredentials/queries/authenticate";
import { authenticateIdentity } from "@/services/Identities/commands/AuthenticateIdentity";
import { IIdentityAuthenticatedEvent } from "@/services/Identities/events/IdentityAuthenticated";
import { issueUserSession } from "@/lib/identities/session";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { service } from "@/services/service";

export type AuthenticateResult =
  | { success: true; }
  | { success: false; error: string; };

export async function authenticate(params: {
  account: IIdentityAccount;
  password: string;
}): Promise<AuthenticateResult> {
  try {
    const credentialResult = await authenticateQuery({
      aggregateID: params.account._id,
      password: params.password,
    });

    if (!credentialResult.isAuthenticated) {
      return { success: false, error: "Invalid password." };
    }

    const _createdBy = await resolveIdentityID();
    const _version = (await service.getVersion(params.account._id))._version + 1;
    const authenticateCommand = authenticateIdentity({
      _createdBy,
      _version,
      payloads: {
        strategy : params.password ? "password" : "verification_code",
      },
      aggregateID: params.account._id
    });

    const authenEvent: IIdentityAuthenticatedEvent = await service.dispatch(authenticateCommand);
    await issueUserSession(params.account, authenEvent.payloads.sessionID);

    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Authentication failed.";
    return { success: false, error: message };
  }
}
