"use server";

import { verifyIdentity } from "@/services/Identities/commands/VerifyIdentity";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { service } from "@/services/service";

export async function setIdentityVerified(params: {
  aggregateID: string;
  via: "mobile" | "email";
  value: string;
}) {
  try {
    const _createdBy = await resolveIdentityID();
    const _version = (await service.getVersion(params.aggregateID))._version + 1;

    const command = verifyIdentity({
      aggregateID: params.aggregateID,
      payloads: {
        via: params.via,
        value: params.value,
      },
      _version,
      _createdBy,
    });

    await service.dispatch(command);

    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "An unexpected verification error occurred.";
    return { success: false, error: message };
  }
}
