// src/services/Identities/projections/IdentityCredentials/IdentityInitiated.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentityInitiatedEvent } from "../../events/IdentityInitiated";
import { AggregateType, EventNames } from "../../types";
import { IIdentityCredentials, StateType } from "./schema";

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
          status: "Active",
          requiredReset: true,
          permissions: {},
          employeeID: event.payloads.employeeID,
          _createdAt: event._createdAt,
          _createdBy: event._createdBy,
        },
      },
      { upsert: true }
    );
  },
};
