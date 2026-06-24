// src/services/Identities/projections/IdentitySessions/qr/extend.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentitySessions, StateType } from "../schema";

type ExtendParams = {
  _id: string;
};

export const extendExpiresAt = async ({ _id }: ExtendParams) => {
  const expiresAt = new Date(Date.now() + (9 * 24 * 3600 * 1000));
  const StateStore = await connectStateStore<IIdentitySessions>(StateType);
  await StateStore.updateOne(
    { _id },
    {
      $set: {
        expiresAt,
      },
    },
  );

  return {
    _id,
    expiresAt,
  };
};
