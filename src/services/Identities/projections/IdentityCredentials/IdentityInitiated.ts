// src/services/Identities/projections/IdentityCredentials/IdentityInitiated.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentityInitiatedEvent } from "@/services/Identities/events/IdentityInitiated";
import { AggregateType, EventNames } from "@/services/Identities/types";
import { IIdentityCredentials, StateType } from "@/services/Identities/projections/IdentityCredentials/schema";

export const IdentityInitiatedProjection: IProjection<IIdentityInitiatedEvent> = {
  name: EventNames.IdentityInitiated,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore<IIdentityCredentials>(StateType);

    await StateStore.updateOne(
      { _id: event.aggregateID },
      {
        $set: {
          hashed: event.payloads.hashed,
          _version: event._version,
          _updatedAt: event._createdAt,
          _updatedBy: event._createdBy,
        },
        $setOnInsert: {
          _id: event.aggregateID,
          roles: event.payloads.roles,
          permissions: {},
          status: "Active",
          forceReset: event.payloads.forceReset,
          _createdAt: event._createdAt,
          _createdBy: event._createdBy,
        },
      },
      { upsert: true }
    );
  },
};
