"use server";

import { setPassword } from "@/services/Identities/commands/SetPassword";
import { hashPassword } from "@/services/Identities/projections/IdentityCredentials/core/securePassword";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { service } from "@/services/service";

export type SetIdentityPasswordResult =
  | { success: true; }
  | { success: false; message: string; }
  | { success: false; error: string; };

export async function setIdentityPassword(params: {
  aggregateID: string;
  password: string;
}): Promise<SetIdentityPasswordResult> {
  try {
    const _createdBy = await resolveIdentityID();
    const _version = (await service.getVersion(params.aggregateID))._version + 1;

    const hashed = await hashPassword(params.password);
    const command = setPassword({
      aggregateID: params.aggregateID,
      payloads: {
        hashed,
      },
      _version,
      _createdBy,
    });

    await service.dispatch(command);

    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to set password.";
    return { success: false, error: message };
  }
}

