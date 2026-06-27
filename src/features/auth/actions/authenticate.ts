// src/features/auth/actions/authenticate.ts

"use server";

import { signRefreshToken } from "@/lib/identities/tokenize";
import { getByEmail } from "@/services/HR/projections/EmployeeProfiles/qr/getByEmail";
import { initiateSession } from "@/services/Identities/commands/InitiateSession";
import { authenticate } from "@/services/Identities/projections/IdentityCredentials/qr/authenticate";
import { service } from "@/services/service";
import { cookies } from "next/headers";
import { RefreshTokenConfig, RefreshTokenName } from "@/lib/identities/cookies";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { StateType } from "@/services/Identities/projections/IdentitySessions/schema";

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

      /// I need to fix this.
      const SessionStore = await connectStateStore(StateType);

      let isProjected = false;
      const startTime = Date.now();
      const MAX_TIMEOUT_MS = 2000;

      while (!isProjected && (Date.now() - startTime) < MAX_TIMEOUT_MS) {
        const doc = await SessionStore.findOne({ _id: session.aggregateID });
        if (doc) {
          isProjected = true;
        } else {
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
      }

      const refresh = await signRefreshToken({ sessionID: session.aggregateID });
      const cookieStore = await cookies();
      cookieStore.set(RefreshTokenName, refresh, RefreshTokenConfig);

      return { success: true };
    }
  }

  return { success: false };
}
