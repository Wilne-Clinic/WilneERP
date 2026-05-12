// src/services/Identities/projections/IdentityInitiated.ts

import { IProjection } from "atomservices";
import { AggregateType, EventNames } from "../../types";
import { IIdentityInitiatedEvent } from "../../events/IdentityInitiated";
import { createStateStore } from "@/lib/data/createStateStore";
import { IIdentityAccount, StateName } from "./schema";

export const IdentityInitiatedProjection: IProjection<IIdentityInitiatedEvent> = {
  aggregateType: AggregateType,
  name: EventNames.IdentityInitiated,
  project: async (event) => {
    const StateStore = await createStateStore(StateName);

    const account: IIdentityAccount = {
      _id: event.aggregateID,
      email: event.payloads.email,
      name: event.payloads.name,
      roles: [],
      permissions: {},
      status: "INITIAL",
      _version: event._version,
      _createdBy: event._createdBy,
      _createdAt: event._createdAt,
      _updatedAt: event._createdAt,
      _updatedBy: event._createdBy,
    };

    await StateStore.insertOne(account);
  },
};
