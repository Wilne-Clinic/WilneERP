// src/services/Identities/projections/IdentityAccounts/queries/findByEmail.tsx

import { createStateStore } from "@/lib/data/createStateStore";
import { IIdentityAccount, StateName } from "../schema";

export const findByEmail = async (params: { email: string; }) => {
  const StateStore = await createStateStore(StateName);

  const data = await StateStore.findOne<IIdentityAccount>({
    email: params.email,
  });

  return data;
};
