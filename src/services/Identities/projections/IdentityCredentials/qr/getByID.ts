// src/services/Identities/projections/IdentityCredentials/qr/getByID.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentityCredentials, StateType } from "../schema";

type GetByIDParams = {
  _id: string;
};

export async function getByID({ _id }: GetByIDParams): Promise<IIdentityCredentials | null> {
  const collection = await connectStateStore<IIdentityCredentials>(StateType);
  const item = await collection.findOne({
    _id
  }, {
    projection: {
      hashed: 0,
    },
  });

  return item;
}
