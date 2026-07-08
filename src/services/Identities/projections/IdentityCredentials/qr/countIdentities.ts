// src/services/Identities/projections/IdentityCredentials/qr/countIdentities.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentityCredentials, StateType } from "@/services/Identities/projections/IdentityCredentials/schema";

export const countIdentities = async () => {
  const StateStore = await connectStateStore<IIdentityCredentials>(StateType);
  const count = await StateStore.countDocuments({});

  return count;
};
