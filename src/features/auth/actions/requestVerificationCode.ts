// src/features/auth/actions/requestVerificationCode.ts

"use server";

import { sendVerificationCode } from "@/services/Identities/commands/SendVerificationCode";
import { service } from "@/services/service";
import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";

export type RequestVerificationCodeResult =
  | { success: true; referenceCode: string; }
  | { success: false; error: string; };

export async function requestVerificationCode({ aggregateID, email }: {
  aggregateID: string;
  email: string;
}): Promise<RequestVerificationCodeResult> {
  try {
    const _createdBy = await resolveIdentityID();
    const versioning = await service.getVersion(aggregateID);
    const command = sendVerificationCode({
      aggregateID,
      payloads: { email },
      _version: versioning._version + 1,
      _createdBy,
    });

    const event = await service.dispatch(command);
    return { success: true, referenceCode: event.payloads.referenceCode };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to send verification code.";
    return { success: false, error: message };
  }
}
