// src/features/auth/actions/authenticate.ts

"use server";

import { cookies } from "next/headers";
import { RefreshTokenConfig, RefreshTokenName } from "@/lib/identities/cookies";
import { signRefreshToken } from "@/lib/identities/tokenize";
import { getByEmail } from "@/services/HR/projections/EmployeeProfiles/qr/getByEmail";
import { initiateSession } from "@/services/Identities/commands/InitiateSession";
import { authenticate } from "@/services/Identities/projections/IdentityCredentials/qr/authenticate";
import { StateType } from "@/services/Identities/projections/IdentitySessions/schema";
import { service } from "@/services/service";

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
  if (params && typeof params === "object") {
    Object.defineProperty(params, "password", {
      value: params.password,
      enumerable: false,
    });
  }
  const email = params.email.toLowerCase().trim();
  const employee = await getByEmail({ email });

  if (employee && employee.identityID) {
    const authen = await authenticate({
      identityID: employee.identityID,
      password: params.password,
    });

    if (authen.isAuthenticated) {
      const { identity } = authen;
      const employeeID = employee._id;

      const session = initiateSession({
        payloads: {
          employeeID,
          identityID: employee.identityID,
          permissions: identity.permissions,
          roles: identity.roles,
        },
        _createdBy: employeeID,
        _version: 0,
      });

      const { afterProjections } = await service.dispatch(session);
      await afterProjections[StateType];

      const refresh = await signRefreshToken({ sessionID: session.aggregateID });
      const cookieStore = await cookies();
      cookieStore.set(RefreshTokenName, refresh, RefreshTokenConfig);

      return { success: true };
    }
  }

  return { success: false };
}
