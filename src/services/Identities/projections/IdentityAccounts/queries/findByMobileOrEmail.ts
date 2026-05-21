// src/services/Identities/projections/IdentityAccounts/queries/findByMobileOrEmail.tsx

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentityAccount, StateType } from "../schema";

export const findByMobileOrEmail = async (params: { mobile: string; } | { email: string; }) => {
  const StateStore = await connectStateStore(StateType);
  const account = await StateStore.findOne<IIdentityAccount>(params);

  return account;
};
