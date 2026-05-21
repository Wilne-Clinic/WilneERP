// src/services/Identities/projections/IdentityAccounts/IdentityVerified.ts

import { IProjection } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { AggregateType, EventNames } from "../../types";
import { IIdentityVerifiedEvent } from "../../events/IdentityVerified";
import { StateType } from "./schema";

export const IdentityVerifiedProjection: IProjection<IIdentityVerifiedEvent> = {
  name: EventNames.IdentityVerified,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore(StateType);

    await StateStore.updateOne(
      { _id: event.aggregateID },
      {
        $set: {
          status: "ACTIVE",
          isVerified: true,
          _version: event._version,
          _updatedAt: event._createdAt,
          _updatedBy: event._createdBy,
        }
      }
    );
  },
};
