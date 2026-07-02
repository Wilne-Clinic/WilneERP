// src/services/Identities/projections/IdentitySessions/qr/extend.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentitySessions, StateType } from "../schema";

type ExtendParams = {
  _id: string;
  _updatedBy: string;
  extendedDays?: number;
};

export const extendExpiresAt = async ({ _id, _updatedBy, extendedDays = 9 }: ExtendParams) => {
  const expiresAt = new Date(Date.now() + (extendedDays * 24 * 3600 * 1000));
  const StateStore = await connectStateStore<IIdentitySessions>(StateType);
  await StateStore.updateOne(
    { _id },
    {
      $set: {
        expiresAt,
        _updatedAt: new Date(),
        _updatedBy: _updatedBy,
      },
    },
  );

  return {
    _id,
    expiresAt,
  };
};
