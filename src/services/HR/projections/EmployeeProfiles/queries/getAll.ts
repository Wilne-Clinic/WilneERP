// src/services/Identities/projections/IdentityAccounts/queries/findByMobileOrEmail.tsx

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IEmployeeProfile, StateType } from "../schema";

export const getAll = async () => {
  const StateStore = await connectStateStore(StateType);
  const profiles = await StateStore.find<IEmployeeProfile>({});

  return profiles.toArray();
};
