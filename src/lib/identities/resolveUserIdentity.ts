// src/lib/identities/resolveUserIdentity.ts

import { cookies } from "next/headers";
import { AccessTokenName } from "@/lib/identities/cookies";
import { verifyAccessToken, IUserIdentity } from "@/lib/identities/tokenize";
import { getByID as getEmployeeProfileByID } from "@/services/HR/projections/EmployeeProfiles/qr/getByID";

// The JWT only carries auth claims (employeeID/permissions/roles) — display
// info lives in the HR employee profile, so it's looked up separately here
// rather than being embedded in the (long-lived, cached) token payload.
export interface ICurrentUser extends IUserIdentity {
  name?: string;
  email?: string;
}

export const resolveUserIdentity = async (): Promise<ICurrentUser | null> => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AccessTokenName)?.value;

    if (!token) {
      return null;
    }

    const userIdentity = await verifyAccessToken(token);
    if (!userIdentity) {
      return null;
    }

    const profile = await getEmployeeProfileByID({ _id: userIdentity.employeeID });

    return {
      ...userIdentity,
      name: profile?.name,
      email: profile?.email ?? undefined,
    };
  } catch (error) {
    console.error("──► Exception encountered inside secure resolveUserIdentity handler:", error);
    return null;
  }
};
