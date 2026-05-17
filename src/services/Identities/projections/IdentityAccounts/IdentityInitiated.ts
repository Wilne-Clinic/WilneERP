// src/services/Identities/projections/IdentityInitiated.ts

import { IProjection } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { AggregateType, EventNames } from "../../types";
import { IIdentityInitiatedEvent } from "../../events/IdentityInitiated";
import { IIdentityAccount, StateType } from "./schema";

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
          status: "INITIAL",
          _createdAt: event._createdAt,
          _createdBy: event._createdBy,
        }
      },
      { upsert: true }
    );

    const account: IIdentityAccount = {
      _id: event.aggregateID,
      email: event.payloads.email,
      name: event.payloads.name,
      mobile: "",
      roles: [],
      permissions: {},
      status: "INITIAL",
      _version: event._version,
      _createdAt: event._createdAt,
      _createdBy: event._createdBy,
      _updatedAt: event._createdAt,
      _updatedBy: event._createdBy,
    };

    await StateStore.replaceOne(
      { _id: event.aggregateID },
      account,
      { upsert: true },
    );
  },
};
