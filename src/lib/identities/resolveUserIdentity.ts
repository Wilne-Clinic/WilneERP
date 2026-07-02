// src/lib/identities/resolveIdentity.ts

import { cookies } from "next/headers";
import { AccessTokenName } from "@/lib/identities/cookies";
import { verifyAccessToken, IUserIdentity } from "@/lib/identities/tokenize";

export const resolveUserIdentity = async (): Promise<IUserIdentity | null> => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AccessTokenName)?.value;

    if (!token) {
      return null;
    }

    const userIdentity = await verifyAccessToken(token);
    return userIdentity;
  } catch (error) {
    console.error("──► Exception encountered inside secure resolveIdentity handler:", error);
    return null;
  }
};
