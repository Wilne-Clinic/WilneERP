// src/services/identities/projections/IdentityCredentials/PasswordSet.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { AggregateType, EventNames } from "../../types";
import { IPasswordSetEvent } from "../../events/PasswordSet";
import { StateType } from "./schema";

export const PasswordSetProjection: IProjection<IPasswordSetEvent> = {
  name: EventNames.PasswordSet,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore(StateType);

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
          _createdAt: event._createdAt,
          _createdBy: event._createdBy,
        }
      },
      { upsert: true }
    );
  },
};
