// src/lib/identities/resolveUser.ts

import { cookies } from "next/headers";
import { AccessTokenName } from "@/lib/identities/cookies";
import { verifyAccessToken, IUserData } from "@/lib/identities/tokenize";

export const resolveUser = async (): Promise<IUserData | null> => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AccessTokenName)?.value;

    if (!token) {
      return null;
    }

    const userData = await verifyAccessToken(token);
    return userData;
  } catch (error) {
    console.error("──► Exception encountered inside secure resolveUser handler:", error);
    return null;
  }
};
