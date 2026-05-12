"use server";

import { initiateIdentity } from "@/services/Identities/commands/InitiateIdentity";
import { service } from "@/services/service";

export interface InitiateIdentityPayload {
  email: string;
  name: string;
}

export interface InitiateIdentityResult {
  success: boolean;
  identityId?: string;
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

  try {
    const command = initiateIdentity({
      payloads: {
        email: email.trim().toLowerCase(),
        name: name.trim(),
        roles: [],
        permissions: {},
      },
      _createdBy: "**system**",
      _version: 0,
    });

    const result = await service.dispatch(command);

    return {
      success: true,
      identityId: result?._id ?? result?.eventID ?? undefined,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred.";
    return { success: false, error: message };
  }
}
