// src/services/Users/projections/UserInitiated.ts

import { IProjection } from "atomservices";
import { AggregateType, EventNames } from "../../types";
import { IUserInitiatedEvent } from "../../events/UserInitiated";
import { createStateStore } from "@/lib/data/createStateStore";
import { IUserAccount, StateName } from "./schema";

export const UserInitiatedProjection: IProjection<IUserInitiatedEvent> = {
  aggregateType: AggregateType,
  name: EventNames.UserInitiated,
  project: async (event) => {
    const StateStore = await createStateStore(StateName);

    const account: IUserAccount = {
      _id: event.aggregateID,
      email: event.payloads.email,
      name: event.payloads.name,
      permissions: {},
      status: "INITIAL",
      _version: event._version,
      _createdAt: event._createdAt,
      _updatedAt: event._createdAt,
      _createdBy: event._createdBy,
      _updatedBy: event._createdBy,
    };

    await StateStore.insertOne(account);
  },
};
