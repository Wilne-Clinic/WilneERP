// src/services/Identities/projections/IdentityAccounts/queries/findByMobileOrEmail.tsx

import { createStateStore } from "@/lib/data/createStateStore";
import { IIdentityAccount, StateName } from "../schema";

export const findByMobileOrEmail = async (params: { mobile?: string; email?: string; }) => {
  const StateStore = await createStateStore(StateName);

  const data = await StateStore.findOne<IIdentityAccount>({
    $or: [
      { email: params.email },
      { mobile: params.mobile }
    ]
  });

  return data;
};
