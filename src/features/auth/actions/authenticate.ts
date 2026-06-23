// src/features/auth/actions/authenticate.ts

"use server";

import { signRefreshToken } from "@/lib/identities/tokenize";
import { getByEmail } from "@/services/HR/projections/EmployeeProfiles/qr/getByEmail";
import { initiateSession } from "@/services/Identities/commands/InitiateSession";
import { authenticate } from "@/services/Identities/projections/IdentityCredentials/qr/authenticate";
import { service } from "@/services/service";
import { cookies } from "next/headers";
import { RefreshTokenConfig, RefreshTokenName } from "@/lib/identities/cookies";

export type AuthenticateParams = {
  email: string;
  password: string;
};

export type AuthenticateResult = {
  success: true;
} | {
  success: false;
};

export const authenticateAction = async (
  params: AuthenticateParams,
): Promise<AuthenticateResult> => {
  const email = params.email.toLowerCase().trim();
  const employee = await getByEmail({ email });

  if (employee && employee.identityID) {
    const authen = await authenticate({
      identityID: employee.identityID,
      password: params.password,
    });

    if (authen.isAuthenticated) {
      const { identity } = authen;
      const identityID = identity._id;
      const employeeID = employee._id;

      const session = initiateSession({
        payloads: {
          employeeID,
          identityID,
          email,
          name: employee.name,
          managerID: employee.managerID,
          permissions: identity.permissions,
          roles: identity.roles || [],
        },
        _createdBy: employeeID,
        _version: 0,
      });

      await service.dispatch(session);

      const refresh = await signRefreshToken({ sessionID: session._id });
      const cookieStore = await cookies();
      cookieStore.set(RefreshTokenName, refresh, RefreshTokenConfig);

      return { success: true };
    }
  }

  return { success: false };
}
