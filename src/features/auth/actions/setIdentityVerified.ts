"use server";

import { verifyIdentity } from "@/services/Identities/commands/VerifyIdentity";
import { issueUserSession } from "@/lib/identities/session";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { IIdentityAccount } from "@/services/Identities/projections/IdentityAccounts/schema";
import { service } from "@/services/service";

export async function setIdentityVerified(params: {
  account: IIdentityAccount;
  via: "mobile" | "email";
  value: string;
}) {
  try {
    const _createdBy = await resolveIdentityID();
    const _version = (await service.getVersion(params.account._id))._version + 1;

    const command = verifyIdentity({
      aggregateID: params.account._id,
      payloads: {
        via: params.via,
        value: params.value,
      },
      _version,
      _createdBy,
    });

    await service.dispatch(command);

    await issueUserSession(params.account);

    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "An unexpected verification error occurred.";
    return { success: false, error: message };
  }
}
