// src/services/Identities/projections/IdentityCredentials/qr/authenticate.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentityCredentials, StateType } from "../schema";
import { verifyPassword } from "@/services/Identities/core/password";

type AuthenticateResult = {
  isAuthenticated: false;
} | {
  isAuthenticated: true;
  identity: Omit<IIdentityCredentials, "hashed">;
};

type AuthenticateParams = {
  identityID: string;
  password: string;
}

export const authenticate = async (params: AuthenticateParams): Promise<AuthenticateResult> => {
  const collection = await connectStateStore<IIdentityCredentials>(StateType);
  const item = await collection.findOne({
    _id: params.identityID,
  });

  if (item) {
    const {
      hashed,
      ...identity
    } = item;
    const isVerified = await verifyPassword(params.password, item.hashed);

    if (isVerified) {
      return {
        isAuthenticated: true,
        identity,
      };
    }
  }

  return {
    isAuthenticated: false,
  };
}
