// src/services/Identities/projections/IdentityCredentials/queries/authenticate.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentityCredential, StateType } from "../schema";
import { verifyPassword } from "../core/securePassword";

export const authenticate = async (params: {
  aggregateID: string;
  password: string;
}) => {
  const StateStore = await connectStateStore(StateType);
  const credential = await StateStore.findOne<IIdentityCredential>({ _id: params.aggregateID });

  if (credential) {
    const { hashed } = credential;

    return await verifyPassword(params.password, hashed);
  }

  return { isAuthenticated: false };
};
