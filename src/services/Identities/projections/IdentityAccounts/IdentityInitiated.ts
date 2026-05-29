// src/services/Identities/projections/IdentityAccounts/IdentityInitiated.ts

import { IProjection } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { AggregateType, EventNames } from "../../types";
import { IIdentityInitiatedEvent } from "../../events/IdentityInitiated";
import { StateType } from "./schema";

export const IdentityInitiatedProjection: IProjection<IIdentityInitiatedEvent> = {
  name: EventNames.IdentityInitiated,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore(StateType);

    await StateStore.updateOne(
      { _id: event.aggregateID },
      {
        $set: {
          email: event.payloads.email,
          name: event.payloads.name,
          _version: event._version,
          _updatedAt: event._createdAt,
          _updatedBy: event._createdBy,
        },
        $setOnInsert: {
          mobile: "",
          roles: [],
          permissions: {},
          isVerified: false,
          status: "INITIAL",
          _createdAt: event._createdAt,
          _createdBy: event._createdBy,
        }
      },
      { upsert: true }
    );
  },
};
