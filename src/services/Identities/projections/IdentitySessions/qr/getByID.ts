// src/services/Identities/projections/IdentityCredentials/qr/getByID.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentitySessions, StateType } from "../schema";

type GetByIDParams = {
  _id: string;
};

export async function getByID({ _id }: GetByIDParams): Promise<IIdentitySessions | null> {
  const collection = await connectStateStore<IIdentitySessions>(StateType);
  const item = await collection.findOne({ _id });

  return item;
}
