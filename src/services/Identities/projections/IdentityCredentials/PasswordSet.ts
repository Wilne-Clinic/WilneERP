// src/services

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { AggregateType, EventNames } from "../../types";
import { IPasswordSetEvent } from "../../events/PasswordSet";
import { IIdentityCredential, StateType } from "./schema";

export const PasswordSetProjection: IProjection<IPasswordSetEvent> = {
  name: EventNames.PasswordSet,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore(StateType);

    const credential: IIdentityCredential = {
      _id: event.aggregateID,
      hashed: event.payloads.hashed,
      _version: event._version,
      _createdAt: event._createdAt,
      _createdBy: event._createdBy,
      _updatedAt: event._createdAt,
      _updatedBy: event._createdBy,
    };

    await StateStore.replaceOne(
      { _id: event.aggregateID },
      credential,
      { upsert: true },
    );
  },
};
