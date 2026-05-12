"use server";

import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { initiateIdentity } from "@/services/Identities/commands/InitiateIdentity";
import { service } from "@/services/service";

export interface InitiateIdentityPayload {
  email: string;
  name: string;
}

export interface InitiateIdentityResult {
  success: boolean;
  identityID?: string;
  error?: string;
}

export async function initiateIdentityAction(
  payload: InitiateIdentityPayload
): Promise<InitiateIdentityResult> {
  const { email, name } = payload;

  if (!email || !email.includes("@")) {
    return { success: false, error: "A valid email address is required." };
  }

  if (!name || name.trim().length < 2) {
    return { success: false, error: "Full name must be at least 2 characters." };
  }

  const currentIdentityID = await resolveIdentityID();

  try {
    const command = initiateIdentity({
      payloads: {
        email: email.trim().toLowerCase(),
        name: name.trim(),
        roles: [],
        permissions: {},
      },
      _createdBy: currentIdentityID,
      _version: 0,
    });

    await service.dispatch(command);

    return {
      success: true,
      identityID: command.aggregateID,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred.";
    return { success: false, error: message };
  }
}
