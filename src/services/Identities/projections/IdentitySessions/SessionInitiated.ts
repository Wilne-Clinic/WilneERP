// src/services/Identities/projections/IdentitySessions/SessionInitiated.ts

import { IProjection, } from "atomservices";
import { connectStateStore } from "@/lib/data/connectStateStore";
import { ISessionInitiatedEvent } from "@/services/Identities/events/SessionInitiated";
import { AggregateType, EventNames } from "@/services/Identities/types";
import { IIdentitySessions, StateType } from "@/services/Identities/projections/IdentitySessions/schema";

export const SessionInitiatedProjection: IProjection<ISessionInitiatedEvent> = {
  name: EventNames.SessionInitiated,
  aggregateType: AggregateType,
  stateType: StateType,
  project: async (event) => {
    const StateStore = await connectStateStore<IIdentitySessions>(StateType);
    const now = new Date();

    await StateStore.insertOne({
      _id: event.aggregateID,
      employeeID: event.payloads.employeeID,
      name: event.payloads.name,
      email: event.payloads.email,
      permissions: event.payloads.permissions,
      expiresAt: now,
    });
  },
};
