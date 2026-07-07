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

    await StateStore.insertOne({
      _id: event.aggregateID,
      employeeID: event.payloads.employeeID,
      identityID: event.payloads.identityID,
      roles: event.payloads.roles,
      permissions: event.payloads.permissions,
      expiresAt: event.payloads.expiresAt,
      _createdAt: event._createdAt,
      _createdBy: event._createdBy,
      _updatedAt: event._createdAt,
      _updatedBy: event._createdBy,
      _version: event._version,
    });
  },
};
